/**
 * Performance Monitoring Utilities for Modern Basis Design System
 *
 * Provides tools for measuring and monitoring:
 * - Bundle size performance
 * - Component render performance
 * - Page load metrics
 * - Core Web Vitals
 */

import { performance, PerformanceObserver } from 'perf_hooks';

export interface PerformanceThresholds {
  /** Bundle size threshold in KB */
  bundleSize: number;
  /** First render time in ms */
  firstRender: number;
  /** Time to interactive in ms */
  timeToInteractive: number;
  /** Largest contentful paint in ms */
  largestContentfulPaint: number;
  /** First input delay in ms */
  firstInputDelay: number;
  /** Cumulative layout shift */
  cumulativeLayoutShift: number;
}

export interface PerformanceMetrics {
  timestamp: number;
  metrics: {
    bundleSize?: number;
    firstRender?: number;
    timeToInteractive?: number;
    largestContentfulPaint?: number;
    firstInputDelay?: number;
    cumulativeLayoutShift?: number;
    memoryUsage?: NodeJS.MemoryUsage;
    renderCount?: number;
  };
  violations: PerformanceViolation[];
}

export interface PerformanceViolation {
  metric: string;
  actual: number;
  threshold: number;
  severity: 'warning' | 'error';
  message: string;
}

export class PerformanceMonitor {
  private thresholds: PerformanceThresholds;
  private metrics: PerformanceMetrics['metrics'] = {};
  private startTime: number;
  private observer?: PerformanceObserver;

  constructor(thresholds: Partial<PerformanceThresholds> = {}) {
    this.thresholds = {
      bundleSize: 50, // 50KB
      firstRender: 100, // 100ms
      timeToInteractive: 1000, // 1s
      largestContentfulPaint: 2500, // 2.5s
      firstInputDelay: 100, // 100ms
      cumulativeLayoutShift: 0.1, // 0.1 score
      ...thresholds
    };
    this.startTime = performance.now();
  }

  /**
   * Start performance monitoring
   */
  start(): void {
    this.startTime = performance.now();
    this.metrics = {};

    // Track memory usage
    this.metrics.memoryUsage = process.memoryUsage();

    // Set up performance observer for web vitals (Node.js context)
    if (typeof window !== 'undefined') {
      this.setupWebVitalsTracking();
    }

    console.log('🚀 Performance monitoring started');
  }

  /**
   * Stop monitoring and return results
   */
  stop(): PerformanceMetrics {
    const endTime = performance.now();
    const duration = endTime - this.startTime;

    const result: PerformanceMetrics = {
      timestamp: Date.now(),
      metrics: {
        ...this.metrics,
        firstRender: duration
      },
      violations: this.checkThresholds()
    };

    console.log('⏱️ Performance monitoring stopped');
    this.logResults(result);

    return result;
  }

  /**
   * Measure bundle size
   */
  measureBundleSize(sizeInBytes: number): void {
    this.metrics.bundleSize = Math.round(sizeInBytes / 1024); // Convert to KB
  }

  /**
   * Measure component render time
   */
  measureRender<T>(fn: () => T, label = 'render'): T {
    const start = performance.now();
    const result = fn();
    const end = performance.now();

    const duration = end - start;
    this.metrics.renderCount = (this.metrics.renderCount || 0) + 1;

    if (!this.metrics.firstRender || duration < this.metrics.firstRender) {
      this.metrics.firstRender = duration;
    }

    performance.mark(`${label}-start`);
    performance.mark(`${label}-end`);
    performance.measure(label, `${label}-start`, `${label}-end`);

    return result;
  }

  /**
   * Measure async operation
   */
  async measureAsync<T>(
    fn: () => Promise<T>,
    label = 'async-operation'
  ): Promise<T> {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();

    const duration = end - start;
    this.metrics[label as keyof PerformanceMetrics['metrics']] = duration;

    performance.mark(`${label}-start`);
    performance.mark(`${label}-end`);
    performance.measure(label, `${label}-start`, `${label}-end`);

    return result;
  }

  /**
   * Set up Web Vitals tracking (browser environment)
   */
  private setupWebVitalsTracking(): void {
    if (typeof PerformanceObserver === 'undefined') return;

    // Largest Contentful Paint
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.largestContentfulPaint = lastEntry.startTime;
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // First Input Delay
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.name === 'first-input') {
          this.metrics.firstInputDelay = entry.processingStart - entry.startTime;
        }
      });
    }).observe({ entryTypes: ['first-input'] });

    // Cumulative Layout Shift
    new PerformanceObserver((list) => {
      let cls = 0;
      list.getEntries().forEach((entry) => {
        if (!entry.hadRecentInput) {
          cls += entry.value;
        }
      });
      this.metrics.cumulativeLayoutShift = cls;
    }).observe({ entryTypes: ['layout-shift'] });
  }

  /**
   * Check metrics against thresholds
   */
  private checkThresholds(): PerformanceViolation[] {
    const violations: PerformanceViolation[] = [];

    const checks = [
      {
        metric: 'bundleSize',
        actual: this.metrics.bundleSize,
        threshold: this.thresholds.bundleSize,
        unit: 'KB'
      },
      {
        metric: 'firstRender',
        actual: this.metrics.firstRender,
        threshold: this.thresholds.firstRender,
        unit: 'ms'
      },
      {
        metric: 'timeToInteractive',
        actual: this.metrics.timeToInteractive,
        threshold: this.thresholds.timeToInteractive,
        unit: 'ms'
      },
      {
        metric: 'largestContentfulPaint',
        actual: this.metrics.largestContentfulPaint,
        threshold: this.thresholds.largestContentfulPaint,
        unit: 'ms'
      },
      {
        metric: 'firstInputDelay',
        actual: this.metrics.firstInputDelay,
        threshold: this.thresholds.firstInputDelay,
        unit: 'ms'
      },
      {
        metric: 'cumulativeLayoutShift',
        actual: this.metrics.cumulativeLayoutShift,
        threshold: this.thresholds.cumulativeLayoutShift,
        unit: ''
      }
    ];

    for (const check of checks) {
      if (typeof check.actual === 'number' && check.actual > check.threshold) {
        violations.push({
          metric: check.metric,
          actual: check.actual,
          threshold: check.threshold,
          severity: check.actual > check.threshold * 1.5 ? 'error' : 'warning',
          message: `${check.metric} (${check.actual}${check.unit}) exceeds threshold (${check.threshold}${check.unit})`
        });
      }
    }

    return violations;
  }

  /**
   * Log performance results
   */
  private logResults(results: PerformanceMetrics): void {
    console.log('\n📊 Performance Results:');
    console.log('========================');

    // Log metrics
    Object.entries(results.metrics).forEach(([key, value]) => {
      if (typeof value === 'number') {
        const unit = this.getMetricUnit(key);
        console.log(`${key}: ${value}${unit}`);
      } else if (key === 'memoryUsage' && typeof value === 'object') {
        console.log(`Memory Usage:`);
        console.log(`  RSS: ${Math.round(value.rss / 1024 / 1024)}MB`);
        console.log(`  Heap Used: ${Math.round(value.heapUsed / 1024 / 1024)}MB`);
        console.log(`  Heap Total: ${Math.round(value.heapTotal / 1024 / 1024)}MB`);
      }
    });

    // Log violations
    if (results.violations.length > 0) {
      console.log('\n⚠️ Performance Violations:');
      results.violations.forEach(violation => {
        const icon = violation.severity === 'error' ? '❌' : '⚠️';
        console.log(`${icon} ${violation.message}`);
      });
    } else {
      console.log('\n✅ All performance thresholds met!');
    }

    console.log('========================\n');
  }

  /**
   * Get appropriate unit for metric
   */
  private getMetricUnit(metric: string): string {
    if (metric === 'bundleSize') return 'KB';
    if (metric.includes('Time') || metric.includes('render') || metric === 'firstInputDelay') return 'ms';
    if (metric === 'cumulativeLayoutShift') return '';
    if (metric === 'renderCount') return '';
    return '';
  }

  /**
   * Generate performance report
   */
  generateReport(results: PerformanceMetrics): string {
    const report = `
# Performance Report

**Generated**: ${new Date(results.timestamp).toISOString()}

## Metrics

${Object.entries(results.metrics)
  .filter(([_, value]) => typeof value === 'number')
  .map(([key, value]) => {
    const unit = this.getMetricUnit(key);
    const threshold = this.thresholds[key as keyof PerformanceThresholds];
    const status = typeof threshold === 'number' && value as number > threshold ? '❌' : '✅';
    return `- **${key}**: ${value}${unit} ${status}`;
  }).join('\n')}

${results.violations.length > 0 ? `
## Violations

${results.violations.map(v => `- ${v.severity === 'error' ? '❌' : '⚠️'} ${v.message}`).join('\n')}
` : '## ✅ No Performance Violations'}

## Recommendations

${this.generateRecommendations(results).join('\n')}
    `;

    return report.trim();
  }

  /**
   * Generate performance recommendations
   */
  private generateRecommendations(results: PerformanceMetrics): string[] {
    const recommendations: string[] = [];

    if (results.metrics.bundleSize && results.metrics.bundleSize > this.thresholds.bundleSize) {
      recommendations.push('- Consider code splitting or tree shaking to reduce bundle size');
    }

    if (results.metrics.firstRender && results.metrics.firstRender > this.thresholds.firstRender) {
      recommendations.push('- Optimize component rendering with useMemo or React.memo');
      recommendations.push('- Consider lazy loading for non-critical components');
    }

    if (results.metrics.largestContentfulPaint && results.metrics.largestContentfulPaint > this.thresholds.largestContentfulPaint) {
      recommendations.push('- Optimize images and fonts for faster loading');
      recommendations.push('- Consider using a CDN for static assets');
    }

    if (results.metrics.firstInputDelay && results.metrics.firstInputDelay > this.thresholds.firstInputDelay) {
      recommendations.push('- Reduce JavaScript execution time');
      recommendations.push('- Consider using web workers for heavy computations');
    }

    if (results.metrics.cumulativeLayoutShift && results.metrics.cumulativeLayoutShift > this.thresholds.cumulativeLayoutShift) {
      recommendations.push('- Set explicit dimensions for images and embeds');
      recommendations.push('- Reserve space for dynamic content');
    }

    if (recommendations.length === 0) {
      recommendations.push('- Performance is within acceptable thresholds');
    }

    return recommendations;
  }
}

/**
 * Utility function to create and use performance monitor
 */
export function withPerformanceMonitor<T>(
  fn: (monitor: PerformanceMonitor) => T,
  thresholds?: Partial<PerformanceThresholds>
): T {
  const monitor = new PerformanceMonitor(thresholds);
  monitor.start();

  try {
    return fn(monitor);
  } finally {
    monitor.stop();
  }
}

/**
 * Decorator for performance monitoring
 */
export function performanceMonitor(thresholds?: Partial<PerformanceThresholds>) {
  return function <T extends (...args: any[]) => any>(
    target: any,
    propertyName: string,
    descriptor: TypedPropertyDescriptor<T>
  ) {
    const method = descriptor.value!;

    descriptor.value = ((...args: any[]) => {
      return withPerformanceMonitor(
        (monitor) => monitor.measureRender(() => method.apply(target, args)),
        thresholds
      );
    }) as T;
  };
}

/**
 * Benchmark utility for comparing performance
 */
export class PerformanceBenchmark {
  private results: Map<string, number[]> = new Map();

  /**
   * Run a benchmark test
   */
  run(name: string, fn: () => void, iterations = 100): void {
    const times: number[] = [];

    for (let i = 0; i < iterations; i++) {
      const start = performance.now();
      fn();
      const end = performance.now();
      times.push(end - start);
    }

    this.results.set(name, times);
  }

  /**
   * Get benchmark results
   */
  getResults(name: string): { avg: number; min: number; max: number; median: number } | null {
    const times = this.results.get(name);
    if (!times) return null;

    const sorted = [...times].sort((a, b) => a - b);
    const avg = times.reduce((sum, time) => sum + time, 0) / times.length;
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const median = sorted[Math.floor(sorted.length / 2)];

    return { avg, min, max, median };
  }

  /**
   * Compare two benchmark results
   */
  compare(name1: string, name2: string): string {
    const results1 = this.getResults(name1);
    const results2 = this.getResults(name2);

    if (!results1 || !results2) {
      return 'Cannot compare: missing results';
    }

    const improvement = ((results1.avg - results2.avg) / results1.avg) * 100;

    if (improvement > 0) {
      return `${name2} is ${improvement.toFixed(1)}% faster than ${name1}`;
    } else {
      return `${name1} is ${Math.abs(improvement).toFixed(1)}% faster than ${name2}`;
    }
  }

  /**
   * Generate benchmark report
   */
  report(): string {
    let report = '# Performance Benchmark Report\n\n';

    for (const [name, times] of this.results) {
      const results = this.getResults(name)!;
      report += `## ${name}\n`;
      report += `- **Average**: ${results.avg.toFixed(2)}ms\n`;
      report += `- **Minimum**: ${results.min.toFixed(2)}ms\n`;
      report += `- **Maximum**: ${results.max.toFixed(2)}ms\n`;
      report += `- **Median**: ${results.median.toFixed(2)}ms\n`;
      report += `- **Iterations**: ${times.length}\n\n`;
    }

    return report;
  }
}