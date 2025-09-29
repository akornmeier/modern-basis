/**
 * Modern Basis Components
 * Lit web components following constitutional requirements
 */

// Export button component
export { ModernButton } from './button/button.js';

// Export types
export type * from './button/types.js';

// Export schemas (single source of truth)
export * from './schemas/index.js';

// Auto-register all components
import './button/button.js';