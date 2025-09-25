/**
 * pnpm configuration file for Modern Basis monorepo
 *
 * Provides advanced workspace configuration including:
 * - Dependency resolution hooks
 * - Package.json transformation
 * - Peer dependency handling
 * - Development optimizations
 */

const { readFileSync } = require("fs");
const { resolve } = require("path");

module.exports = {
  hooks: {
    readPackage,
    afterAllResolved,
  },
  // Package-specific overrides
  overrides: {
    // Ensure consistent TypeScript version across all packages
    typescript: "~5.8.0",
    // Use latest Lit version consistently
    lit: "^3.0.0",
    // Consistent test runner versions
    vitest: "latest",
    rollup: "latest",
  },
  // Peer dependency settings
  peerDependencyRules: {
    ignoreMissing: [
      // Angular specific peer deps that are optional in our setup
      "@angular/core",
      "@angular/common",
      "@angular/forms",
      // Vue specific peer deps
      "vue",
      "@vue/runtime-core",
      // React (if any packages need it)
      "react",
      "react-dom",
    ],
    allowedVersions: {
      // Allow any stable version of these dependencies
      lit: "3",
      typescript: "5",
      node: ">=20",
    },
  },
};

/**
 * Hook to modify package.json before dependency resolution
 */
function readPackage(pkg, context) {
  // Apply consistent configurations across all workspace packages
  if (pkg.name && pkg.name.startsWith("@modern-basis/")) {
    // Ensure all our packages have consistent basic configuration
    pkg.type = pkg.type || "module";
    pkg.engines = pkg.engines || {
      node: ">=20.0.0",
      pnpm: ">=9.0.0",
    };

    // Ensure consistent development dependencies for our packages
    if (pkg.devDependencies) {
      // Upgrade TypeScript to consistent version
      if (pkg.devDependencies.typescript) {
        pkg.devDependencies.typescript = "^5.5.0";
      }

      // Ensure consistent test runner
      if (pkg.devDependencies.vitest) {
        pkg.devDependencies.vitest = "latest";
      }

      // Use consistent build tools
      if (pkg.devDependencies.rollup) {
        pkg.devDependencies.rollup = "latest";
      }

      if (pkg.devDependencies.vite) {
        pkg.devDependencies.vite = "latest";
      }
    }

    // Handle workspace dependencies
    if (pkg.dependencies) {
      Object.keys(pkg.dependencies).forEach((dep) => {
        if (dep.startsWith("@modern-basis/")) {
          // Ensure workspace packages use workspace protocol
          pkg.dependencies[dep] = "workspace:*";
        }
      });
    }

    // Component-specific optimizations
    if (pkg.name === "@modern-basis/components") {
      // Ensure Lit is properly configured
      if (!pkg.dependencies?.lit) {
        pkg.dependencies = pkg.dependencies || {};
        pkg.dependencies.lit = "^3.0.0";
      }

      // Ensure tokens dependency
      if (!pkg.dependencies["@modern-basis/tokens"]) {
        pkg.dependencies["@modern-basis/tokens"] = "workspace:*";
      }
    }

    // Framework wrapper optimizations
    if (pkg.name === "@modern-basis/angular") {
      // Ensure Angular peer dependencies are properly configured
      pkg.peerDependencies = pkg.peerDependencies || {};
      pkg.peerDependencies["@angular/core"] = ">=18.0.0";
      pkg.peerDependencies["@angular/common"] = ">=18.0.0";

      // Add components dependency
      pkg.dependencies = pkg.dependencies || {};
      pkg.dependencies["@modern-basis/components"] = "workspace:*";
    }

    if (pkg.name === "@modern-basis/vue") {
      // Ensure Vue peer dependencies
      pkg.peerDependencies = pkg.peerDependencies || {};
      pkg.peerDependencies["vue"] = ">=3.0.0";

      // Add components dependency
      pkg.dependencies = pkg.dependencies || {};
      pkg.dependencies["@modern-basis/components"] = "workspace:*";
    }

    // Storybook optimizations
    if (pkg.name === "@modern-basis/storybook") {
      // Ensure all component packages are dependencies
      pkg.dependencies = pkg.dependencies || {};
      pkg.dependencies["@modern-basis/components"] = "workspace:*";
      pkg.dependencies["@modern-basis/angular"] = "workspace:*";
      pkg.dependencies["@modern-basis/vue"] = "workspace:*";
      pkg.dependencies["@modern-basis/tokens"] = "workspace:*";
    }

    // Tokens package optimizations
    if (pkg.name === "@modern-basis/tokens") {
      // Ensure proper build configuration
      if (!pkg.scripts?.["build:css"]) {
        pkg.scripts = pkg.scripts || {};
        pkg.scripts["build:css"] = "node scripts/build-css.js";
      }
    }
  }

  // Demo app configurations
  if (pkg.name && pkg.name.includes("playground-")) {
    // Ensure demo apps have all necessary dependencies
    pkg.dependencies = pkg.dependencies || {};

    // Add all design system packages to demos
    if (!pkg.dependencies["@modern-basis/tokens"]) {
      pkg.dependencies["@modern-basis/tokens"] = "workspace:*";
    }

    if (!pkg.dependencies["@modern-basis/components"]) {
      pkg.dependencies["@modern-basis/components"] = "workspace:*";
    }

    // Framework-specific demo dependencies
    if (pkg.name.includes("angular")) {
      pkg.dependencies["@modern-basis/angular"] = "workspace:*";
    }

    if (pkg.name.includes("vue")) {
      pkg.dependencies["@modern-basis/vue"] = "workspace:*";
    }
  }

  // Development tools optimizations
  if (context.dir && context.dir.includes("/tools/")) {
    // Ensure tools have necessary dev dependencies
    pkg.devDependencies = pkg.devDependencies || {};

    if (!pkg.devDependencies.typescript) {
      pkg.devDependencies.typescript = "^5.5.0";
    }
  }

  return pkg;
}

/**
 * Hook called after all packages have been resolved
 */
function afterAllResolved(lockfile, context) {
  // Log workspace information
  if (process.env.PNPM_DEBUG) {
    const workspacePackages = Object.keys(lockfile.packages || {}).filter(
      (pkg) => pkg.startsWith("file:")
    ).length;

    console.log(`🏗️ Resolved ${workspacePackages} workspace packages`);

    // Check for potential dependency conflicts
    const allPackages = Object.keys(lockfile.packages || {});
    const typescriptVersions = allPackages
      .filter((pkg) => pkg.includes("typescript@"))
      .map((pkg) => pkg.split("@")[1]);

    if (new Set(typescriptVersions).size > 1) {
      console.warn(
        "⚠️ Multiple TypeScript versions detected:",
        typescriptVersions
      );
    }

    const litVersions = allPackages
      .filter((pkg) => pkg.includes("lit@"))
      .map((pkg) => pkg.split("@")[1]);

    if (new Set(litVersions).size > 1) {
      console.warn("⚠️ Multiple Lit versions detected:", litVersions);
    }
  }

  return lockfile;
}

/**
 * Utility function to check if a package is a workspace package
 */
function isWorkspacePackage(packageName) {
  return (
    packageName.startsWith("@modern-basis/") ||
    packageName.includes("playground-")
  );
}

/**
 * Utility function to normalize dependency versions
 */
function normalizeDependencyVersion(version, packageName) {
  // Normalize common version patterns
  if (version === "latest" || version === "^latest") {
    return "latest";
  }

  if (version.startsWith("workspace:")) {
    return version;
  }

  // Ensure caret notation for npm packages
  if (/^\d+\.\d+\.\d+$/.test(version)) {
    return `^${version}`;
  }

  return version;
}
