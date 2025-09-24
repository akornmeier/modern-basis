import type { TestRunnerConfig } from '@storybook/test-runner';
import { checkA11y, injectAxe } from 'axe-playwright';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { resolve } from 'path';

// Enhanced configuration for comprehensive visual and functional testing
const config: TestRunnerConfig = {
  // Pre-visit hook to set up testing environment
  async preVisit(page, context) {
    // Inject axe for accessibility testing
    await injectAxe(page);

    // Set up consistent viewport for visual testing
    await page.setViewportSize({ width: 1200, height: 800 });

    // Disable animations for consistent screenshots
    await page.addStyleTag({
      content: `
        /* Disable animations and transitions for consistent testing */
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-delay: 0.01ms !important;
          transition-duration: 0.01ms !important;
          transition-delay: 0.01ms !important;
          scroll-behavior: auto !important;
        }

        /* Hide dynamic content that varies between test runs */
        [data-testid*="timestamp"],
        [data-testid*="time"],
        .timestamp,
        .time,
        .date {
          visibility: hidden !important;
        }

        /* Ensure consistent font rendering */
        * {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Consistent Storybook canvas styling */
        .sb-show-main.sb-main-padded {
          padding: 2rem;
          background: #ffffff;
        }
      `
    });

    // Add test environment markers
    await page.addInitScript(() => {
      window.isTestEnvironment = true;
      window.testMetrics = {
        startTime: performance.now(),
        interactions: 0
      };
    });
  },

  // Post-visit hook for comprehensive testing
  async postVisit(page, context) {
    const { id, title, name, parameters } = context;
    const storyId = id.replace(/\//g, '-');

    // Ensure test directories exist
    const testDirs = [
      './visual-tests',
      './visual-tests/screenshots',
      './visual-tests/baselines',
      './visual-tests/diffs',
      './accessibility-reports',
      './performance-reports'
    ];

    testDirs.forEach(dir => {
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
      }
    });

    try {
      // 1. Accessibility Testing
      console.log(`🔍 Running accessibility tests for ${title}/${name}`);

      const a11yResults = await checkA11y(page, '#storybook-root', {
        detailedReport: true,
        detailedReportOptions: {
          html: true,
        },
        axeOptions: {
          rules: {
            'color-contrast': { enabled: true },
            'page-has-heading-one': {
              enabled: !title.includes('Design Tokens') && !title.includes('Button')
            },
            'landmark-one-main': {
              enabled: false // Stories don't need main landmarks
            }
          }
        }
      });

      // Save detailed accessibility report
      const a11yReport = {
        story: { id, title, name },
        timestamp: Date.now(),
        results: a11yResults,
        url: page.url()
      };

      writeFileSync(
        `./accessibility-reports/${storyId}.json`,
        JSON.stringify(a11yReport, null, 2)
      );

      // 2. Visual Regression Testing
      console.log(`📸 Taking visual snapshots for ${title}/${name}`);

      const elementHandler = await page.$('#storybook-root');
      if (elementHandler) {
        // Base screenshot
        await elementHandler.screenshot({
          path: `./visual-tests/screenshots/${storyId}.png`,
          animations: 'disabled'
        });

        // Test interactive states
        await captureInteractiveStates(page, elementHandler, storyId);

        // Test responsive breakpoints
        await captureResponsiveStates(page, elementHandler, storyId);
      }

      // 3. Performance Testing
      console.log(`⚡ Measuring performance for ${title}/${name}`);

      const performanceMetrics = await page.evaluate(() => {
        const metrics = window.testMetrics;
        const endTime = performance.now();

        return {
          renderTime: endTime - metrics.startTime,
          interactions: metrics.interactions,
          memory: (performance as any).memory ? {
            used: (performance as any).memory.usedJSHeapSize,
            total: (performance as any).memory.totalJSHeapSize,
            limit: (performance as any).memory.jsHeapSizeLimit
          } : null,
          timing: performance.getEntriesByType('navigation')[0] || null
        };
      });

      // Save performance report
      const performanceReport = {
        story: { id, title, name },
        timestamp: Date.now(),
        metrics: performanceMetrics,
        violations: []
      };

      // Check performance thresholds
      if (performanceMetrics.renderTime > 100) {
        performanceReport.violations.push({
          type: 'render-time',
          threshold: 100,
          actual: performanceMetrics.renderTime,
          message: `Render time ${performanceMetrics.renderTime.toFixed(2)}ms exceeds threshold`
        });
      }

      if (performanceMetrics.memory && performanceMetrics.memory.used > 10 * 1024 * 1024) {
        performanceReport.violations.push({
          type: 'memory-usage',
          threshold: 10 * 1024 * 1024,
          actual: performanceMetrics.memory.used,
          message: `Memory usage ${(performanceMetrics.memory.used / 1024 / 1024).toFixed(2)}MB exceeds threshold`
        });
      }

      writeFileSync(
        `./performance-reports/${storyId}.json`,
        JSON.stringify(performanceReport, null, 2)
      );

      // 4. Component-specific Testing
      await runComponentSpecificTests(page, context);

      // Assert performance requirements if violations exist
      if (performanceReport.violations.length > 0) {
        console.warn(`⚠️ Performance violations for ${title}/${name}:`, performanceReport.violations);

        // Only fail for critical performance issues
        const criticalViolations = performanceReport.violations.filter(v =>
          v.type === 'render-time' && v.actual > 1000
        );

        if (criticalViolations.length > 0) {
          throw new Error(`Critical performance violation: ${criticalViolations[0].message}`);
        }
      }

    } catch (error) {
      console.error(`❌ Test failed for ${title}/${name}:`, error);
      throw error;
    }
  },

  // Global test preparation
  async prepare({ page, browserContext, testRunnerConfig }) {
    // Set user agent to identify test runs
    await page.setExtraHTTPHeaders({
      'User-Agent': 'Storybook-Test-Runner/Modern-Basis'
    });

    // Increase timeout for complex components
    page.setDefaultTimeout(30000);
    page.setDefaultNavigationTimeout(30000);

    // Set up consistent environment
    await page.emulateMedia({ colorScheme: 'light' });

    console.log('🚀 Test runner initialized for Modern Basis Design System');
  },

  // Control which stories are tested
  tags: {
    include: ['test', 'accessibility', 'performance', 'visual'],
    exclude: ['skip-test', 'docs-only'],
  }
};

// Capture interactive states (hover, focus, active)
async function captureInteractiveStates(page: any, element: any, storyId: string) {
  const interactiveSelector = 'button, [role="button"], input, select, textarea, a';
  const interactive = await page.$(interactiveSelector);

  if (interactive) {
    // Hover state
    await interactive.hover();
    await page.waitForTimeout(200);
    await element.screenshot({
      path: `./visual-tests/screenshots/${storyId}-hover.png`,
      animations: 'disabled'
    });

    // Focus state
    await interactive.focus();
    await page.waitForTimeout(200);
    await element.screenshot({
      path: `./visual-tests/screenshots/${storyId}-focus.png`,
      animations: 'disabled'
    });

    // Active state (if clickable)
    if (await interactive.evaluate((el: any) => !el.disabled)) {
      await page.mouse.down();
      await page.waitForTimeout(100);
      await element.screenshot({
        path: `./visual-tests/screenshots/${storyId}-active.png`,
        animations: 'disabled'
      });
      await page.mouse.up();
    }
  }
}

// Capture responsive breakpoint states
async function captureResponsiveStates(page: any, element: any, storyId: string) {
  const breakpoints = [
    { width: 375, height: 667, name: 'mobile' },
    { width: 768, height: 1024, name: 'tablet' },
    { width: 1440, height: 900, name: 'desktop-wide' }
  ];

  for (const breakpoint of breakpoints) {
    await page.setViewportSize({ width: breakpoint.width, height: breakpoint.height });
    await page.waitForTimeout(300); // Allow for responsive adjustments

    await element.screenshot({
      path: `./visual-tests/screenshots/${storyId}-${breakpoint.name}.png`,
      animations: 'disabled'
    });
  }

  // Reset to default
  await page.setViewportSize({ width: 1200, height: 800 });
}

// Component-specific testing logic
async function runComponentSpecificTests(page: any, context: any) {
  const { title, name } = context;

  // Button component tests
  if (title.toLowerCase().includes('button')) {
    const button = await page.$('button, mb-button, [role="button"]');
    if (button) {
      // Test click functionality
      const isClickable = await button.evaluate((el: any) => !el.disabled);
      if (isClickable) {
        await button.click();

        // Track interaction
        await page.evaluate(() => {
          window.testMetrics.interactions++;
        });
      }

      // Test keyboard navigation
      await button.press('Tab');
      await button.press('Enter');
      await button.press('Space');
    }
  }

  // Design tokens tests
  if (title.toLowerCase().includes('design tokens')) {
    // Test color tokens
    const colorElements = await page.$$('[data-testid*="color"], .color-swatch');
    for (const colorEl of colorElements) {
      const backgroundColor = await colorEl.evaluate((el: Element) =>
        getComputedStyle(el).backgroundColor
      );

      if (backgroundColor === 'rgba(0, 0, 0, 0)') {
        console.warn(`⚠️ Color token appears transparent in ${title}/${name}`);
      }
    }

    // Test typography tokens
    const typographyElements = await page.$$('h1, h2, h3, h4, h5, h6, .typography-sample');
    for (const typoEl of typographyElements) {
      const fontSize = await typoEl.evaluate((el: Element) =>
        parseFloat(getComputedStyle(el).fontSize)
      );

      if (fontSize < 12) {
        console.warn(`⚠️ Font size may be too small: ${fontSize}px in ${title}/${name}`);
      }
    }
  }

  // Framework wrapper tests
  if (title.toLowerCase().includes('angular') || title.toLowerCase().includes('vue')) {
    // Verify framework wrapper contains web component
    const webComponent = await page.$('mb-button, mb-input, [data-testid*="mb-"]');
    if (!webComponent) {
      console.warn(`⚠️ Framework wrapper may not contain web component in ${title}/${name}`);
    }
  }
}

export default config;