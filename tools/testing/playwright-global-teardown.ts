/**
 * Playwright Global Teardown for Modern Basis Design System
 *
 * Performs cleanup and reporting after all tests:
 * - Test result aggregation
 * - Performance report generation
 * - Visual regression summary
 * - Accessibility report compilation
 */

import { FullConfig } from '@playwright/test';
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'fs';
import { resolve } from 'path';

const rootDir = resolve(__dirname, '../..');

async function globalTeardown(config: FullConfig) {
  console.log('🏁 Starting Playwright global teardown...');

  const testResultsDir = resolve(rootDir, 'test-results');

  try {
    // Generate comprehensive test report
    await generateTestSummary(testResultsDir);

    // Process performance results
    await processPerformanceResults(testResultsDir);

    // Process visual regression results
    await processVisualResults(testResultsDir);

    // Process accessibility results
    await processAccessibilityResults(testResultsDir);

    // Generate final dashboard
    await generateTestDashboard(testResultsDir);

    console.log('✅ Test results processed successfully');
    console.log(`📊 Reports available in: ${testResultsDir}`);

  } catch (error) {
    console.error('❌ Teardown failed:', error);
  }

  console.log('✅ Playwright global teardown completed');
}

async function generateTestSummary(testResultsDir: string) {
  console.log('📋 Generating test summary...');

  const resultsFile = resolve(testResultsDir, 'results.json');
  if (!existsSync(resultsFile)) {
    console.warn('  ⚠ No test results file found');
    return;
  }

  const results = JSON.parse(readFileSync(resultsFile, 'utf8'));
  const summary = {
    timestamp: new Date().toISOString(),
    stats: {
      total: results.suites?.reduce((total: number, suite: any) =>
        total + (suite.tests?.length || 0), 0) || 0,
      passed: 0,
      failed: 0,
      skipped: 0,
      flaky: 0
    },
    browsers: {} as Record<string, any>,
    duration: results.stats?.duration || 0
  };

  // Process test results
  results.suites?.forEach((suite: any) => {
    suite.tests?.forEach((test: any) => {
      test.results?.forEach((result: any) => {
        const browser = result.workerIndex || 'unknown';

        if (!summary.browsers[browser]) {
          summary.browsers[browser] = { passed: 0, failed: 0, skipped: 0 };
        }

        if (result.status === 'passed') {
          summary.stats.passed++;
          summary.browsers[browser].passed++;
        } else if (result.status === 'failed') {
          summary.stats.failed++;
          summary.browsers[browser].failed++;
        } else if (result.status === 'skipped') {
          summary.stats.skipped++;
          summary.browsers[browser].skipped++;
        }

        if (result.retry > 0) {
          summary.stats.flaky++;
        }
      });
    });
  });

  // Save summary
  writeFileSync(
    resolve(testResultsDir, 'test-summary.json'),
    JSON.stringify(summary, null, 2)
  );

  console.log(`  ✓ Tests: ${summary.stats.total} (${summary.stats.passed} passed, ${summary.stats.failed} failed)`);
}

async function processPerformanceResults(testResultsDir: string) {
  console.log('⚡ Processing performance results...');

  const performanceDir = resolve(testResultsDir, 'performance-reports');
  if (!existsSync(performanceDir)) {
    console.warn('  ⚠ No performance results found');
    return;
  }

  const baselineFile = resolve(testResultsDir, 'performance-baselines.json');
  let baselines = {};

  if (existsSync(baselineFile)) {
    baselines = JSON.parse(readFileSync(baselineFile, 'utf8'));
  }

  const performanceFiles = readdirSync(performanceDir).filter(f => f.endsWith('.json'));
  const performanceResults = [];

  for (const file of performanceFiles) {
    try {
      const filePath = resolve(performanceDir, file);
      const result = JSON.parse(readFileSync(filePath, 'utf8'));
      performanceResults.push({
        file: file.replace('.json', ''),
        ...result
      });
    } catch (error) {
      console.warn(`  ⚠ Failed to process ${file}:`, error.message);
    }
  }

  // Generate performance summary
  const performanceSummary = {
    timestamp: new Date().toISOString(),
    baselines,
    results: performanceResults,
    violations: performanceResults.filter((result: any) =>
      result.violations && result.violations.length > 0
    ),
    recommendations: []
  };

  // Generate recommendations
  performanceResults.forEach((result: any) => {
    if (result.metrics?.renderTime > 100) {
      performanceSummary.recommendations.push(
        `Consider optimizing ${result.file} - render time: ${result.metrics.renderTime}ms`
      );
    }

    if (result.metrics?.bundleSize > 50000) {
      performanceSummary.recommendations.push(
        `Bundle size warning for ${result.file}: ${Math.round(result.metrics.bundleSize / 1024)}KB`
      );
    }
  });

  writeFileSync(
    resolve(testResultsDir, 'performance-summary.json'),
    JSON.stringify(performanceSummary, null, 2)
  );

  console.log(`  ✓ Processed ${performanceResults.length} performance results`);
}

async function processVisualResults(testResultsDir: string) {
  console.log('👁️ Processing visual regression results...');

  const visualDir = resolve(testResultsDir, 'visual-diffs');
  if (!existsSync(visualDir)) {
    console.warn('  ⚠ No visual regression results found');
    return;
  }

  const diffFiles = readdirSync(visualDir);
  const visualSummary = {
    timestamp: new Date().toISOString(),
    totalDiffs: diffFiles.length,
    diffs: diffFiles.map(file => ({
      name: file,
      path: resolve(visualDir, file)
    }))
  };

  writeFileSync(
    resolve(testResultsDir, 'visual-summary.json'),
    JSON.stringify(visualSummary, null, 2)
  );

  console.log(`  ✓ Found ${diffFiles.length} visual differences`);
}

async function processAccessibilityResults(testResultsDir: string) {
  console.log('♿ Processing accessibility results...');

  const a11yDir = resolve(testResultsDir, 'accessibility-reports');
  if (!existsSync(a11yDir)) {
    console.warn('  ⚠ No accessibility results found');
    return;
  }

  const a11yFiles = readdirSync(a11yDir).filter(f => f.endsWith('.json'));
  const a11yResults = [];
  let totalViolations = 0;

  for (const file of a11yFiles) {
    try {
      const filePath = resolve(a11yDir, file);
      const result = JSON.parse(readFileSync(filePath, 'utf8'));
      a11yResults.push({
        component: file.replace('.json', ''),
        ...result
      });
      totalViolations += result.violations?.length || 0;
    } catch (error) {
      console.warn(`  ⚠ Failed to process ${file}:`, error.message);
    }
  }

  const a11ySummary = {
    timestamp: new Date().toISOString(),
    totalComponents: a11yResults.length,
    totalViolations,
    components: a11yResults,
    criticalViolations: a11yResults.filter((result: any) =>
      result.violations?.some((v: any) => v.impact === 'critical')
    ).length
  };

  writeFileSync(
    resolve(testResultsDir, 'accessibility-summary.json'),
    JSON.stringify(a11ySummary, null, 2)
  );

  console.log(`  ✓ Processed ${a11yResults.length} accessibility reports`);
  console.log(`  ✓ Found ${totalViolations} total violations`);
}

async function generateTestDashboard(testResultsDir: string) {
  console.log('📊 Generating test dashboard...');

  // Read all summary files
  const summaryFiles = [
    'test-summary.json',
    'performance-summary.json',
    'visual-summary.json',
    'accessibility-summary.json'
  ];

  const dashboardData: Record<string, any> = {
    timestamp: new Date().toISOString(),
    project: 'Modern Basis Design System'
  };

  for (const file of summaryFiles) {
    const filePath = resolve(testResultsDir, file);
    if (existsSync(filePath)) {
      const key = file.replace('-summary.json', '').replace('.json', '');
      try {
        dashboardData[key] = JSON.parse(readFileSync(filePath, 'utf8'));
      } catch (error) {
        console.warn(`  ⚠ Failed to read ${file}:`, error.message);
      }
    }
  }

  // Generate HTML dashboard
  const htmlDashboard = generateHtmlDashboard(dashboardData);
  writeFileSync(resolve(testResultsDir, 'dashboard.html'), htmlDashboard);

  // Generate JSON dashboard
  writeFileSync(
    resolve(testResultsDir, 'dashboard.json'),
    JSON.stringify(dashboardData, null, 2)
  );

  console.log('  ✓ Dashboard generated');
}

function generateHtmlDashboard(data: any): string {
  const testStats = data.test?.stats || {};
  const performanceViolations = data.performance?.violations?.length || 0;
  const visualDiffs = data.visual?.totalDiffs || 0;
  const a11yViolations = data.accessibility?.totalViolations || 0;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Basis - Test Dashboard</title>
    <style>
        body { font-family: system-ui, sans-serif; margin: 2rem; background: #f8fafc; }
        .header { text-align: center; margin-bottom: 2rem; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .stat-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .stat-title { font-size: 0.875rem; font-weight: 600; color: #64748b; margin-bottom: 0.5rem; }
        .stat-value { font-size: 2rem; font-weight: bold; margin-bottom: 0.5rem; }
        .stat-value.success { color: #059669; }
        .stat-value.warning { color: #d97706; }
        .stat-value.error { color: #dc2626; }
        .timestamp { text-align: center; color: #64748b; font-size: 0.875rem; }
        .recommendations { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    </style>
</head>
<body>
    <div class="header">
        <h1>Modern Basis Design System</h1>
        <h2>Test Results Dashboard</h2>
    </div>

    <div class="stats">
        <div class="stat-card">
            <div class="stat-title">Unit Tests</div>
            <div class="stat-value ${testStats.failed > 0 ? 'error' : 'success'}">
                ${testStats.passed || 0} / ${testStats.total || 0}
            </div>
            <div>Passed</div>
        </div>

        <div class="stat-card">
            <div class="stat-title">Performance Issues</div>
            <div class="stat-value ${performanceViolations > 0 ? 'warning' : 'success'}">
                ${performanceViolations}
            </div>
            <div>Violations</div>
        </div>

        <div class="stat-card">
            <div class="stat-title">Visual Regressions</div>
            <div class="stat-value ${visualDiffs > 0 ? 'warning' : 'success'}">
                ${visualDiffs}
            </div>
            <div>Differences</div>
        </div>

        <div class="stat-card">
            <div class="stat-title">Accessibility Issues</div>
            <div class="stat-value ${a11yViolations > 0 ? 'error' : 'success'}">
                ${a11yViolations}
            </div>
            <div>Violations</div>
        </div>
    </div>

    ${data.performance?.recommendations?.length > 0 ? `
    <div class="recommendations">
        <h3>Recommendations</h3>
        <ul>
            ${data.performance.recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}
        </ul>
    </div>
    ` : ''}

    <div class="timestamp">
        Generated: ${new Date(data.timestamp).toLocaleString()}
    </div>
</body>
</html>`;
}

export default globalTeardown;