/**
 * Theme Service API Contracts
 * Core service interfaces for theme management
 */

import type {
  ThemeId,
  PreferenceSource,
  ThemeConfiguration,
  SystemPreferences
} from './theme-switcher.interface.js';

// Core Theme Service Interface
export interface ThemeService {
  /**
   * Initialize theme service
   * @returns Promise resolving when initialized
   */
  initialize(): Promise<void>;

  /**
   * Get current active theme
   * @returns Current theme ID
   */
  getCurrentTheme(): ThemeId;

  /**
   * Set active theme
   * @param themeId - Theme to activate
   * @param persist - Whether to persist the selection
   * @returns Promise resolving when theme is set
   */
  setTheme(themeId: ThemeId, persist?: boolean): Promise<void>;

  /**
   * Get all available themes
   * @returns Array of theme configurations
   */
  getAvailableThemes(): ThemeConfiguration[];

  /**
   * Subscribe to theme changes
   * @param callback - Function to call when theme changes
   * @returns Unsubscribe function
   */
  onThemeChange(callback: (themeId: ThemeId) => void): () => void;

  /**
   * Get system preferences
   * @returns Current system preferences
   */
  getSystemPreferences(): SystemPreferences;

  /**
   * Resolve theme based on preferences and fallbacks
   * @param userPreference - User's explicit preference
   * @returns Resolved theme ID
   */
  resolveTheme(userPreference?: ThemeId | null): ThemeId;

  /**
   * Destroy service and cleanup resources
   * @returns Promise resolving when destroyed
   */
  destroy(): Promise<void>;
}

// Theme Configuration Service
export interface ThemeConfigService {
  /**
   * Load theme configurations
   * @returns Promise resolving with theme configurations
   */
  loadConfigurations(): Promise<ThemeConfiguration[]>;

  /**
   * Get configuration for specific theme
   * @param themeId - Theme to get configuration for
   * @returns Theme configuration or undefined
   */
  getConfiguration(themeId: ThemeId): ThemeConfiguration | undefined;

  /**
   * Validate theme configuration
   * @param config - Configuration to validate
   * @returns Validation result
   */
  validateConfiguration(config: ThemeConfiguration): ValidationResult;

  /**
   * Get default theme
   * @returns Default theme configuration
   */
  getDefaultTheme(): ThemeConfiguration;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

// Theme Persistence Service
export interface ThemePersistenceService {
  /**
   * Load persisted theme preference
   * @returns Promise resolving with theme ID or null
   */
  loadThemePreference(): Promise<ThemeId | null>;

  /**
   * Save theme preference
   * @param themeId - Theme ID to save
   * @returns Promise resolving when saved
   */
  saveThemePreference(themeId: ThemeId): Promise<void>;

  /**
   * Clear persisted theme preference
   * @returns Promise resolving when cleared
   */
  clearThemePreference(): Promise<void>;

  /**
   * Check if persistence is available
   * @returns boolean indicating availability
   */
  isPersistenceAvailable(): boolean;

  /**
   * Get persistence mechanism being used
   * @returns Persistence mechanism name
   */
  getPersistenceMechanism(): 'localStorage' | 'sessionStorage' | 'memory' | 'none';
}

// System Integration Service
export interface SystemIntegrationService {
  /**
   * Initialize system integration
   * @returns Promise resolving when initialized
   */
  initialize(): Promise<void>;

  /**
   * Get current system preferences
   * @returns System preferences
   */
  getSystemPreferences(): SystemPreferences;

  /**
   * Subscribe to system preference changes
   * @param callback - Function to call when system preferences change
   * @returns Unsubscribe function
   */
  onSystemPreferenceChange(callback: (preferences: SystemPreferences) => void): () => void;

  /**
   * Map system preference to theme ID
   * @param preferences - System preferences
   * @param availableThemes - Available theme options
   * @returns Mapped theme ID or null
   */
  mapSystemPreferenceToTheme(
    preferences: SystemPreferences,
    availableThemes: ThemeId[]
  ): ThemeId | null;

  /**
   * Clean up system integration
   * @returns Promise resolving when cleaned up
   */
  cleanup(): Promise<void>;
}

// DOM Integration Service
export interface DOMIntegrationService {
  /**
   * Apply theme to DOM
   * @param themeId - Theme to apply
   * @returns Promise resolving when applied
   */
  applyTheme(themeId: ThemeId): Promise<void>;

  /**
   * Get currently applied theme from DOM
   * @returns Theme ID currently applied to DOM
   */
  getCurrentDOMTheme(): ThemeId | null;

  /**
   * Validate DOM state for theme
   * @param themeId - Theme to validate
   * @returns Validation result
   */
  validateDOMState(themeId: ThemeId): boolean;

  /**
   * Force DOM sync with theme
   * @param themeId - Theme to sync
   * @returns Promise resolving when synced
   */
  syncDOM(themeId: ThemeId): Promise<void>;
}

// Event Service Interface
export interface ThemeEventService {
  /**
   * Dispatch theme change event
   * @param detail - Event detail
   */
  dispatchThemeChange(detail: ThemeChangeEvent): void;

  /**
   * Dispatch theme initialization event
   * @param detail - Event detail
   */
  dispatchThemeInitialized(detail: ThemeInitializedEvent): void;

  /**
   * Dispatch theme error event
   * @param detail - Event detail
   */
  dispatchThemeError(detail: ThemeErrorEvent): void;

  /**
   * Subscribe to theme events
   * @param eventType - Type of event to listen for
   * @param callback - Callback function
   * @returns Unsubscribe function
   */
  subscribe<K extends keyof ThemeEvents>(
    eventType: K,
    callback: (event: ThemeEvents[K]) => void
  ): () => void;
}

export interface ThemeChangeEvent {
  previousTheme: ThemeId | null;
  newTheme: ThemeId;
  source: PreferenceSource;
  timestamp: Date;
}

export interface ThemeInitializedEvent {
  initialTheme: ThemeId;
  availableThemes: ThemeId[];
  source: PreferenceSource;
  timestamp: Date;
}

export interface ThemeErrorEvent {
  error: Error;
  context: string;
  timestamp: Date;
}

export interface ThemeEvents {
  'theme-changed': ThemeChangeEvent;
  'theme-initialized': ThemeInitializedEvent;
  'theme-error': ThemeErrorEvent;
}

// Service Factory Interface
export interface ThemeServiceFactory {
  /**
   * Create theme service instance
   * @param options - Service configuration options
   * @returns Theme service instance
   */
  createThemeService(options?: ThemeServiceOptions): ThemeService;

  /**
   * Create persistence service instance
   * @param options - Persistence options
   * @returns Persistence service instance
   */
  createPersistenceService(options?: PersistenceOptions): ThemePersistenceService;

  /**
   * Create system integration service instance
   * @param options - System integration options
   * @returns System integration service instance
   */
  createSystemIntegrationService(options?: SystemIntegrationOptions): SystemIntegrationService;

  /**
   * Create DOM integration service instance
   * @param options - DOM integration options
   * @returns DOM integration service instance
   */
  createDOMIntegrationService(options?: DOMIntegrationOptions): DOMIntegrationService;
}

export interface ThemeServiceOptions {
  availableThemes?: ThemeId[];
  defaultTheme?: ThemeId;
  enablePersistence?: boolean;
  respectSystemPreference?: boolean;
}

export interface PersistenceOptions {
  storageKey?: string;
  fallbackToSessionStorage?: boolean;
  fallbackToMemory?: boolean;
}

export interface SystemIntegrationOptions {
  watchColorScheme?: boolean;
  watchContrast?: boolean;
  watchReducedMotion?: boolean;
}

export interface DOMIntegrationOptions {
  targetElement?: Element;
  dataAttributeName?: string;
  validateCSSVariables?: boolean;
}