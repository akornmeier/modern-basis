# Data Model: Storybook Configuration and Story Structure

**Feature**: 004-relocate-storybook-stories
**Date**: 2025-09-29

## Overview
This document defines the structure and interfaces for Storybook configurations, story files, and theme addon integration across the three packages (components, Angular, Vue).

---

## 1. Story File Structure

### Story Metadata Schema

```typescript
/**
 * Common story metadata structure across all packages
 */
interface StoryMetadata {
  /** Story title in Storybook hierarchy (e.g., "Components/Button") */
  title: string;

  /** Component name or reference */
  component: string | ComponentType;

  /** Auto-generate documentation */
  tags?: Array<'autodocs'>;

  /** Default args for all stories in this file */
  args?: Record<string, unknown>;

  /** Arg types for controls and documentation */
  argTypes?: Record<string, ArgTypeConfig>;

  /** Decorators for visual presentation */
  decorators?: Array<Decorator>;

  /** Parameters for addons */
  parameters?: StoryParameters;
}

interface ArgTypeConfig {
  control?: string | ControlConfig;
  description?: string;
  table?: {
    category?: string;
    defaultValue?: { summary: string };
    type?: { summary: string };
  };
}

interface ControlConfig {
  type: 'text' | 'boolean' | 'number' | 'select' | 'radio' | 'color';
  options?: string[];
}

interface StoryParameters {
  layout?: 'centered' | 'fullscreen' | 'padded';
  backgrounds?: {
    default?: string;
    values?: Array<{ name: string; value: string }>;
  };
  docs?: {
    description?: {
      story?: string;
    };
  };
  a11y?: {
    config?: Record<string, unknown>;
    options?: Record<string, unknown>;
  };
}
```

### Story Variant Schema

```typescript
/**
 * Individual story within a story file
 */
interface StoryVariant {
  /** Overridden args for this specific story */
  args?: Record<string, unknown>;

  /** Custom render function (if needed) */
  render?: (args: Record<string, unknown>) => unknown;

  /** Story-specific parameters */
  parameters?: StoryParameters;

  /** Play function for interaction testing */
  play?: (context: PlayFunctionContext) => Promise<void>;
}
```

### Package-Specific Story Types

**Components Package (Web Components)**:
```typescript
import type { Meta, StoryObj } from '@storybook/web-components';
import { html, TemplateResult } from 'lit';

// Meta type for Lit components
type LitComponentMeta = Meta<{
  // Component props as args
  [key: string]: unknown;
}>;

// Story type for Lit components
type LitComponentStory = StoryObj<{
  [key: string]: unknown;
}>;

// Render function returns Lit TemplateResult
interface LitStoryVariant extends StoryVariant {
  render?: (args: Record<string, unknown>) => TemplateResult;
}
```

**Angular Package**:
```typescript
import type { Meta, StoryObj } from '@storybook/angular';
import type { ComponentType } from '@angular/core';

// Meta type for Angular components
type AngularComponentMeta<T> = Meta<T>;

// Story type for Angular components
type AngularComponentStory<T> = StoryObj<T>;

// Angular module metadata for stories
interface AngularModuleMetadata {
  imports?: Array<ComponentType<unknown>>;
  providers?: Array<unknown>;
  declarations?: Array<ComponentType<unknown>>;
}
```

**Vue Package**:
```typescript
import type { Meta, StoryObj } from '@storybook/vue3';

// Meta type for Vue components
type VueComponentMeta<T> = Meta<T>;

// Story type for Vue components
type VueComponentStory<T> = StoryObj<T>;

// Vue component options for stories
interface VueComponentOptions {
  template?: string;
  setup?: () => Record<string, unknown>;
  components?: Record<string, unknown>;
}
```

---

## 2. Storybook Configuration Structure

### Main Configuration (main.ts)

```typescript
/**
 * Storybook main configuration interface
 * Present in each package's .storybook/main.ts
 */
interface StorybookMainConfig {
  /** Stories glob patterns relative to package root */
  stories: string[];

  /** Storybook addons */
  addons: Array<string | AddonConfig>;

  /** Framework configuration */
  framework: FrameworkConfig;

  /** Build configuration */
  core?: CoreConfig;

  /** Documentation configuration */
  docs?: DocsConfig;

  /** Static directories */
  staticDirs?: string[];
}

interface AddonConfig {
  name: string;
  options?: Record<string, unknown>;
}

interface CoreConfig {
  builder?: string | BuilderConfig;
  disableTelemetry?: boolean;
}

interface BuilderConfig {
  name: string;
  options?: Record<string, unknown>;
}

interface DocsConfig {
  autodocs?: boolean | 'tag';
}
```

### Framework-Specific Main Configs

**Components Package**:
```typescript
interface WebComponentsFrameworkConfig {
  name: '@storybook/web-components-vite';
  options: {
    builder?: {
      viteConfigPath?: string;
    };
  };
}
```

**Angular Package**:
```typescript
interface AngularFrameworkConfig {
  name: '@storybook/angular';
  options: {
    enableIvy?: boolean;
    enableProdMode?: boolean;
  };
}
```

**Vue Package**:
```typescript
interface VueFrameworkConfig {
  name: '@storybook/vue3-vite';
  options: {
    builder?: {
      viteConfigPath?: string;
    };
  };
}
```

### Preview Configuration (preview.ts)

```typescript
/**
 * Storybook preview configuration interface
 * Present in each package's .storybook/preview.ts
 */
interface StorybookPreviewConfig {
  /** Global parameters */
  parameters: PreviewParameters;

  /** Global decorators */
  decorators?: Array<Decorator>;

  /** Global arg types */
  argTypes?: Record<string, ArgTypeConfig>;
}

interface PreviewParameters {
  /** Addon-specific parameters */
  actions?: { argTypesRegex?: string };
  controls?: {
    matchers?: {
      color?: RegExp;
      date?: RegExp;
    };
    expanded?: boolean;
  };
  docs?: {
    toc?: boolean;
  };
  backgrounds?: {
    default?: string;
    values?: BackgroundValue[];
  };
  viewport?: {
    viewports?: Record<string, ViewportConfig>;
  };
}

interface BackgroundValue {
  name: string;
  value: string;
}

interface ViewportConfig {
  name: string;
  styles: {
    width: string;
    height: string;
  };
  type?: string;
}
```

---

## 3. Theme Configuration

### Theme Addon Configuration

```typescript
/**
 * Theme addon configuration for DaisyUI themes
 * Used in preview decorators
 */
interface ThemeAddonConfig {
  /** Theme name to data-theme value mapping */
  themes: Record<string, string>;

  /** Default theme on load */
  defaultTheme: string;

  /** HTML attribute name for theme */
  attributeName: 'data-theme';

  /** Optional: parent selector for theme attribute */
  parentSelector?: string;
}

/**
 * DaisyUI theme list from design tokens
 */
const DAISYUI_THEMES: readonly string[] = [
  'light',
  'dark',
  'cupcake',
  'bumblebee',
  'emerald',
  'corporate',
  'synthwave',
  'retro',
  'cyberpunk',
  'valentine',
  'halloween',
  'garden',
  'forest',
  'aqua',
  'lofi',
  'pastel',
  'fantasy',
  'wireframe',
  'black',
  'luxury',
  'dracula',
  'cmyk',
  'autumn',
  'business',
  'acid',
  'lemonade',
  'night',
  'coffee',
  'winter',
  'dim',
  'nord',
  'sunset'
] as const;

type DaisyUITheme = typeof DAISYUI_THEMES[number];

/**
 * Theme configuration factory
 */
function createThemeConfig(defaultTheme: DaisyUITheme = 'light'): ThemeAddonConfig {
  const themes: Record<string, string> = {};
  DAISYUI_THEMES.forEach(theme => {
    themes[theme] = theme;
  });

  return {
    themes,
    defaultTheme,
    attributeName: 'data-theme'
  };
}
```

---

## 4. Package Configuration Schema

### Package.json Scripts

```typescript
/**
 * Required npm scripts for Storybook integration
 */
interface StorybookScripts {
  /** Start Storybook dev server */
  'storybook': string;

  /** Build static Storybook (components package only) */
  'build-storybook'?: string;

  /** Test stories with test-runner (optional) */
  'test-storybook'?: string;
}
```

### Package-Specific Script Definitions

**Components Package**:
```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build --output-dir ../../storybook-static",
    "test-storybook": "test-storybook"
  }
}
```

**Angular Package**:
```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006"
  }
}
```

**Vue Package**:
```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006"
  }
}
```

---

## 5. Story Naming and Organization

### File Naming Convention

```typescript
/**
 * Story file naming pattern
 */
interface StoryFileName {
  /** Component name in kebab-case */
  component: string;

  /** Extension */
  extension: '.stories.ts';

  /** Full filename: {component}.stories.ts */
  fullName: `${string}.stories.ts`;
}

/**
 * Example story filenames:
 * - button.stories.ts
 * - theme-switcher.stories.ts
 * - input-field.stories.ts
 */
```

### Story Hierarchy

```typescript
/**
 * Story title structure for organization in Storybook UI
 */
interface StoryHierarchy {
  /** Top-level category */
  category: 'Components' | 'Angular' | 'Vue';

  /** Component name */
  component: string;

  /** Optional sub-category */
  subCategory?: string;

  /** Full title path: category/[subCategory/]component */
  fullTitle: string;
}

/**
 * Examples:
 * - "Components/Button"
 * - "Angular/Button"
 * - "Vue/Button"
 * - "Components/Forms/Input"
 */
```

---

## 6. Validation Rules

### Story File Validation

```typescript
interface StoryValidationRules {
  /** Story file must have .stories.ts extension */
  fileExtension: '.stories.ts';

  /** Must export default Meta object */
  hasDefaultExport: true;

  /** Must export at least one named story */
  hasNamedExports: true;

  /** Story names must be PascalCase */
  storyNamingPattern: /^[A-Z][a-zA-Z0-9]*$/;

  /** Must not have story name conflicts */
  uniqueStoryNames: true;
}
```

### Configuration Validation

```typescript
interface ConfigValidationRules {
  /** Must have .storybook directory */
  hasStorybookDir: true;

  /** Must have main.ts and preview.ts */
  requiredConfigFiles: ['main.ts', 'preview.ts'];

  /** stories glob must point to valid location */
  validStoriesGlob: true;

  /** Framework must match package type */
  frameworkMatchesPackage: true;

  /** Theme addon must be configured consistently */
  hasThemeAddon: true;
}
```

---

## 7. State Management

### Story State

```typescript
/**
 * State management within stories
 * (Note: Storybook manages this internally)
 */
interface StoryState {
  /** Current arg values */
  args: Record<string, unknown>;

  /** Current theme (via addon) */
  theme: DaisyUITheme;

  /** Current viewport (via addon) */
  viewport?: string;

  /** Interaction state (via play functions) */
  interactionState?: unknown;
}
```

### Theme State

```typescript
/**
 * Theme state managed by @storybook/addon-themes
 */
interface ThemeState {
  /** Currently active theme */
  current: DaisyUITheme;

  /** Available themes */
  available: readonly DaisyUITheme[];

  /** Theme persistence (localStorage via theme-change) */
  persistent: boolean;
}
```

---

## Summary

This data model defines:

1. **Story Structure**: TypeScript interfaces for story metadata and variants
2. **Configuration**: Storybook main.ts and preview.ts interfaces
3. **Theme Integration**: DaisyUI theme configuration with addon-themes
4. **Package Scripts**: Required npm scripts per package
5. **Naming Conventions**: File and hierarchy naming patterns
6. **Validation**: Rules for ensuring consistency
7. **State Management**: How story and theme state is handled

All structures are aligned with:
- Storybook 9.1.8 CSF3 format
- Framework-specific renderers
- DaisyUI theme system
- Modern Basis design system patterns