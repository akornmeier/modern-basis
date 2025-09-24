/**
 * Cross-browser Component Tests for Modern Basis Design System
 *
 * Tests components across all supported browsers:
 * - Chrome, Firefox, Safari (desktop)
 * - Mobile Chrome, Mobile Safari
 * - Tablet browsers
 */

import { test, expect } from '@playwright/test';
import { A11yTester } from '../../tools/testing/a11y-testing';

test.describe('Cross-browser Component Testing', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to Storybook
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test.describe('Button Component', () => {
    test('renders correctly across browsers', async ({ page, browserName }) => {
      // Navigate to button story
      await page.goto('/?path=/story/button--primary');

      // Wait for component to load
      await page.waitForSelector('mb-button', { timeout: 10000 });

      // Take screenshot for visual comparison
      await expect(page).toHaveScreenshot(`button-primary-${browserName}.png`);

      // Test basic functionality
      const button = page.locator('mb-button');
      await expect(button).toBeVisible();
      await expect(button).toBeEnabled();

      // Test click interaction
      let clickCount = 0;
      page.on('console', msg => {
        if (msg.text().includes('button clicked')) {
          clickCount++;
        }
      });

      await button.click();
      await page.waitForTimeout(100); // Allow event to process

      // Verify button responds to interaction
      await expect(button).toHaveClass(/clicked|active/);
    });

    test('handles keyboard navigation', async ({ page }) => {
      await page.goto('/?path=/story/button--primary');

      const button = page.locator('mb-button');
      await button.focus();

      // Verify focus state
      await expect(button).toBeFocused();

      // Test Enter key
      await page.keyboard.press('Enter');
      await expect(button).toHaveClass(/clicked|active/);

      // Test Space key
      await page.keyboard.press('Space');
      await expect(button).toHaveClass(/clicked|active/);
    });

    test('maintains consistent styling across browsers', async ({ page, browserName }) => {
      await page.goto('/?path=/story/button--primary');

      const button = page.locator('mb-button');

      // Get computed styles
      const styles = await button.evaluate(el => {
        const computed = getComputedStyle(el);
        return {
          backgroundColor: computed.backgroundColor,
          color: computed.color,
          borderRadius: computed.borderRadius,
          padding: computed.padding,
          fontSize: computed.fontSize,
          fontWeight: computed.fontWeight
        };
      });

      // Verify consistent design tokens are applied
      expect(styles.borderRadius).toBeTruthy();
      expect(styles.padding).toBeTruthy();
      expect(styles.backgroundColor).not.toBe('rgba(0, 0, 0, 0)'); // Not transparent

      // Browser-specific adjustments
      if (browserName === 'webkit') {
        // Safari specific checks
        expect(styles.fontWeight).toBeDefined();
      }

      if (browserName === 'firefox') {
        // Firefox specific checks
        expect(styles.fontSize).toBeDefined();
      }
    });

    test('works on mobile devices', async ({ page, isMobile }) => {
      test.skip(!isMobile, 'Mobile-only test');

      await page.goto('/?path=/story/button--primary');

      const button = page.locator('mb-button');

      // Test touch interaction
      await button.tap();
      await expect(button).toHaveClass(/clicked|active/);

      // Verify minimum touch target size (44px)
      const boundingBox = await button.boundingBox();
      expect(boundingBox?.width).toBeGreaterThanOrEqual(44);
      expect(boundingBox?.height).toBeGreaterThanOrEqual(44);
    });

    test('passes accessibility tests', async ({ page }) => {
      await page.goto('/?path=/story/button--primary');

      // Wait for component to load
      await page.waitForSelector('mb-button');

      // Run accessibility tests
      const a11yTester = new A11yTester({
        level: 'AA',
        includeColorContrast: true,
        includeKeyboard: true
      });

      const results = await a11yTester.testPage(page);

      // Verify no critical accessibility violations
      const criticalViolations = results.violations.filter(v => v.impact === 'critical');
      expect(criticalViolations.length).toBe(0);

      // Save accessibility report
      const reportPath = `test-results/accessibility-reports/button-${Date.now()}.json`;
      require('fs').writeFileSync(reportPath, JSON.stringify(results, null, 2));
    });
  });

  test.describe('Design Tokens', () => {
    test('renders color palette consistently', async ({ page, browserName }) => {
      await page.goto('/?path=/story/design-tokens--color-palette');

      // Wait for tokens to load
      await page.waitForSelector('[data-testid="color-palette"]');

      // Take screenshot for comparison
      await expect(page).toHaveScreenshot(`color-palette-${browserName}.png`);

      // Test color values are applied correctly
      const colorSwatch = page.locator('[data-color="primary"]').first();
      const backgroundColor = await colorSwatch.evaluate(el =>
        getComputedStyle(el).backgroundColor
      );

      // Verify color is not default
      expect(backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
      expect(backgroundColor).not.toBe('rgb(0, 0, 0)');
    });

    test('typography scales properly', async ({ page, browserName }) => {
      await page.goto('/?path=/story/design-tokens--typography');

      const headings = page.locator('h1, h2, h3, h4, h5, h6');
      const count = await headings.count();

      for (let i = 0; i < count; i++) {
        const heading = headings.nth(i);
        const fontSize = await heading.evaluate(el =>
          getComputedStyle(el).fontSize
        );

        // Verify font size is set
        expect(fontSize).toBeTruthy();
        expect(fontSize).not.toBe('16px'); // Should not be browser default
      }

      // Take screenshot for visual comparison
      await expect(page).toHaveScreenshot(`typography-${browserName}.png`);
    });
  });

  test.describe('Framework Integration', () => {
    test('Angular wrapper works correctly', async ({ page }) => {
      await page.goto('/?path=/story/angular--button-wrapper');

      const wrapper = page.locator('[data-testid="angular-button-wrapper"]');
      await expect(wrapper).toBeVisible();

      const button = wrapper.locator('mb-button');
      await expect(button).toBeVisible();

      // Test Angular-specific functionality
      await button.click();

      // Verify Angular change detection works
      const output = page.locator('[data-testid="click-output"]');
      await expect(output).toContainText('clicked');
    });

    test('Vue wrapper works correctly', async ({ page }) => {
      await page.goto('/?path=/story/vue--button-wrapper');

      const wrapper = page.locator('[data-testid="vue-button-wrapper"]');
      await expect(wrapper).toBeVisible();

      const button = wrapper.locator('mb-button');
      await expect(button).toBeVisible();

      // Test Vue-specific functionality
      await button.click();

      // Verify Vue reactivity works
      const output = page.locator('[data-testid="click-count"]');
      await expect(output).toContainText('1');
    });
  });

  test.describe('Performance', () => {
    test('loads within performance budget', async ({ page }) => {
      // Start performance monitoring
      await page.goto('/');

      // Measure page load time
      const loadTime = await page.evaluate(() => {
        return performance.timing.loadEventEnd - performance.timing.navigationStart;
      });

      // Verify within budget (5 seconds)
      expect(loadTime).toBeLessThan(5000);

      // Measure component render time
      const renderStart = Date.now();
      await page.goto('/?path=/story/button--primary');
      await page.waitForSelector('mb-button');
      const renderTime = Date.now() - renderStart;

      // Verify component renders quickly (2 seconds)
      expect(renderTime).toBeLessThan(2000);
    });

    test('handles memory usage efficiently', async ({ page }) => {
      await page.goto('/?path=/story/button--primary');

      // Get initial memory usage
      const initialMemory = await page.evaluate(() => {
        return (performance as any).memory ? (performance as any).memory.usedJSHeapSize : 0;
      });

      // Interact with component multiple times
      const button = page.locator('mb-button');
      for (let i = 0; i < 100; i++) {
        await button.click();
        await page.waitForTimeout(10);
      }

      // Get final memory usage
      const finalMemory = await page.evaluate(() => {
        return (performance as any).memory ? (performance as any).memory.usedJSHeapSize : 0;
      });

      // Verify no significant memory leak (less than 5MB increase)
      const memoryIncrease = finalMemory - initialMemory;
      expect(memoryIncrease).toBeLessThan(5 * 1024 * 1024); // 5MB
    });
  });

  test.describe('Responsive Design', () => {
    test('adapts to different screen sizes', async ({ page }) => {
      const viewports = [
        { width: 375, height: 667, name: 'mobile' },
        { width: 768, height: 1024, name: 'tablet' },
        { width: 1920, height: 1080, name: 'desktop' }
      ];

      for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        await page.goto('/?path=/story/button--primary');

        const button = page.locator('mb-button');

        // Take responsive screenshot
        await expect(page).toHaveScreenshot(`button-${viewport.name}.png`);

        // Verify button is visible and appropriately sized
        await expect(button).toBeVisible();

        const boundingBox = await button.boundingBox();
        expect(boundingBox?.width).toBeGreaterThan(0);
        expect(boundingBox?.height).toBeGreaterThan(0);

        // On mobile, ensure minimum touch target
        if (viewport.name === 'mobile') {
          expect(boundingBox?.width).toBeGreaterThanOrEqual(44);
          expect(boundingBox?.height).toBeGreaterThanOrEqual(44);
        }
      }
    });
  });
});