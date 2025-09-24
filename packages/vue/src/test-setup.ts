/**
 * Test setup for Vue components
 */

// Mock for getComputedStyle if needed
if (typeof window !== 'undefined' && !window.getComputedStyle) {
  window.getComputedStyle = () => {
    return {
      getPropertyValue: () => '',
    } as any;
  };
}

// Set up global test configuration
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};