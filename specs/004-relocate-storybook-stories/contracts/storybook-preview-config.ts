/**
 * Contract: Storybook Preview Configuration
 *
 * This contract defines the expected structure for preview.ts configuration
 * files in each package's .storybook directory.
 *
 * Package locations:
 * - packages/components/.storybook/preview.ts
 * - packages/angular/.storybook/preview.ts
 * - packages/vue/.storybook/preview.ts
 */

import type { Preview } from '@storybook/web-components';
import type { DecoratorFunction } from '@storybook/types';

/**
 * DaisyUI theme names
 */
export const DAISYUI_THEMES = [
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

export type DaisyUITheme = typeof DAISYUI_THEMES[number];

/**
 * Theme addon configuration
 */
export interface ThemeAddonConfig {
  themes: Record<DaisyUITheme, DaisyUITheme>;
  defaultTheme: DaisyUITheme;
  attributeName: 'data-theme';
}

/**
 * Preview parameters configuration
 */
export interface PreviewParameters {
  /** Action addon configuration */
  actions: {
    argTypesRegex: string;
  };

  /** Controls addon configuration */
  controls: {
    matchers: {
      color: RegExp;
      date: RegExp;
    };
    expanded: boolean;
  };

  /** Docs addon configuration */
  docs: {
    toc: boolean;
  };

  /** Layout configuration */
  layout?: 'centered' | 'fullscreen' | 'padded';
}

/**
 * Complete preview configuration
 */
export interface PreviewConfig {
  parameters: PreviewParameters;
  decorators: DecoratorFunction[];
}

/**
 * Create theme addon configuration
 */
export function createThemeConfig(
  defaultTheme: DaisyUITheme = 'light'
): ThemeAddonConfig {
  const themes = {} as Record<DaisyUITheme, DaisyUITheme>;

  for (const theme of DAISYUI_THEMES) {
    themes[theme] = theme;
  }

  return {
    themes,
    defaultTheme,
    attributeName: 'data-theme'
  };
}

/**
 * Default preview parameters (consistent across all packages)
 */
export const DEFAULT_PARAMETERS: PreviewParameters = {
  actions: {
    argTypesRegex: '^on[A-Z].*'
  },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/i
    },
    expanded: true
  },
  docs: {
    toc: true
  }
};

/**
 * Validation: Ensure preview config meets requirements
 */
export function validatePreviewConfig(
  config: Partial<PreviewConfig>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check parameters exist
  if (!config.parameters) {
    errors.push('Missing parameters configuration');
    return { valid: false, errors };
  }

  // Check required parameter sections
  if (!config.parameters.actions) {
    errors.push('Missing actions configuration');
  }

  if (!config.parameters.controls) {
    errors.push('Missing controls configuration');
  }

  if (!config.parameters.docs) {
    errors.push('Missing docs configuration');
  }

  // Check decorators exist
  if (!config.decorators || config.decorators.length === 0) {
    errors.push('Missing decorators (theme addon required)');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}