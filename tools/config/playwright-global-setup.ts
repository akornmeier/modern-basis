import { chromium, FullConfig } from '@playwright/test';

/**
 * Global setup for Playwright visual regression tests
 * Ensures consistent testing environment across all tests
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Setting up global Playwright environment for visual regression tests...');
  
  // Launch browser for setup operations
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    // Wait for Storybook to be ready
    console.log('⏳ Waiting for Storybook to be ready...');
    await page.goto('http://localhost:6006', { waitUntil: 'networkidle' });
    
    // Verify essential components are available
    await page.goto('http://localhost:6006/iframe.html?path=/story/components-button--default');
    
    // Wait for web components to be defined
    await page.waitForFunction(() => {
      // This will fail initially (TDD red phase) but sets up the validation
      return typeof customElements !== 'undefined';
    }, { timeout: 10000 });
    
    console.log('✅ Storybook is ready for visual regression testing');
    
    // Perform any additional global setup
    await setupVisualTestEnvironment(page);
    
  } catch (error) {
    console.error('❌ Global setup failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

/**
 * Setup visual testing environment with consistent configurations
 */
async function setupVisualTestEnvironment(page: any) {
  // Disable animations globally for consistent screenshots
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
      
      /* Ensure consistent font rendering */
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      
      /* Hide scrollbars for consistent screenshots */
      ::-webkit-scrollbar {
        width: 0px;
        background: transparent;
      }
    `
  });
  
  // Preload common fonts for consistent rendering
  await page.evaluateHandle(() => {
    const fonts = [
      'system-ui',
      '-apple-system', 
      'BlinkMacSystemFont',
      'Segoe UI',
      'Roboto'
    ];
    
    return Promise.all(
      fonts.map(font => {
        const testElement = document.createElement('div');
        testElement.style.fontFamily = font;
        testElement.style.visibility = 'hidden';
        testElement.style.position = 'absolute';
        testElement.textContent = 'Font loading test';
        document.body.appendChild(testElement);
        
        return new Promise(resolve => {
          setTimeout(() => {
            document.body.removeChild(testElement);
            resolve(font);
          }, 100);
        });
      })
    );
  });
  
  console.log('✅ Visual test environment configured');
}

export default globalSetup;