#!/usr/bin/env node

/**
 * Build Script for CSS Generation
 * Generates CSS files from design tokens during build process
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { writeFileSync, mkdirSync, existsSync } from 'fs';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packageRoot = join(__dirname, '..');
const distDir = join(packageRoot, 'dist');

// Import token functions (will be available after TypeScript build)
async function loadTokens() {
  try {
    // Import from the built JavaScript bundle
    const tokens = await import(join(distDir, 'index.js'));
    if (!tokens.generateDistributionCSS) {
      console.error('generateDistributionCSS function not found in exports');
      console.log('Available exports:', Object.keys(tokens));
      process.exit(1);
    }
    return {
      generateDistributionCSS: tokens.generateDistributionCSS,
    };
  } catch (error) {
    console.error('Error loading token functions:', error.message);
    console.log('Make sure TypeScript build completed successfully');
    process.exit(1);
  }
}

// Ensure dist directory exists
function ensureDistDir() {
  if (!existsSync(distDir)) {
    mkdirSync(distDir, { recursive: true });
  }
}

// Main build function
async function buildCSS() {
  try {
    console.log('🎨 Building CSS files from design tokens...');
    
    ensureDistDir();
    
    // Load token functions
    const { generateDistributionCSS } = await loadTokens();
    
    // Generate all CSS distributions
    const cssFiles = generateDistributionCSS();
    
    // Write CSS files to dist directory
    let filesWritten = 0;
    
    Object.entries(cssFiles).forEach(([filename, content]) => {
      const filePath = join(distDir, filename);
      
      try {
        writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Generated ${filename} (${content.length} characters)`);
        filesWritten++;
      } catch (error) {
        console.error(`❌ Failed to write ${filename}:`, error.message);
      }
    });
    
    // Generate SCSS files (same content, different extension)
    Object.entries(cssFiles).forEach(([filename, content]) => {
      if (filename === 'tokens.css') {
        const scssPath = join(distDir, 'tokens.scss');
        
        try {
          writeFileSync(scssPath, content, 'utf8');
          console.log(`✅ Generated tokens.scss (${content.length} characters)`);
          filesWritten++;
        } catch (error) {
          console.error(`❌ Failed to write tokens.scss:`, error.message);
        }
      }
    });
    
    // Generate JavaScript exports for CSS strings
    const jsExports = `// Auto-generated CSS exports
${Object.entries(cssFiles).map(([filename, content]) => {
  const varName = filename.replace('.css', '').replace(/[^a-zA-Z0-9]/g, '_') + 'CSS';
  return `export const ${varName} = ${JSON.stringify(content)};`;
}).join('\n')}

// Combined exports object
export const cssFiles = {
${Object.entries(cssFiles).map(([filename, content]) => {
  return `  '${filename}': ${JSON.stringify(content)}`;
}).join(',\n')}
};`;

    const jsExportsPath = join(distDir, 'css-exports.js');
    writeFileSync(jsExportsPath, jsExports, 'utf8');
    console.log(`✅ Generated css-exports.js`);
    filesWritten++;

    // Generate TypeScript declarations for CSS exports
    const dtsContent = `// Auto-generated CSS export declarations
${Object.entries(cssFiles).map(([filename]) => {
  const varName = filename.replace('.css', '').replace(/[^a-zA-Z0-9]/g, '_') + 'CSS';
  return `export declare const ${varName}: string;`;
}).join('\n')}

export declare const cssFiles: {
${Object.entries(cssFiles).map(([filename]) => {
  return `  '${filename}': string;`;
}).join('\n')}
};`;

    const dtsPath = join(distDir, 'css-exports.d.ts');
    writeFileSync(dtsPath, dtsContent, 'utf8');
    console.log(`✅ Generated css-exports.d.ts`);
    filesWritten++;
    
    console.log(`\n🎉 CSS build complete! Generated ${filesWritten} files.`);
    
    // Summary
    console.log('\n📊 Build Summary:');
    console.log(`   CSS Files: ${Object.keys(cssFiles).length}`);
    console.log(`   Total Output: ${Object.values(cssFiles).reduce((acc, content) => acc + content.length, 0)} characters`);
    console.log(`   Distribution: ${distDir}`);
    
  } catch (error) {
    console.error('❌ CSS build failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the build
buildCSS().catch((error) => {
  console.error('❌ Unexpected error during CSS build:', error);
  process.exit(1);
});