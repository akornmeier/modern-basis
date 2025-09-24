/**
 * Accessibility Testing Utilities for Modern Basis Design System
 *
 * Provides comprehensive a11y testing tools including:
 * - WCAG 2.1 AA compliance testing
 * - Keyboard navigation testing
 * - Screen reader compatibility
 * - Color contrast validation
 * - Focus management testing
 */

import type { ElementHandle, Page } from '@playwright/test';

export interface A11yTestOptions {
  /** WCAG level to test against */
  level: 'A' | 'AA' | 'AAA';
  /** Include color contrast testing */
  includeColorContrast: boolean;
  /** Include keyboard navigation testing */
  includeKeyboard: boolean;
  /** Include screen reader testing */
  includeScreenReader: boolean;
  /** Tags to focus testing on */
  tags?: string[];
  /** Rules to disable */
  disableRules?: string[];
}

export interface A11yViolation {
  id: string;
  impact: 'minor' | 'moderate' | 'serious' | 'critical';
  description: string;
  help: string;
  helpUrl: string;
  tags: string[];
  nodes: Array<{
    html: string;
    target: string[];
    failureSummary: string;
  }>;
}

export interface A11yTestResult {
  violations: A11yViolation[];
  passes: number;
  incomplete: number;
  inapplicable: number;
  url?: string;
  timestamp: number;
}

export interface KeyboardTestResult {
  focusableElements: number;
  tabOrder: string[];
  violations: Array<{
    element: string;
    issue: string;
    severity: 'warning' | 'error';
  }>;
}

export interface ColorContrastResult {
  violations: Array<{
    element: string;
    foreground: string;
    background: string;
    ratio: number;
    required: number;
    level: 'AA' | 'AAA';
  }>;
  passes: number;
}

export class A11yTester {
  private defaultOptions: A11yTestOptions = {
    level: 'AA',
    includeColorContrast: true,
    includeKeyboard: true,
    includeScreenReader: false,
    tags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
    disableRules: []
  };

  constructor(private options: Partial<A11yTestOptions> = {}) {
    this.options = { ...this.defaultOptions, ...options };
  }

  /**
   * Run comprehensive accessibility test on a page or element
   */
  async testPage(page: Page, selector?: string): Promise<A11yTestResult> {
    console.log('🔍 Starting accessibility test...');

    // Inject axe-core library
    await this.injectAxeCore(page);

    // Configure axe based on options
    const axeConfig = this.buildAxeConfig();

    // Run axe tests
    const results = await page.evaluate((config) => {
      return (window as any).axe.run(config);
    }, axeConfig);

    const testResult: A11yTestResult = {
      violations: results.violations,
      passes: results.passes.length,
      incomplete: results.incomplete.length,
      inapplicable: results.inapplicable.length,
      timestamp: Date.now(),
      url: page.url()
    };

    // Run additional tests
    if (this.options.includeKeyboard) {
      await this.testKeyboardNavigation(page);
    }

    if (this.options.includeColorContrast) {
      await this.testColorContrast(page);
    }

    this.logResults(testResult);
    return testResult;
  }

  /**
   * Test keyboard navigation
   */
  async testKeyboardNavigation(page: Page): Promise<KeyboardTestResult> {
    console.log('⌨️ Testing keyboard navigation...');

    // Get all focusable elements
    const focusableElements = await page.$$eval('*', (elements) => {
      const focusable = elements.filter((el) => {
        const style = window.getComputedStyle(el);
        const tabIndex = el.getAttribute('tabindex');

        // Skip hidden elements
        if (style.display === 'none' || style.visibility === 'hidden') {
          return false;
        }

        // Check if element is focusable
        return (
          el.tagName === 'A' ||
          el.tagName === 'BUTTON' ||
          el.tagName === 'INPUT' ||
          el.tagName === 'SELECT' ||
          el.tagName === 'TEXTAREA' ||
          (tabIndex !== null && parseInt(tabIndex) >= 0) ||
          el.hasAttribute('contenteditable')
        );
      });

      return focusable.map((el, index) => ({
        tagName: el.tagName,
        id: el.id,
        className: el.className,
        tabIndex: el.getAttribute('tabindex'),
        ariaLabel: el.getAttribute('aria-label'),
        selector: this.generateSelector(el, index)
      }));
    });

    const violations: KeyboardTestResult['violations'] = [];
    const tabOrder: string[] = [];

    // Test tab navigation
    await page.keyboard.press('Tab');
    let currentFocus = await page.evaluate(() =>
      document.activeElement?.tagName || 'none'
    );

    // Navigate through all focusable elements
    for (let i = 0; i < focusableElements.length && i < 50; i++) {
      const focusedElement = await page.evaluate(() => {
        const el = document.activeElement;
        return el ? {
          tagName: el.tagName,
          id: el.id,
          className: el.className,
          ariaLabel: el.getAttribute('aria-label')
        } : null;
      });

      if (focusedElement) {
        tabOrder.push(`${focusedElement.tagName}${focusedElement.id ? `#${focusedElement.id}` : ''}`);
      }

      await page.keyboard.press('Tab');
    }

    // Check for common keyboard navigation issues
    for (const element of focusableElements) {
      // Check for missing focus indicators
      const hasFocusStyle = await page.$eval(element.selector, (el) => {
        const styles = window.getComputedStyle(el, ':focus');
        return (
          styles.outline !== 'none' ||
          styles.border !== 'none' ||
          styles.boxShadow !== 'none'
        );
      }).catch(() => false);

      if (!hasFocusStyle) {
        violations.push({
          element: element.selector,
          issue: 'Missing focus indicator',
          severity: 'error'
        });
      }

      // Check for skip links
      if (element.tagName === 'A' && element.ariaLabel?.includes('skip')) {
        const isVisible = await page.$eval(element.selector, (el) => {
          const style = window.getComputedStyle(el);
          return style.display !== 'none' && style.visibility !== 'hidden';
        }).catch(() => false);

        if (!isVisible) {
          violations.push({
            element: element.selector,
            issue: 'Skip link not visible on focus',
            severity: 'warning'
          });
        }
      }
    }

    return {
      focusableElements: focusableElements.length,
      tabOrder,
      violations
    };
  }

  /**
   * Test color contrast
   */
  async testColorContrast(page: Page): Promise<ColorContrastResult> {
    console.log('🎨 Testing color contrast...');

    const results = await page.evaluate(() => {
      const violations: ColorContrastResult['violations'] = [];
      let passes = 0;

      // Get all text elements
      const textElements = Array.from(document.querySelectorAll('*')).filter(el => {
        const style = window.getComputedStyle(el);
        return (
          el.textContent?.trim() &&
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          style.fontSize !== '0px'
        );
      });

      textElements.forEach((el, index) => {
        const style = window.getComputedStyle(el);
        const fontSize = parseFloat(style.fontSize);
        const fontWeight = style.fontWeight;

        // Get contrast ratio (simplified calculation)
        const foreground = this.rgbToHex(style.color);
        const background = this.rgbToHex(style.backgroundColor);

        if (foreground && background) {
          const ratio = this.getContrastRatio(foreground, background);

          // Determine required ratio based on text size and weight
          const isLargeText = fontSize >= 18 || (fontSize >= 14 && (fontWeight === 'bold' || parseInt(fontWeight) >= 700));
          const requiredRatio = isLargeText ? 3 : 4.5; // WCAG AA standards

          if (ratio < requiredRatio) {
            violations.push({
              element: this.generateSelector(el, index),
              foreground,
              background,
              ratio: Math.round(ratio * 100) / 100,
              required: requiredRatio,
              level: 'AA'
            });
          } else {
            passes++;
          }
        }
      });

      return { violations, passes };
    });

    return results;
  }

  /**
   * Test with screen reader simulation
   */
  async testScreenReader(page: Page): Promise<void> {
    console.log('🔊 Testing screen reader compatibility...');

    // Check for proper heading structure
    const headings = await page.$$eval('h1, h2, h3, h4, h5, h6', (headings) => {
      return headings.map((h, index) => ({
        level: parseInt(h.tagName.charAt(1)),
        text: h.textContent?.trim(),
        selector: this.generateSelector(h, index)
      }));
    });

    // Validate heading hierarchy
    let lastLevel = 0;
    for (const heading of headings) {
      if (heading.level > lastLevel + 1) {
        console.warn(`⚠️ Heading hierarchy issue: skipped from h${lastLevel} to h${heading.level}`);
      }
      lastLevel = heading.level;
    }

    // Check for alt text on images
    const images = await page.$$eval('img', (images) => {
      return images.map((img, index) => ({
        src: img.src,
        alt: img.alt,
        hasAlt: img.hasAttribute('alt'),
        selector: this.generateSelector(img, index)
      }));
    });

    const imagesWithoutAlt = images.filter(img => !img.hasAlt || !img.alt.trim());
    if (imagesWithoutAlt.length > 0) {
      console.warn(`⚠️ Found ${imagesWithoutAlt.length} images without proper alt text`);
    }

    // Check for form labels
    const formElements = await page.$$eval('input, select, textarea', (elements) => {
      return elements.map((el, index) => ({
        type: el.tagName,
        id: el.id,
        hasLabel: !!document.querySelector(`label[for="${el.id}"]`) || el.hasAttribute('aria-label'),
        selector: this.generateSelector(el, index)
      }));
    });

    const elementsWithoutLabels = formElements.filter(el => !el.hasLabel);
    if (elementsWithoutLabels.length > 0) {
      console.warn(`⚠️ Found ${elementsWithoutLabels.length} form elements without labels`);
    }
  }

  /**
   * Generate comprehensive accessibility report
   */
  generateReport(results: A11yTestResult): string {
    const report = `
# Accessibility Test Report

**Generated**: ${new Date(results.timestamp).toISOString()}
**URL**: ${results.url || 'N/A'}

## Summary

- ✅ **Passes**: ${results.passes}
- ❌ **Violations**: ${results.violations.length}
- ⚠️ **Incomplete**: ${results.incomplete}
- ℹ️ **Not Applicable**: ${results.inapplicable}

## Violations by Impact

${this.groupViolationsByImpact(results.violations)}

## Detailed Violations

${results.violations.map(violation => `
### ${violation.description}

**Impact**: ${violation.impact.toUpperCase()}
**Help**: ${violation.help}
**More Info**: [${violation.helpUrl}](${violation.helpUrl})

${violation.nodes.map(node => `
**Element**: \`${node.target.join(', ')}\`
**HTML**: \`${node.html}\`
**Issue**: ${node.failureSummary}
`).join('\n')}
`).join('\n')}

## Recommendations

${this.generateRecommendations(results.violations)}
    `;

    return report.trim();
  }

  // Private helper methods
  private async injectAxeCore(page: Page): Promise<void> {
    // In a real implementation, you would load axe-core from CDN or local file
    await page.addScriptTag({
      url: 'https://unpkg.com/axe-core@4.7.0/axe.min.js'
    });
  }

  private buildAxeConfig(): any {
    return {
      rules: {},
      tags: this.options.tags,
      disableRules: this.options.disableRules
    };
  }

  private groupViolationsByImpact(violations: A11yViolation[]): string {
    const grouped = violations.reduce((acc, violation) => {
      acc[violation.impact] = (acc[violation.impact] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped)
      .map(([impact, count]) => `- **${impact.toUpperCase()}**: ${count}`)
      .join('\n');
  }

  private generateRecommendations(violations: A11yViolation[]): string {
    const recommendations = new Set<string>();

    violations.forEach(violation => {
      if (violation.id.includes('color-contrast')) {
        recommendations.add('- Ensure sufficient color contrast ratios for all text elements');
      }
      if (violation.id.includes('keyboard')) {
        recommendations.add('- Implement proper keyboard navigation and focus management');
      }
      if (violation.id.includes('aria')) {
        recommendations.add('- Add appropriate ARIA labels and roles to interactive elements');
      }
      if (violation.id.includes('alt')) {
        recommendations.add('- Provide meaningful alt text for all images');
      }
      if (violation.id.includes('heading')) {
        recommendations.add('- Maintain proper heading hierarchy (h1 → h2 → h3...)');
      }
    });

    return Array.from(recommendations).join('\n') || '- No specific recommendations at this time';
  }

  private logResults(results: A11yTestResult): void {
    console.log('\n♿ Accessibility Test Results:');
    console.log('================================');
    console.log(`Passes: ${results.passes}`);
    console.log(`Violations: ${results.violations.length}`);

    if (results.violations.length > 0) {
      console.log('\nViolations by impact:');
      const grouped = results.violations.reduce((acc, v) => {
        acc[v.impact] = (acc[v.impact] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      Object.entries(grouped).forEach(([impact, count]) => {
        const icon = impact === 'critical' ? '🚨' : impact === 'serious' ? '❌' : '⚠️';
        console.log(`${icon} ${impact}: ${count}`);
      });
    }

    console.log('================================\n');
  }
}

/**
 * Utility functions for color contrast calculation
 */
function rgbToHex(rgb: string): string {
  const match = rgb.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  if (!match) return rgb;

  const [, r, g, b] = match;
  return `#${[r, g, b].map(x => parseInt(x).toString(16).padStart(2, '0')).join('')}`;
}

function getContrastRatio(color1: string, color2: string): number {
  // Simplified contrast ratio calculation
  // In a real implementation, you'd use the full WCAG formula
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

function getLuminance(hex: string): number {
  // Simplified luminance calculation
  const rgb = parseInt(hex.slice(1), 16);
  const r = (rgb >> 16) & 0xff;
  const g = (rgb >> 8) & 0xff;
  const b = rgb & 0xff;

  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function generateSelector(element: Element, index: number): string {
  if (element.id) return `#${element.id}`;
  if (element.className) return `.${element.className.split(' ')[0]}`;
  return `${element.tagName.toLowerCase()}:nth-child(${index + 1})`;
}

/**
 * Export utility functions for standalone use
 */
export { rgbToHex, getContrastRatio, getLuminance, generateSelector };

/**
 * Quick accessibility test function
 */
export async function quickA11yTest(
  page: Page,
  options?: Partial<A11yTestOptions>
): Promise<A11yTestResult> {
  const tester = new A11yTester(options);
  return await tester.testPage(page);
}