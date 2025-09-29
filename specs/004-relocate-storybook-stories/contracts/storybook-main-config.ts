/**
 * Contract: Storybook Main Configuration
 *
 * This contract defines the expected structure for main.ts configuration
 * files in each package's .storybook directory.
 *
 * Package locations:
 * - packages/components/.storybook/main.ts
 * - packages/angular/.storybook/main.ts
 * - packages/vue/.storybook/main.ts
 */

import type { StorybookConfig } from '@storybook/core-common';

/**
 * Base configuration shared across all packages
 */
export interface BaseMainConfig {
  /** Story file locations relative to package root */
  stories: string[];

  /** Storybook addons to enable */
  addons: Array<string | AddonOptions>;

  /** Documentation generation settings */
  docs: {
    autodocs: 'tag';
  };

  /** Static asset directories */
  staticDirs?: string[];

  /** Core configuration */
  core?: {
    disableTelemetry: boolean;
  };
}

export interface AddonOptions {
  name: string;
  options?: Record<string, unknown>;
}

/**
 * Components package main configuration
 * Uses web-components-vite framework
 */
export interface ComponentsMainConfig extends BaseMainConfig {
  framework: {
    name: '@storybook/web-components-vite';
    options: {
      builder?: {
        viteConfigPath?: string;
      };
    };
  };
}

/**
 * Angular package main configuration
 * Uses Angular framework
 */
export interface AngularMainConfig extends BaseMainConfig {
  framework: {
    name: '@storybook/angular';
    options: {
      enableIvy: boolean;
      enableProdMode: boolean;
    };
  };
}

/**
 * Vue package main configuration
 * Uses vue3-vite framework
 */
export interface VueMainConfig extends BaseMainConfig {
  framework: {
    name: '@storybook/vue3-vite';
    options: {
      builder?: {
        viteConfigPath?: string;
      };
    };
  };
}

/**
 * Required addons for all packages
 */
export const REQUIRED_ADDONS = [
  '@storybook/addon-themes',
  '@storybook/addon-a11y',
  '@storybook/addon-docs',
  '@storybook/addon-links'
] as const;

/**
 * Story glob pattern for each package
 */
export const STORY_PATTERNS = {
  components: ['../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  angular: ['../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  vue: ['../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)']
} as const;

/**
 * Validation: Ensure main config meets requirements
 */
export function validateMainConfig(
  config: BaseMainConfig,
  packageType: 'components' | 'angular' | 'vue'
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check required addons
  const addonNames = config.addons.map(a =>
    typeof a === 'string' ? a : a.name
  );

  for (const required of REQUIRED_ADDONS) {
    if (!addonNames.includes(required)) {
      errors.push(`Missing required addon: ${required}`);
    }
  }

  // Check story patterns
  if (!config.stories || config.stories.length === 0) {
    errors.push('No story patterns defined');
  }

  // Check docs config
  if (!config.docs || config.docs.autodocs !== 'tag') {
    errors.push('autodocs must be set to "tag"');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}