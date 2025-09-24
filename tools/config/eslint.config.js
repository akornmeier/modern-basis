import js from '@eslint/js';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import lit from 'eslint-plugin-lit';
import wc from 'eslint-plugin-wc';

export default [
  // Base configuration for all files
  js.configs.recommended,
  
  // TypeScript configuration
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: './tsconfig.json'
      }
    },
    plugins: {
      '@typescript-eslint': typescript
    },
    rules: {
      ...typescript.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/prefer-const': 'error',
      '@typescript-eslint/no-non-null-assertion': 'warn'
    }
  },
  
  // Lit web components configuration
  {
    files: ['packages/components/**/*.ts'],
    plugins: {
      lit,
      wc
    },
    rules: {
      ...lit.configs.recommended.rules,
      ...wc.configs.recommended.rules,
      'lit/no-invalid-html': 'error',
      'lit/attribute-value-entities': 'error',
      'lit/binding-positions': 'error',
      'lit/no-property-change-update': 'error',
      'wc/guard-super-call': 'error',
      'wc/no-constructor-attributes': 'error'
    }
  },
  
  // Vue files configuration
  {
    files: ['packages/vue/**/*.vue', 'packages/vue/**/*.ts'],
    rules: {
      // Vue-specific rules will be handled by vue-tsc
    }
  },
  
  // Angular files configuration
  {
    files: ['packages/angular/**/*.ts'],
    rules: {
      // Angular-specific rules
      '@typescript-eslint/no-empty-function': 'off', // Angular components often have empty methods
      '@typescript-eslint/no-inferrable-types': 'error'
    }
  },
  
  // Test files configuration
  {
    files: ['**/*.test.ts', '**/*.spec.ts', '**/tests/**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off'
    }
  },
  
  // Ignore patterns
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'storybook-static/**',
      '**/*.d.ts'
    ]
  }
];