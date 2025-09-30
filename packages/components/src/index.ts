/**
 * Modern Basis Components
 * Lit web components following constitutional requirements
 */

// import { version } from '../package.json';


// Export button component
export { ModernButton } from './button/button.js';

// Export theme switcher component (simplified)
export {
  ThemeSwitcherComponent,
  THEMES,
  STORAGE_KEY,
  getCurrentTheme,
  setTheme
} from './theme-switcher/index.js';

// Export types
export type * from './button/types.js';

// Export theme switcher types (simplified)
export type {
  ThemeId,
  ThemeChangeEvent
} from './theme-switcher/index.js';

// Export schemas (single source of truth)
export * from './schemas/index.js';

// Auto-register all components
import './button/button.js';
import './theme-switcher/theme-switcher.component.js';