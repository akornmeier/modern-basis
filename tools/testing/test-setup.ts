// Global test setup for Vitest
import { beforeEach, afterEach } from 'vitest';

// Polyfills for web components in test environment
if (!customElements.get('test-element')) {
  // Basic custom element support for testing
  window.customElements.define('test-element', class extends HTMLElement {});
}

// Mock IntersectionObserver for components that might use it
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }
  
  callback: IntersectionObserverCallback;
  
  observe() {
    return null;
  }
  
  disconnect() {
    return null;
  }
  
  unobserve() {
    return null;
  }
};

// Mock ResizeObserver for responsive components
global.ResizeObserver = class ResizeObserver {
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }
  
  callback: ResizeObserverCallback;
  
  observe() {
    return null;
  }
  
  disconnect() {
    return null;
  }
  
  unobserve() {
    return null;
  }
};

// Global test utilities
beforeEach(() => {
  // Clear document body before each test
  document.body.innerHTML = '';
  
  // Reset any global state
  window.localStorage.clear();
  window.sessionStorage.clear();
});

afterEach(() => {
  // Cleanup after each test
  document.body.innerHTML = '';
  
  // Clean up any timers or async operations
  vi.clearAllTimers();
  vi.clearAllMocks();
});

// Custom matchers for web components testing
expect.extend({
  toHaveAttribute(received: Element, attribute: string, value?: string) {
    const pass = value !== undefined 
      ? received.getAttribute(attribute) === value
      : received.hasAttribute(attribute);
    
    return {
      pass,
      message: () => 
        pass 
          ? `Expected element not to have attribute ${attribute}${value ? ` with value ${value}` : ''}`
          : `Expected element to have attribute ${attribute}${value ? ` with value ${value}` : ''}`
    };
  },
  
  toHaveShadowRoot(received: Element) {
    const pass = received.shadowRoot !== null;
    
    return {
      pass,
      message: () => 
        pass 
          ? 'Expected element not to have shadow root'
          : 'Expected element to have shadow root'
    };
  }
});