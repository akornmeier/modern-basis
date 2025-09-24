import { defineConfig, devices } from '@playwright/test';

/**
 * Visual regression testing configuration for modern-basis design system
 * Supports cross-browser testing and responsive design validation
 */
export default defineConfig({
  testDir: './packages/storybook/.storybook/visual-tests',
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results.json' }],
    ['github'] // GitHub Actions integration
  ],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'http://localhost:6006',
    
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    
    /* Take screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Record video on failure */
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },

    /* Test against branded browsers. */
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],

  /* Visual comparison settings */
  expect: {
    // Threshold for pixel differences (0-1, where 1 means identical)
    toHaveScreenshot: { 
      threshold: 0.2, // Allow 20% difference for cross-browser consistency
      mode: 'pixel'
    },
    toMatchSnapshot: { 
      threshold: 0.2
    }
  },

  /* Run your local dev server before starting the tests */
  webServer: {
    command: 'pnpm run storybook',
    url: 'http://localhost:6006',
    reuseExistingServer: !process.env.CI,
    timeout: 120000, // 2 minutes for Storybook to start
  },
  
  /* Global setup and teardown */
  globalSetup: require.resolve('./tools/config/playwright-global-setup.ts'),
  globalTeardown: require.resolve('./tools/config/playwright-global-teardown.ts'),

  /* Test timeout */
  timeout: 30000,
  
  /* Global test setup */
  testMatch: '**/*.visual.test.ts',
  
  /* Output directories */
  outputDir: 'test-results',
});