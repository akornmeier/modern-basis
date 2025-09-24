import type { TestRunnerConfig } from '@storybook/test-runner';
import { checkA11y, injectAxe } from 'axe-playwright';

const config: TestRunnerConfig = {
  // Pre-visit hook to inject axe for accessibility testing
  async preVisit(page) {
    await injectAxe(page);
  },
  
  // Post-visit hook to run accessibility tests
  async postVisit(page, context) {
    // Run accessibility tests on all stories
    await checkA11y(page, '#storybook-root', {
      detailedReport: true,
      detailedReportOptions: {
        html: true,
      },
    });
    
    // Performance testing for stories marked with performance testing
    if (context.title.includes('PerformanceTest')) {
      // Measure rendering performance
      const performanceMetrics = await page.evaluate(() => {
        return JSON.parse(JSON.stringify(performance.getEntriesByType('measure')));
      });
      
      // Log performance metrics
      console.log('Performance metrics for', context.title, performanceMetrics);
      
      // Check if component meets constitutional performance requirements
      const renderTime = performanceMetrics.find(m => m.name.includes('render'))?.duration;
      if (renderTime && renderTime > 50) {
        throw new Error(`Component render time ${renderTime}ms exceeds constitutional requirement of <50ms`);
      }
    }
    
    // Visual regression testing setup (placeholder)
    if (context.title.includes('VisualTest')) {
      // This would integrate with visual testing tools
      await page.screenshot({ 
        path: `./visual-tests/${context.title.replace(/\s+/g, '-').toLowerCase()}.png`,
        fullPage: true 
      });
    }
  },
  
  // Custom test preparation
  async prepare({ page, browserContext, testRunnerConfig }) {
    // Set up any global test configuration
    await page.setViewportSize({ width: 1024, height: 768 });
    
    // Add custom CSS for consistent testing
    await page.addStyleTag({
      content: `
        /* Ensure consistent rendering for tests */
        * {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        
        /* Hide Storybook UI for cleaner screenshots */
        .sb-show-main.sb-main-padded {
          padding: 1rem;
        }
      `
    });
  },
  
  // Tags to control which stories are tested
  tags: {
    include: ['test', 'accessibility', 'performance'],
    exclude: ['skip-test'],
  }
};

export default config;