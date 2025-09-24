import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    // Test environment
    environment: 'happy-dom', // Lightweight DOM environment for web components
    
    // Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        'tests/',
        '**/*.d.ts',
        '**/*.config.{js,ts}',
        'coverage/',
        'storybook-static/'
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80
        }
      }
    },
    
    // Test file patterns
    include: [
      'src/**/*.{test,spec}.{js,ts}',
      'tests/**/*.{test,spec}.{js,ts}'
    ],
    exclude: [
      'node_modules/',
      'dist/',
      'storybook-static/',
      '**/*.d.ts'
    ],
    
    // Global test setup
    globals: true,
    setupFiles: ['./tools/testing/test-setup.ts'],
    
    // Timeouts
    testTimeout: 10000,
    hookTimeout: 10000,
    
    // Reporter configuration
    reporter: ['verbose', 'json', 'html'],
    outputFile: {
      json: './coverage/test-results.json',
      html: './coverage/test-results.html'
    },
    
    // Watch mode options
    watch: false,
    
    // Parallel testing
    pool: 'threads',
    poolOptions: {
      threads: {
        singleThread: false,
        minThreads: 1,
        maxThreads: 4
      }
    }
  },
  
  resolve: {
    alias: {
      '@modern-basis/tokens': resolve(__dirname, '../../packages/tokens/src'),
      '@modern-basis/components': resolve(__dirname, '../../packages/components/src'),
      '@modern-basis/angular': resolve(__dirname, '../../packages/angular/src'),
      '@modern-basis/vue': resolve(__dirname, '../../packages/vue/src'),
      '@': resolve(__dirname, '../../')
    }
  },
  
  // Vite configuration for test builds
  define: {
    // Environment variables for tests
    __TEST__: true
  },
  
  // External dependencies that shouldn't be bundled in tests
  external: ['lit', 'vue', '@angular/core']
});