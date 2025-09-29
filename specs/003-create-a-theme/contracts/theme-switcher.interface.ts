/**
 * Theme Switcher Component API Contracts
 * Generated from spec.md and data-model.md
 */

export type ThemeId = 'modern-light' | 'modern-dark' | 'modern-high-contrast';

export type PreferenceSource = 'user-selection' | 'system-preference' | 'default';

export type InitializationStatus = 'loading' | 'ready' | 'error';

// Component Properties Interface
export interface ThemeSwitcherProps {
  /**
   * List of available theme IDs to display in switcher
   * @default ['modern-light', 'modern-dark', 'modern-high-contrast']
   */
  availableThemes?: ThemeId[];

  /**
   * Default theme when no preference is set
   * @default 'modern-light'
   */
  defaultTheme?: ThemeId;

  /**
   * Whether to persist theme selection in localStorage
   * @default true
   */
  enablePersistence?: boolean;

  /**
   * Whether to respect system color scheme preference
   * @default true
   */
  respectSystemPreference?: boolean;

  /**
   * Custom labels for themes (for internationalization)
   */
  themeLabels?: Partial<Record<ThemeId, string>>;

  /**
   * Custom icons for themes
   */
  themeIcons?: Partial<Record<ThemeId, string>>;

  /**
   * CSS classes to apply to the component
   */
  className?: string;

  /**
   * Whether the component is disabled
   * @default false
   */
  disabled?: boolean;
}

// Component Methods Interface
export interface ThemeSwitcherMethods {
  /**
   * Get currently active theme
   * @returns Current theme ID
   */
  getCurrentTheme(): ThemeId;

  /**
   * Set active theme programmatically
   * @param themeId - Theme to activate
   * @param source - Source of the theme change
   * @returns Promise resolving when theme is applied
   */
  setTheme(themeId: ThemeId, source?: PreferenceSource): Promise<void>;

  /**
   * Reset theme to system preference or default
   * @returns Promise resolving when reset is complete
   */
  resetToDefault(): Promise<void>;

  /**
   * Get available themes with metadata
   * @returns Array of theme configurations
   */
  getAvailableThemes(): ThemeConfiguration[];

  /**
   * Check if theme switching is supported
   * @returns boolean indicating support
   */
  isSupported(): boolean;

  /**
   * Force re-initialization of component
   * @returns Promise resolving when re-initialized
   */
  reinitialize(): Promise<void>;
}

// Component Events Interface
export interface ThemeSwitcherEvents {
  /**
   * Fired when theme changes
   */
  'theme-changed': CustomEvent<ThemeChangeEventDetail>;

  /**
   * Fired when component initialization completes
   */
  'theme-initialized': CustomEvent<ThemeInitializedEventDetail>;

  /**
   * Fired when theme change fails
   */
  'theme-error': CustomEvent<ThemeErrorEventDetail>;
}

// Event Detail Interfaces
export interface ThemeChangeEventDetail {
  previousTheme: ThemeId | null;
  newTheme: ThemeId;
  source: PreferenceSource;
  timestamp: Date;
}

export interface ThemeInitializedEventDetail {
  initialTheme: ThemeId;
  availableThemes: ThemeId[];
  source: PreferenceSource;
  timestamp: Date;
}

export interface ThemeErrorEventDetail {
  error: Error;
  context: string;
  timestamp: Date;
}

// Configuration Interface
export interface ThemeConfiguration {
  id: ThemeId;
  displayName: string;
  icon: string;
  description?: string;
  isDefault: boolean;
}

// Storage Interface
export interface ThemeStorage {
  /**
   * Get stored theme preference
   * @returns Stored theme ID or null
   */
  getStoredTheme(): ThemeId | null;

  /**
   * Store theme preference
   * @param themeId - Theme to store
   * @returns Promise resolving when stored
   */
  setStoredTheme(themeId: ThemeId): Promise<void>;

  /**
   * Remove stored theme preference
   * @returns Promise resolving when removed
   */
  removeStoredTheme(): Promise<void>;

  /**
   * Check if storage is available
   * @returns boolean indicating availability
   */
  isStorageAvailable(): boolean;
}

// System Preference Interface
export interface SystemPreferenceDetector {
  /**
   * Get current system color scheme preference
   * @returns 'light', 'dark', or null if not supported
   */
  getColorSchemePreference(): 'light' | 'dark' | null;

  /**
   * Get current system contrast preference
   * @returns 'normal', 'more', or null if not supported
   */
  getContrastPreference(): 'normal' | 'more' | null;

  /**
   * Listen for system preference changes
   * @param callback - Function to call when preferences change
   * @returns Cleanup function to remove listener
   */
  onPreferenceChange(callback: (preferences: SystemPreferences) => void): () => void;
}

export interface SystemPreferences {
  colorScheme: 'light' | 'dark' | null;
  contrast: 'normal' | 'more' | null;
  reducedMotion: boolean;
}

// Theme Application Interface
export interface ThemeApplicator {
  /**
   * Apply theme to DOM
   * @param themeId - Theme to apply
   * @returns Promise resolving when applied
   */
  applyTheme(themeId: ThemeId): Promise<void>;

  /**
   * Check if theme is currently applied
   * @param themeId - Theme to check
   * @returns boolean indicating if applied
   */
  isThemeApplied(themeId: ThemeId): boolean;

  /**
   * Get currently applied theme from DOM
   * @returns Current theme ID or null
   */
  getCurrentlyAppliedTheme(): ThemeId | null;

  /**
   * Validate theme configuration
   * @param themeId - Theme to validate
   * @returns boolean indicating if valid
   */
  validateTheme(themeId: ThemeId): boolean;
}

// Main Component Interface
export interface ThemeSwitcherComponent extends ThemeSwitcherProps, ThemeSwitcherMethods {
  /**
   * Component initialization status
   */
  readonly status: InitializationStatus;

  /**
   * Current error if any
   */
  readonly error: Error | null;

  /**
   * Lifecycle: Called when component is connected
   */
  connectedCallback(): void;

  /**
   * Lifecycle: Called when component is disconnected
   */
  disconnectedCallback(): void;

  /**
   * Lifecycle: Called when attributes change
   */
  attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
}