/**
 * Contract: Package.json Storybook Scripts
 *
 * This contract defines the required npm scripts for Storybook integration
 * in each package's package.json file.
 *
 * Package locations:
 * - packages/components/package.json
 * - packages/angular/package.json
 * - packages/vue/package.json
 */

/**
 * Base scripts required for all packages
 */
export interface BaseStorybookScripts {
  /** Start Storybook dev server on port 6006 */
  storybook: 'storybook dev -p 6006';

  /** Optional: Run Storybook test runner */
  'test-storybook'?: 'test-storybook';
}

/**
 * Components package scripts (includes static build)
 */
export interface ComponentsPackageScripts extends BaseStorybookScripts {
  /** Build static Storybook for deployment */
  'build-storybook': 'storybook build --output-dir ../../storybook-static';

  /** Alias for build-storybook */
  'build:docs'?: 'npm run build-storybook';
}

/**
 * Angular package scripts (dev only, no static build)
 */
export interface AngularPackageScripts extends BaseStorybookScripts {
  // No additional scripts
}

/**
 * Vue package scripts (dev only, no static build)
 */
export interface VuePackageScripts extends BaseStorybookScripts {
  // No additional scripts
}

/**
 * Script templates by package type
 */
export const SCRIPT_TEMPLATES = {
  components: {
    storybook: 'storybook dev -p 6006',
    'build-storybook': 'storybook build --output-dir ../../storybook-static',
    'test-storybook': 'test-storybook'
  },
  angular: {
    storybook: 'storybook dev -p 6006',
    'test-storybook': 'test-storybook'
  },
  vue: {
    storybook: 'storybook dev -p 6006',
    'test-storybook': 'test-storybook'
  }
} as const;

/**
 * Validation: Ensure package.json has required scripts
 */
export function validatePackageScripts(
  scripts: Record<string, string> | undefined,
  packageType: 'components' | 'angular' | 'vue'
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!scripts) {
    errors.push('No scripts section in package.json');
    return { valid: false, errors };
  }

  // Check required storybook script
  if (!scripts.storybook) {
    errors.push('Missing required script: storybook');
  } else if (scripts.storybook !== SCRIPT_TEMPLATES[packageType].storybook) {
    errors.push(
      `storybook script doesn't match template: expected "${SCRIPT_TEMPLATES[packageType].storybook}", got "${scripts.storybook}"`
    );
  }

  // Check build-storybook for components package only
  if (packageType === 'components') {
    if (!scripts['build-storybook']) {
      errors.push('Missing required script for components package: build-storybook');
    } else if (
      scripts['build-storybook'] !==
      SCRIPT_TEMPLATES.components['build-storybook']
    ) {
      errors.push(
        `build-storybook script doesn't match template: expected "${SCRIPT_TEMPLATES.components['build-storybook']}", got "${scripts['build-storybook']}"`
      );
    }
  }

  // Warn if build-storybook exists in non-components packages
  if (packageType !== 'components' && scripts['build-storybook']) {
    errors.push(
      `WARNING: build-storybook should only exist in components package, not ${packageType}`
    );
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Get required scripts for a package type
 */
export function getRequiredScripts(
  packageType: 'components' | 'angular' | 'vue'
): Record<string, string> {
  return { ...SCRIPT_TEMPLATES[packageType] };
}