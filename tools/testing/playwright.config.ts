/**
 * Playwright Configuration for Modern Basis Design System
 *
 * Comprehensive cross-browser testing setup including:
 * - Cross-browser compatibility testing (Chrome, Firefox, Safari)
 * - Component testing
 * - Visual regression testing
 * - Accessibility testing integration
 * - Performance testing
 */

import { defineConfig, devices } from '@playwright/test';
import { resolve } from 'path';

const rootDir = resolve(__dirname, '../..');

export default defineConfig({
  // Test directory
  testDir: resolve(rootDir, 'tests/e2e'),

  // Global test patterns
  testMatch: [
    '**/tests/**/*.spec.ts',
    '**/tests/**/*.test.ts',
    '**/*.e2e.test.ts',
    '**/*.visual.test.ts'
  ],

  // Test configuration
  timeout: 30000,
  expect: {
    timeout: 10000,
    // Visual comparison threshold
    threshold: 0.2,
    // Animation handling
    animations: 'disabled'
  },

  // Test execution
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  // Reporting
  reporter: [
    ['html', { outputFolder: 'test-results/html-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
    ...(process.env.CI ? [['github']] : [])
  ],

  // Global setup and teardown
  globalSetup: resolve(__dirname, 'playwright-global-setup.ts'),
  globalTeardown: resolve(__dirname, 'playwright-global-teardown.ts'),

  // Output directory
  outputDir: 'test-results',

  // Development server for component testing
  webServer: {
    command: 'pnpm storybook',
    url: 'http://localhost:6006',
    reuseExistingServer: !process.env.CI,
    timeout: 120000
  },

  // Browser configurations
  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
        launchOptions: {
          args: [
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--disable-dev-shm-usage'
          ]
        }
      }
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        viewport: { width: 1280, height: 720 }
      }
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        viewport: { width: 1280, height: 720 }
      }
    },

    // Mobile browsers
    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 5']
      }
    },

    {
      name: 'mobile-safari',
      use: {
        ...devices['iPhone 12']
      }
    },

    // Tablet browsers
    {
      name: 'tablet-chrome',
      use: {
        ...devices['Galaxy Tab S4']
      }
    },

    {
      name: 'tablet-safari',
      use: {
        ...devices['iPad Pro']
      }
    },

    // High DPI testing
    {
      name: 'high-dpi',
      use: {
        ...devices['Desktop Chrome HiDPI'],
        viewport: { width: 1920, height: 1080 }
      }
    }
  ],

  // Global test configuration
  use: {
    // Base URL for tests
    baseURL: 'http://localhost:6006',

    // Browser context options
    ignoreHTTPSErrors: true,

    // Screenshot and video settings
    screenshot: {
      mode: 'only-on-failure',
      fullPage: true
    },

    video: {
      mode: 'retain-on-failure',
      size: { width: 1280, height: 720 }
    },

    // Trace collection
    trace: process.env.CI ? 'retain-on-failure' : 'on-first-retry',

    // Action timeout
    actionTimeout: 10000,

    // Navigation timeout
    navigationTimeout: 30000,

    // Custom test fixtures
    testIdAttribute: 'data-testid'
  },

  // Test metadata
  metadata: {
    project: 'modern-basis',
    version: process.env.npm_package_version || '0.1.0',
    environment: process.env.NODE_ENV || 'test',
    ci: process.env.CI || false
  }
});