import { FullConfig } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Global teardown for Playwright visual regression tests
 * Cleans up test artifacts and generates reports
 */
async function globalTeardown(config: FullConfig) {
  console.log('🧹 Running global Playwright teardown...');
  
  try {
    // Generate visual test report
    await generateVisualTestReport();
    
    // Clean up temporary files
    await cleanupTempFiles();
    
    // Archive test results if needed
    if (process.env.CI) {
      await archiveTestResults();
    }
    
    console.log('✅ Global teardown completed successfully');
  } catch (error) {
    console.error('❌ Global teardown failed:', error);
    // Don't throw error to avoid masking test failures
  }
}

/**
 * Generate visual test report with summary statistics
 */
async function generateVisualTestReport() {
  try {
    const resultsPath = path.join(process.cwd(), 'test-results.json');
    
    if (!fs.existsSync(resultsPath)) {
      console.log('ℹ️ No test results file found, skipping report generation');
      return;
    }
    
    const results = JSON.parse(fs.readFileSync(resultsPath, 'utf-8'));
    
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        total: results.stats?.total || 0,
        passed: results.stats?.passed || 0,
        failed: results.stats?.failed || 0,
        flaky: results.stats?.flaky || 0,
        skipped: results.stats?.skipped || 0
      },
      duration: results.stats?.duration || 0,
      screenshots: await countScreenshots()
    };
    
    const reportPath = path.join(process.cwd(), 'visual-test-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    
    console.log(`📊 Visual test report generated: ${reportPath}`);
    console.log(`   Tests: ${report.summary.passed}/${report.summary.total} passed`);
    console.log(`   Screenshots: ${report.screenshots} generated`);
    console.log(`   Duration: ${Math.round(report.duration / 1000)}s`);
    
  } catch (error) {
    console.error('Failed to generate visual test report:', error);
  }
}

/**
 * Count generated screenshots for reporting
 */
async function countScreenshots(): Promise<number> {
  try {
    const testResultsDir = path.join(process.cwd(), 'test-results');
    
    if (!fs.existsSync(testResultsDir)) {
      return 0;
    }
    
    let screenshotCount = 0;
    
    function countInDirectory(dir: string) {
      const files = fs.readdirSync(dir);
      
      for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
          countInDirectory(fullPath);
        } else if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
          screenshotCount++;
        }
      }
    }
    
    countInDirectory(testResultsDir);
    return screenshotCount;
  } catch (error) {
    console.error('Failed to count screenshots:', error);
    return 0;
  }
}

/**
 * Clean up temporary test files
 */
async function cleanupTempFiles() {
  try {
    const tempDirs = [
      path.join(process.cwd(), '.tmp'),
      path.join(process.cwd(), 'tmp')
    ];
    
    for (const dir of tempDirs) {
      if (fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
        console.log(`🗑️ Cleaned up temporary directory: ${dir}`);
      }
    }
  } catch (error) {
    console.error('Failed to cleanup temp files:', error);
  }
}

/**
 * Archive test results for CI environments
 */
async function archiveTestResults() {
  try {
    const resultsDir = path.join(process.cwd(), 'test-results');
    const archiveDir = path.join(process.cwd(), 'test-archives');
    
    if (!fs.existsSync(resultsDir)) {
      console.log('ℹ️ No test results to archive');
      return;
    }
    
    // Create archive directory
    if (!fs.existsSync(archiveDir)) {
      fs.mkdirSync(archiveDir, { recursive: true });
    }
    
    // Copy results with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const archivePath = path.join(archiveDir, `test-results-${timestamp}`);
    
    fs.cpSync(resultsDir, archivePath, { recursive: true });
    
    console.log(`📦 Test results archived: ${archivePath}`);
  } catch (error) {
    console.error('Failed to archive test results:', error);
  }
}

export default globalTeardown;