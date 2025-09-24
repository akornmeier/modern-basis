// Main entry point for @modern-basis/vue

// Composables
export * from './composables/index.js';

// Plugin (without Vue SFC imports for now)
export { ModernBasisPlugin, install, type ModernBasisOptions } from './plugin.js';
export { default } from './plugin.js';

// Re-export types from components package
export type { ButtonVariant, ButtonSize } from '@modern-basis/components';