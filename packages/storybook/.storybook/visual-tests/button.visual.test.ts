import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

// Visual regression test configuration
const STORYBOOK_URL = 'http://localhost:6006';
const COMPONENT_PATH = '/story/components-button';

// Test viewports for responsive design validation
const viewports = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1024, height: 768 },
  { name: 'wide', width: 1440, height: 900 }
];

// Helper function to navigate to story and wait for load
async function navigateToStory(page: Page, storyPath: string) {
  await page.goto(`${STORYBOOK_URL}/iframe.html?path=${storyPath}`);
  
  // Wait for component to be rendered
  await page.waitForSelector('modern-button', { timeout: 10000 });
  
  // Wait for any animations or loading to complete
  await page.waitForTimeout(500);
  
  // Ensure fonts are loaded
  await page.waitForLoadState('networkidle');
}

test.describe('Button Visual Regression Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Set up consistent test environment
    await page.setViewportSize({ width: 1024, height: 768 });
    
    // Add custom CSS to hide Storybook chrome and ensure consistent rendering
    await page.addStyleTag({
      content: `
        /* Hide Storybook UI elements */
        #storybook-preview-wrapper {
          padding: 2rem;
          background: white;
        }
        
        /* Ensure consistent font rendering */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        /* Disable animations for consistent screenshots */
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `
    });
  });

  test.describe('Default Button States', () => {
    test('should render default button correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--default`);
      
      const button = page.locator('modern-button');
      await expect(button).toHaveScreenshot('button-default.png');
    });

    test('should render disabled button correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--disabled`);
      
      const buttonContainer = page.locator('div').first();
      await expect(buttonContainer).toHaveScreenshot('button-disabled-variants.png');
    });

    test('should render loading button correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--loading`);
      
      const buttonContainer = page.locator('div').first();
      await expect(buttonContainer).toHaveScreenshot('button-loading-variants.png');
    });
  });

  test.describe('Button Variants', () => {
    const variants = ['primary', 'secondary', 'accent', 'neutral', 'ghost', 'link'];

    variants.forEach(variant => {
      test(`should render ${variant} variant correctly`, async ({ page }) => {
        await navigateToStory(page, `${COMPONENT_PATH}--${variant}`);
        
        const button = page.locator('modern-button');
        await expect(button).toHaveScreenshot(`button-${variant}.png`);
      });
    });

    test('should render all variants together', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--all-variants`);
      
      const variantGrid = page.locator('div').first();
      await expect(variantGrid).toHaveScreenshot('button-all-variants.png');
    });
  });

  test.describe('Button Sizes', () => {
    test('should render all sizes correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--sizes`);
      
      const sizeContainer = page.locator('div').first();
      await expect(sizeContainer).toHaveScreenshot('button-all-sizes.png');
    });
  });

  test.describe('Interactive States', () => {
    test('should render hover state correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--default`);
      
      const button = page.locator('modern-button');
      
      // Capture default state
      await expect(button).toHaveScreenshot('button-default-state.png');
      
      // Capture hover state
      await button.hover();
      await page.waitForTimeout(100); // Wait for hover transition
      await expect(button).toHaveScreenshot('button-hover-state.png');
    });

    test('should render focus state correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--default`);
      
      const button = page.locator('modern-button');
      
      // Focus the button using keyboard
      await button.focus();
      await expect(button).toHaveScreenshot('button-focus-state.png');
    });

    test('should render active state correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--default`);
      
      const button = page.locator('modern-button');
      
      // Simulate active state (mousedown without mouseup)
      await button.dispatchEvent('mousedown');
      await expect(button).toHaveScreenshot('button-active-state.png');
    });
  });

  test.describe('Responsive Design', () => {
    viewports.forEach(viewport => {
      test(`should render correctly on ${viewport.name} viewport`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await navigateToStory(page, `${COMPONENT_PATH}--all-variants`);
        
        const variantGrid = page.locator('div').first();
        await expect(variantGrid).toHaveScreenshot(`button-variants-${viewport.name}.png`);
      });
    });
  });

  test.describe('Design Token Integration', () => {
    test('should render with design tokens applied', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--design-tokens`);
      
      const tokenContainer = page.locator('div').first();
      await expect(tokenContainer).toHaveScreenshot('button-design-tokens.png');
    });

    test('should render with custom token overrides', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--default`);
      
      // Override design tokens
      await page.addStyleTag({
        content: `
          modern-button {
            --btn-bg: #ff6b6b;
            --btn-color: white;
            --btn-border-radius: 20px;
          }
        `
      });
      
      const button = page.locator('modern-button');
      await expect(button).toHaveScreenshot('button-custom-tokens.png');
    });
  });

  test.describe('Framework Integration Preview', () => {
    test('should render Angular preview correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--angular-preview`);
      
      const preview = page.locator('div').first();
      await expect(preview).toHaveScreenshot('button-angular-preview.png');
    });

    test('should render Vue preview correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--vue-preview`);
      
      const preview = page.locator('div').first();
      await expect(preview).toHaveScreenshot('button-vue-preview.png');
    });
  });

  test.describe('Performance Visualization', () => {
    test('should render performance test grid', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--performance-test`);
      
      // Wait for all buttons to render
      await page.waitForSelector('modern-button:nth-child(50)');
      
      const grid = page.locator('div').first();
      await expect(grid).toHaveScreenshot('button-performance-grid.png');
    });
  });

  test.describe('Accessibility Visual Indicators', () => {
    test('should render accessibility features visually', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--accessibility-test`);
      
      const container = page.locator('div').first();
      await expect(container).toHaveScreenshot('button-accessibility-features.png');
    });

    test('should show focus indicators correctly', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--accessibility-test`);
      
      // Focus each button and capture
      const buttons = page.locator('modern-button');
      const count = await buttons.count();
      
      for (let i = 0; i < count; i++) {
        await buttons.nth(i).focus();
        await expect(buttons.nth(i)).toHaveScreenshot(`button-focus-indicator-${i}.png`);
      }
    });
  });

  test.describe('Dark Mode Support', () => {
    test('should render correctly in dark mode', async ({ page }) => {
      // Simulate dark mode
      await page.emulateMedia({ colorScheme: 'dark' });
      await navigateToStory(page, `${COMPONENT_PATH}--all-variants`);
      
      const variantGrid = page.locator('div').first();
      await expect(variantGrid).toHaveScreenshot('button-dark-mode.png');
    });

    test('should handle theme transitions', async ({ page }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--default`);
      
      const button = page.locator('modern-button');
      
      // Capture light mode
      await expect(button).toHaveScreenshot('button-light-mode.png');
      
      // Switch to dark mode
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.waitForTimeout(100); // Wait for transition
      await expect(button).toHaveScreenshot('button-dark-mode-single.png');
    });
  });

  test.describe('Cross-browser Consistency', () => {
    // These tests would run across different browsers
    // Playwright automatically handles this with browser matrix
    
    test('should render consistently across browsers', async ({ page, browserName }) => {
      await navigateToStory(page, `${COMPONENT_PATH}--all-variants`);
      
      const variantGrid = page.locator('div').first();
      await expect(variantGrid).toHaveScreenshot(`button-variants-${browserName}.png`);
    });
  });
});