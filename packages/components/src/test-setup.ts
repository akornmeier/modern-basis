/**
 * Test setup for Lit components
 */

// Import polyfills for web components
import 'lit/polyfill-support.js';

// Mock for getComputedStyle if needed
if (typeof window !== 'undefined' && !window.getComputedStyle) {
  window.getComputedStyle = () => {
    return {
      getPropertyValue: () => '',
    } as any;
  };
}