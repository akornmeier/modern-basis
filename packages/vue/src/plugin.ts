import type { App } from 'vue';

/**
 * Modern Basis Vue Plugin
 * Registers all components globally
 */
export interface ModernBasisOptions {
  prefix?: string;
}

export function install(app: App, options: ModernBasisOptions = {}) {
  const prefix = options.prefix || 'Modern';
  
  // Register the web component if not already registered
  if (typeof customElements !== 'undefined' && !customElements.get('modern-button')) {
    // Import and register the web component
    import('@modern-basis/components').then(() => {
      console.log('Modern Basis web components loaded');
    });
  }
  
  // Note: Component registration will be handled by the consuming application
  // that imports the individual Vue components
}

// Named export for plugin
export const ModernBasisPlugin = {
  install
};

// Default export for plugin
export default ModernBasisPlugin;