/**
 * Playwright Global Setup for Modern Basis Design System
 *
 * Performs global initialization before all tests:
 * - Build verification
 * - Test environment setup
 * - Performance baseline establishment
 * - Screenshot directories preparation
 */

import { chromium, FullConfig } from '@playwright/test';
import { execSync } from 'child_process';
import { existsSync, mkdirSync, rmSync } from 'fs';
import { resolve } from 'path';

const rootDir = resolve(__dirname, '../..');

async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting Playwright global setup...');

  // Clean previous test results
  const testResultsDir = resolve(rootDir, 'test-results');
  if (existsSync(testResultsDir)) {
    console.log('🧹 Cleaning previous test results...');
    rmSync(testResultsDir, { recursive: true, force: true });
  }

  // Create necessary directories
  mkdirSync(testResultsDir, { recursive: true });
  mkdirSync(resolve(testResultsDir, 'visual-baselines'), { recursive: true });
  mkdirSync(resolve(testResultsDir, 'visual-diffs'), { recursive: true });
  mkdirSync(resolve(testResultsDir, 'accessibility-reports'), { recursive: true });
  mkdirSync(resolve(testResultsDir, 'performance-reports'), { recursive: true });

  // Verify build artifacts exist
  console.log('🔍 Verifying build artifacts...');
  const requiredArtifacts = [
    'packages/tokens/dist',
    'packages/components/dist',
    'packages/angular/dist',
    'packages/vue/dist'
  ];

  const missingArtifacts = requiredArtifacts.filter(
    artifact => !existsSync(resolve(rootDir, artifact))
  );

  if (missingArtifacts.length > 0) {
    console.log('📦 Building missing artifacts...');
    try {
      execSync('pnpm build', {
        cwd: rootDir,
        stdio: 'inherit',
        timeout: 300000 // 5 minutes
      });
    } catch (error) {
      console.error('❌ Build failed:', error);
      process.exit(1);
    }
  }

  // Start test browser for baseline establishment
  console.log('🌐 Establishing performance baselines...');
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Navigate to Storybook to ensure it's running
    await page.goto('http://localhost:6006', {
      waitUntil: 'networkidle',
      timeout: 60000
    });

    // Wait for Storybook to fully load
    await page.waitForSelector('[data-testid="storybook-preview-iframe"]', {
      timeout: 30000
    });

    console.log('✅ Storybook is accessible');

    // Establish performance baselines for key components
    await establishPerformanceBaselines(page);

    // Take baseline screenshots for visual regression
    await takeBaselineScreenshots(page);

  } catch (error) {
    console.error('❌ Setup failed:', error);
    throw error;
  } finally {
    await browser.close();
  }

  console.log('✅ Playwright global setup completed');
}

async function establishPerformanceBaselines(page: any) {
  console.log('📊 Establishing performance baselines...');

  const components = [
    'button--primary',
    'button--secondary',
    'design-tokens--color-palette'
  ];

  const baselines: Record<string, any> = {};

  for (const component of components) {
    try {
      // Navigate to component story
      await page.goto(`http://localhost:6006/?path=/story/${component}`, {
        waitUntil: 'networkidle'
      });

      // Measure performance
      const metrics = await page.evaluate(() => {
        const start = performance.now();

        // Trigger any animations or interactions
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
          btn.dispatchEvent(new Event('mouseover'));
          btn.dispatchEvent(new Event('mouseout'));
        });

        const end = performance.now();

        return {
          renderTime: end - start,
          memory: (performance as any).memory ? {
            used: (performance as any).memory.usedJSHeapSize,
            total: (performance as any).memory.totalJSHeapSize
          } : null,
          timing: performance.timing ? {
            loadTime: performance.timing.loadEventEnd - performance.timing.navigationStart,
            domReady: performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart
          } : null
        };
      });

      baselines[component] = metrics;
      console.log(`  ✓ ${component}: ${metrics.renderTime.toFixed(2)}ms`);

    } catch (error) {
      console.warn(`  ⚠ Failed to establish baseline for ${component}:`, error.message);
    }
  }

  // Save baselines to file
  const baselineFile = resolve(rootDir, 'test-results/performance-baselines.json');
  require('fs').writeFileSync(baselineFile, JSON.stringify(baselines, null, 2));
}

async function takeBaselineScreenshots(page: any) {
  console.log('📸 Taking baseline screenshots...');

  const stories = [
    { name: 'button-primary', path: 'button--primary' },
    { name: 'button-secondary', path: 'button--secondary' },
    { name: 'button-disabled', path: 'button--disabled' },
    { name: 'tokens-colors', path: 'design-tokens--color-palette' }
  ];

  for (const story of stories) {
    try {
      await page.goto(`http://localhost:6006/iframe.html?args=&id=${story.path}`, {
        waitUntil: 'networkidle'
      });

      // Wait for component to render
      await page.waitForTimeout(1000);

      // Take screenshot
      const screenshotPath = resolve(
        rootDir,
        `test-results/visual-baselines/${story.name}.png`
      );

      await page.screenshot({
        path: screenshotPath,
        fullPage: false,
        clip: { x: 0, y: 0, width: 800, height: 600 }
      });

      console.log(`  ✓ ${story.name}`);

    } catch (error) {
      console.warn(`  ⚠ Failed to capture baseline for ${story.name}:`, error.message);
    }
  }
}

export default globalSetup;