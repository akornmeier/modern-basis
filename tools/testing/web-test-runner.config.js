/**
 * Web Test Runner Configuration for Modern Basis Design System
 *
 * Provides comprehensive testing setup for:
 * - Cross-browser testing
 * - Component testing
 * - Performance testing
 * - Visual regression testing
 */

import { playwrightLauncher } from '@web/test-runner-playwright';
import { importMapsPlugin } from '@web/dev-server-import-maps';
import { fromRollup } from '@web/dev-server-rollup';
import rollupResolve from '@rollup/plugin-node-resolve';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '../..');

const resolve = fromRollup(rollupResolve);

/** @type {import('@web/test-runner').TestRunnerConfig} */
export default {
  // Test files
  files: [
    'packages/*/tests/**/*.test.js',
    'packages/*/tests/**/*.test.ts',
    'packages/*/src/**/*.test.js',
    'packages/*/src/**/*.test.ts',
    'apps/*/tests/**/*.test.js',
    'apps/*/tests/**/*.test.ts'
  ],

  // Exclude patterns
  exclude: [
    '**/node_modules/**/*',
    '**/dist/**/*',
    '**/*.d.ts'
  ],

  // Node resolve for dependencies
  plugins: [
    resolve({
      browser: true,
      preferBuiltins: false
    }),
    importMapsPlugin({
      inject: {
        importMap: {
          imports: {
            '@modern-basis/tokens': '/packages/tokens/dist/index.js',
            '@modern-basis/components': '/packages/components/dist/index.js',
            'lit': '/node_modules/lit/index.js',
            'lit/': '/node_modules/lit/'
          }
        }
      }
    })
  ],

  // Browser launchers
  browsers: [
    // Chrome (default)
    playwrightLauncher({
      product: 'chromium',
      launchOptions: {
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-extensions'
        ]
      }
    }),

    // Firefox
    playwrightLauncher({
      product: 'firefox',
      launchOptions: {
        headless: true
      }
    }),

    // Safari (WebKit)
    playwrightLauncher({
      product: 'webkit',
      launchOptions: {
        headless: true
      }
    })
  ],

  // Test framework
  testFramework: {
    config: {
      timeout: 10000,
      retries: process.env.CI ? 2 : 0
    }
  },

  // Coverage
  coverage: true,
  coverageConfig: {
    threshold: {
      statements: 80,
      branches: 75,
      functions: 80,
      lines: 80
    },
    reportDir: 'coverage',
    reports: ['html', 'lcov', 'json', 'text'],
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/*.test.js',
      '**/*.test.ts',
      '**/*.stories.js',
      '**/*.stories.ts',
      '**/rollup.config.js',
      '**/vite.config.js',
      '**/vitest.config.js'
    ]
  },

  // Test runner options
  concurrency: process.env.CI ? 2 : 10,
  nodeResolve: true,
  watch: !process.env.CI,
  preserveSymlinks: true,

  // Development server
  port: 8000,
  hostname: 'localhost',

  // Middleware for serving built packages
  middleware: [
    function serveBuiltPackages(context, next) {
      const url = context.url;

      // Serve built packages from dist directories
      if (url.startsWith('/packages/')) {
        const packagePath = url.replace('/packages/', '');
        const [packageName, ...rest] = packagePath.split('/');

        if (packageName && rest.length > 0) {
          context.url = `/packages/${packageName}/dist/${rest.join('/')}`;
        }
      }

      return next();
    }
  ],

  // Session configuration for performance testing
  sessionsConfig: {
    // Performance budget configuration
    performance: {
      // Maximum time for test execution
      timeout: 30000,

      // Memory usage limits
      memoryLimit: '512MB',

      // Bundle size limits
      bundleSizeLimit: '100KB'
    }
  },

  // Test reporting
  reporters: [
    'default',
    'junit',
    'html'
  ],

  // Environment variables
  testRunnerHtml: testFramework => `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Modern Basis Tests</title>
      <style>
        body {
          font-family: system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 20px;
          background: #f5f5f5;
        }

        .test-container {
          background: white;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          margin-bottom: 20px;
        }

        .performance-monitor {
          position: fixed;
          top: 10px;
          right: 10px;
          background: rgba(0,0,0,0.8);
          color: white;
          padding: 10px;
          border-radius: 4px;
          font-size: 12px;
          font-family: monospace;
          z-index: 9999;
        }
      </style>
    </head>
    <body>
      <div id="test-root" class="test-container">
        <h1>Modern Basis Component Tests</h1>
        <div id="component-test-area"></div>
      </div>

      <div id="performance-monitor" class="performance-monitor">
        <div id="perf-memory">Memory: --</div>
        <div id="perf-fps">FPS: --</div>
        <div id="perf-render">Render: --ms</div>
      </div>

      <script type="module">
        // Performance monitoring utilities
        window.performanceMonitor = {
          start: performance.now(),
          renderTimes: [],

          logRender(label, duration) {
            this.renderTimes.push({ label, duration, timestamp: Date.now() });
            document.getElementById('perf-render').textContent =
              'Render: ' + duration.toFixed(2) + 'ms';
          },

          updateMemory() {
            if (performance.memory) {
              const used = Math.round(performance.memory.usedJSHeapSize / 1048576);
              document.getElementById('perf-memory').textContent =
                'Memory: ' + used + 'MB';
            }
          },

          updateFPS() {
            let fps = 0;
            let lastTime = performance.now();
            let frames = 0;

            function countFPS() {
              frames++;
              const currentTime = performance.now();

              if (currentTime >= lastTime + 1000) {
                fps = Math.round((frames * 1000) / (currentTime - lastTime));
                frames = 0;
                lastTime = currentTime;

                document.getElementById('perf-fps').textContent = 'FPS: ' + fps;
              }

              requestAnimationFrame(countFPS);
            }

            countFPS();
          }
        };

        // Start monitoring
        window.performanceMonitor.updateFPS();
        setInterval(() => window.performanceMonitor.updateMemory(), 1000);

        // Global test utilities
        window.testUtils = {
          waitForComponent: async (selector, timeout = 5000) => {
            const start = Date.now();
            while (Date.now() - start < timeout) {
              const element = document.querySelector(selector);
              if (element && element.shadowRoot) {
                return element;
              }
              await new Promise(resolve => setTimeout(resolve, 10));
            }
            throw new Error(\`Component \${selector} not found within \${timeout}ms\`);
          },

          measureRender: (fn, label = 'render') => {
            const start = performance.now();
            const result = fn();
            const end = performance.now();
            const duration = end - start;

            window.performanceMonitor.logRender(label, duration);
            return result;
          },

          createTestArea: (id = 'test-' + Date.now()) => {
            const area = document.createElement('div');
            area.id = id;
            area.className = 'test-area';
            area.style.cssText = \`
              border: 1px solid #ddd;
              border-radius: 4px;
              padding: 20px;
              margin: 10px 0;
              background: #fafafa;
            \`;

            document.getElementById('component-test-area').appendChild(area);
            return area;
          }
        };
      </script>

      <script type="module" src="${testFramework}"></script>
    </body>
    </html>
  `,

  // Custom commands for enhanced testing
  commands: {
    // Performance testing command
    'perf-test': {
      async executeCommand({ session, command, payload }) {
        const { testName, iterations = 100 } = payload;

        const results = await session.browser.executeAsync((testName, iterations, done) => {
          const times = [];
          let completed = 0;

          function runTest() {
            const start = performance.now();

            // Run the test function
            if (window[testName] && typeof window[testName] === 'function') {
              window[testName]();
            }

            const end = performance.now();
            times.push(end - start);
            completed++;

            if (completed < iterations) {
              requestAnimationFrame(runTest);
            } else {
              const avg = times.reduce((sum, time) => sum + time, 0) / times.length;
              const min = Math.min(...times);
              const max = Math.max(...times);

              done({
                testName,
                iterations,
                results: { avg, min, max, times }
              });
            }
          }

          runTest();
        }, testName, iterations);

        return results;
      }
    },

    // Visual regression testing command
    'visual-test': {
      async executeCommand({ session, command, payload }) {
        const { selector, testName } = payload;

        // Take screenshot of component
        const screenshot = await session.browser.takeScreenshot({
          selector,
          fullPage: false
        });

        return {
          testName,
          selector,
          screenshot: screenshot.toString('base64')
        };
      }
    }
  },

  // Custom test groups
  groups: [
    {
      name: 'unit',
      files: [
        'packages/*/src/**/*.test.js',
        'packages/*/src/**/*.test.ts'
      ]
    },
    {
      name: 'integration',
      files: [
        'packages/*/tests/**/*.integration.test.js',
        'packages/*/tests/**/*.integration.test.ts'
      ]
    },
    {
      name: 'performance',
      files: [
        'packages/*/tests/**/*.perf.test.js',
        'packages/*/tests/**/*.perf.test.ts'
      ]
    },
    {
      name: 'visual',
      files: [
        'packages/*/tests/**/*.visual.test.js',
        'packages/*/tests/**/*.visual.test.ts'
      ]
    }
  ]
};