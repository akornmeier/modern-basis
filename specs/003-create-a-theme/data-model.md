# Data Model: Theme Switcher Component

**Feature**: Theme Switcher Component | **Created**: 2025-09-29 | **Input**: [spec.md](spec.md)

## Core Entities

### Theme Configuration
Represents available theme options with metadata and validation rules.

```typescript
interface ThemeConfiguration {
  id: ThemeId;                    // Unique theme identifier
  displayName: string;           // Human-readable name
  icon: string;                  // Visual indicator (emoji/icon)
  description?: string;          // Optional description
  isDefault: boolean;           // Whether this is default theme
  cssVariables: ThemeCSSVariables; // DaisyUI CSS custom properties
}

type ThemeId = 'modern-light' | 'modern-dark' | 'modern-high-contrast';

interface ThemeCSSVariables {
  // Color tokens
  'base-100': string;
  'base-200': string;
  'base-300': string;
  'base-content': string;
  'primary': string;
  'primary-content': string;
  'secondary': string;
  'secondary-content': string;
  'accent': string;
  'accent-content': string;
  'neutral': string;
  'neutral-content': string;
  'info': string;
  'info-content': string;
  'success': string;
  'success-content': string;
  'warning': string;
  'warning-content': string;
  'error': string;
  'error-content': string;

  // Layout tokens
  'radius-selector': string;
  'radius-field': string;
  'radius-box': string;
  'size-selector': string;
  'size-field': string;
  'border': string;
  'depth': string;
  'noise': string;
}
```

**Validation Rules**:
- `id` must be unique within available themes
- `displayName` must be non-empty string
- `icon` should be accessible (emoji or semantic icon)
- `cssVariables` must contain all required DaisyUI tokens
- At least one theme must have `isDefault: true`

**State Transitions**: Static configuration (no state changes)

### User Preference
Stores user's theme selection and persistence settings.

```typescript
interface UserPreference {
  selectedTheme: ThemeId | null;     // User's explicit choice
  persistenceEnabled: boolean;       // Whether to save preferences
  lastUpdated: Date;                // When preference was set
  source: PreferenceSource;         // How preference was determined
}

type PreferenceSource = 'user-selection' | 'system-preference' | 'default';

interface SystemPreference {
  colorScheme: 'light' | 'dark' | null;    // prefers-color-scheme
  contrast: 'normal' | 'more' | null;      // prefers-contrast
  reducedMotion: boolean;                   // prefers-reduced-motion
}
```

**Validation Rules**:
- `selectedTheme` must be null or valid ThemeId from available themes
- `lastUpdated` must be valid Date object
- `source` must match how preference was actually determined

**State Transitions**:
- `null` → `ThemeId` (user makes selection)
- `ThemeId` → `ThemeId` (user changes selection)
- `ThemeId` → `null` (user resets to system/default)

### Theme State
Current active theme and system integration status.

```typescript
interface ThemeState {
  activeTheme: ThemeId;                    // Currently applied theme
  isApplied: boolean;                      // Whether theme is DOM-applied
  systemPreference: SystemPreference;     // Current system settings
  availableThemes: ThemeId[];             // Themes available to user
  initializationStatus: InitializationStatus;
}

type InitializationStatus = 'loading' | 'ready' | 'error';

interface ThemeChangeEvent {
  previousTheme: ThemeId | null;
  newTheme: ThemeId;
  source: PreferenceSource;
  timestamp: Date;
}
```

**Validation Rules**:
- `activeTheme` must be valid ThemeId from availableThemes
- `availableThemes` must contain at least one theme
- `isApplied` should match actual DOM state

**State Transitions**:
- `loading` → `ready` (successful initialization)
- `loading` → `error` (initialization failed)
- `ready` → theme change (user interaction)
- Any state → `loading` (re-initialization)

## Relationships

### Configuration → State
- `ThemeConfiguration` collection defines available options for `ThemeState.availableThemes`
- Default theme from configuration becomes initial `ThemeState.activeTheme`

### Preference → State
- `UserPreference.selectedTheme` determines `ThemeState.activeTheme`
- `UserPreference.source` influences theme resolution logic

### System → Preference
- `SystemPreference` influences preference when `selectedTheme` is null
- System changes can trigger preference updates

## Data Flow

```
System Detection → Initial Theme Resolution → Theme Application → State Update → Persistence
       ↓                      ↓                      ↓               ↓             ↓
SystemPreference → activeTheme calculation → DOM update → ThemeState → localStorage
```

**Theme Resolution Priority**:
1. `UserPreference.selectedTheme` (if not null)
2. `SystemPreference.colorScheme` mapped to theme
3. Default theme from configuration

**Persistence Flow**:
- Theme selection → UserPreference update → localStorage write
- Page load → localStorage read → UserPreference restoration

## Integration Points

### DaisyUI Integration
- `ThemeConfiguration.cssVariables` maps to DaisyUI CSS custom properties
- `ThemeState.activeTheme` determines `data-theme` attribute value
- Theme application updates all CSS variables at once

### Modern Basis Tokens
- Theme configurations sourced from `@modern-basis/tokens`
- CSS variables align with existing design system
- Component integration through shared token system

### Browser APIs
- `localStorage` for `UserPreference` persistence
- `matchMedia('prefers-color-scheme')` for system detection
- `document.documentElement.setAttribute` for theme application
- Custom events for theme change notifications

## Error States

### Invalid Theme
- **Trigger**: Unknown theme ID requested
- **Handling**: Fall back to default theme, log warning
- **Recovery**: Reset to valid theme from available options

### Storage Unavailable
- **Trigger**: localStorage disabled/full
- **Handling**: Use session storage or memory-only
- **Recovery**: Graceful degradation without persistence

### Initialization Failure
- **Trigger**: Configuration loading error
- **Handling**: Use minimal default configuration
- **Recovery**: Retry initialization or proceed with defaults