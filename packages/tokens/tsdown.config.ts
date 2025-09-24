import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  outDir: 'dist',
  target: 'node18',
  platform: 'neutral',
  
  // Minify in production
  minify: process.env.NODE_ENV === 'production',
  
  // Source maps for development
  sourcemap: process.env.NODE_ENV !== 'production',
  
  // External dependencies that shouldn't be bundled
  external: [
    // Node.js built-ins
    'fs',
    'path',
    'url',
  ],
  
  // Define globals for better tree-shaking
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
  },
  
  // Bundle analysis
  metafile: true,
  
  // Additional build options
  splitting: false, // Keep simple for tokens package
  keepNames: true,  // Preserve function names for debugging
});