import { defineConfig } from 'vitest/config';
import angular from '@analogjs/vitest-angular';

export default defineConfig(({ mode }) => ({
  plugins: [angular()],
  test: {
    globals: true,
    setupFiles: ['src/test-setup.ts'],
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules',
        'dist',
        'src/test-setup.ts',
        '*.config.ts',
        '*.config.js',
        'src/**/*.module.ts',
        'src/public-api.ts',
        'src/index.ts'
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 90,
          lines: 80,
          statements: 80
        }
      }
    }
  },
  define: {
    'import.meta.vitest': mode !== 'production',
  },
}))