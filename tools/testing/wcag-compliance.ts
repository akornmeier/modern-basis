/**
 * WCAG 2.1 AA Compliance Validation Tool
 *
 * Validates design system components against WCAG 2.1 AA guidelines:
 * - Color contrast ratios (≥4.5:1 for normal text, ≥3:1 for large text)
 * - Keyboard navigation and focus management
 * - Semantic HTML and ARIA attributes
 * - Screen reader compatibility
 * - Interactive element sizing (≥44x44px touch targets)
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, join } from 'path';
import { globSync } from 'glob';

// WCAG 2.1 AA Requirements
export const WCAG_REQUIREMENTS = {
  // Color Contrast (1.4.3)
  CONTRAST_NORMAL: 4.5,      // ≥4.5:1 for normal text
  CONTRAST_LARGE: 3.0,       // ≥3.0:1 for large text (18pt+ or 14pt+ bold)

  // Target Size (2.5.5)
  MIN_TOUCH_TARGET: 44,      // ≥44x44px for interactive elements

  // Focus Visible (2.4.7)
  FOCUS_INDICATOR_MIN: 2,    // ≥2px focus indicator

  // Text Spacing (1.4.12)
  LINE_HEIGHT_MIN: 1.5,      // ≥1.5x font size
  PARAGRAPH_SPACING_MIN: 2.0, // ≥2x font size

  // Reflow (1.4.10)
  MAX_ZOOM: 400,             // Content must be usable at 400% zoom
  VIEWPORT_MIN: 320,         // Content must work at 320px wide
} as const;

// Compliance test result
export interface ComplianceTest {
  id: string;
  criterion: string;
  level: 'A' | 'AA' | 'AAA';
  description: string;
  passed: boolean;
  score?: number;
  expected?: number;
  details: string[];
  recommendations: string[];
}

export interface ComplianceReport {
  timestamp: string;
  overallScore: number;
  passedTests: number;
  totalTests: number;
  levelAACompliant: boolean;
  tests: ComplianceTest[];
  summary: {
    colorContrast: number;
    keyboardNav: number;
    semanticHTML: number;
    touchTargets: number;
    focusManagement: number;
  };
  recommendations: string[];
}

/**
 * Convert HSL to RGB
 */
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

/**
 * Parse CSS color to RGB values
 */
function parseColor(color: string): [number, number, number] | null {
  // Handle hex colors
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16)
      ];
    } else if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
      ];
    }
  }

  // Handle rgb/rgba
  const rgbMatch = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) {
    return [
      parseInt(rgbMatch[1]),
      parseInt(rgbMatch[2]),
      parseInt(rgbMatch[3])
    ];
  }

  // Handle hsl/hsla colors
  const hslMatch = color.match(/hsla?\((\d+),\s*(\d+)%,\s*(\d+)%/);
  if (hslMatch) {
    const h = parseInt(hslMatch[1]) / 360;
    const s = parseInt(hslMatch[2]) / 100;
    const l = parseInt(hslMatch[3]) / 100;
    return hslToRgb(h, s, l);
  }

  return null;
}

/**
 * Calculate relative luminance
 */
function getLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculate contrast ratio between two colors
 */
function getContrastRatio(color1: [number, number, number], color2: [number, number, number]): number {
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);

  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Test color contrast compliance
 */
export function testColorContrast(): ComplianceTest {
  const test: ComplianceTest = {
    id: 'contrast',
    criterion: '1.4.3 Contrast (Minimum)',
    level: 'AA',
    description: 'Text must have sufficient contrast against background colors',
    passed: true,
    details: [],
    recommendations: []
  };

  try {
    // Read design tokens
    const rootDir = process.cwd().includes('tools/testing') ? '../..' : '.';
    const tokensPath = resolve(rootDir, 'packages/tokens/dist/tokens.css');

    if (!existsSync(tokensPath)) {
      test.passed = false;
      test.details.push('❌ Design tokens CSS file not found');
      return test;
    }

    const tokenCSS = readFileSync(tokensPath, 'utf8');

    // Extract color values from CSS
    const colorPairs = [
      // Primary colors
      { text: '--primary-content', background: '--primary', context: 'primary button text' },
      { text: '--secondary-content', background: '--secondary', context: 'secondary button text' },
      { text: '--success-content', background: '--success', context: 'success button text' },
      { text: '--warning-content', background: '--warning', context: 'warning button text' },
      { text: '--error-content', background: '--error', context: 'error button text' },
      { text: '--info-content', background: '--info', context: 'info button text' },

      // Base colors
      { text: '--base-content', background: '--base-100', context: 'body text on background' },
      { text: '--base-content', background: '--base-200', context: 'text on secondary background' },
      { text: '--base-content', background: '--base-300', context: 'text on tertiary background' },
    ];

    let passedPairs = 0;
    let totalPairs = 0;

    for (const pair of colorPairs) {
      totalPairs++;

      // Extract color values (simplified parsing)
      const textColorMatch = tokenCSS.match(new RegExp(`${pair.text}:(.*?);`));
      const bgColorMatch = tokenCSS.match(new RegExp(`${pair.background}:(.*?);`));

      if (!textColorMatch || !bgColorMatch) {
        test.details.push(`⚠️ Could not find colors for ${pair.context}`);
        continue;
      }

      const textColor = parseColor(textColorMatch[1].trim());
      const bgColor = parseColor(bgColorMatch[1].trim());

      if (!textColor || !bgColor) {
        test.details.push(`⚠️ Could not parse colors for ${pair.context}`);
        continue;
      }

      const contrast = getContrastRatio(textColor, bgColor);
      const required = WCAG_REQUIREMENTS.CONTRAST_NORMAL;

      if (contrast >= required) {
        test.details.push(`✅ ${pair.context}: ${contrast.toFixed(2)}:1 (≥${required}:1 required)`);
        passedPairs++;
      } else {
        test.details.push(`❌ ${pair.context}: ${contrast.toFixed(2)}:1 (${required}:1 required)`);
        test.recommendations.push(`Increase contrast for ${pair.context} to at least ${required}:1`);
      }
    }

    test.score = passedPairs;
    test.expected = totalPairs;
    test.passed = passedPairs === totalPairs;

  } catch (error) {
    test.passed = false;
    test.details.push(`❌ Error testing color contrast: ${error}`);
  }

  return test;
}

/**
 * Test keyboard navigation compliance
 */
export function testKeyboardNavigation(): ComplianceTest {
  const test: ComplianceTest = {
    id: 'keyboard',
    criterion: '2.1.1 Keyboard',
    level: 'A',
    description: 'All functionality must be available from keyboard',
    passed: true,
    details: [],
    recommendations: []
  };

  try {
    const rootDir = process.cwd().includes('tools/testing') ? '../..' : '.';

    // Check button component for keyboard support
    const buttonPath = resolve(rootDir, 'packages/components/src/button/button.ts');

    if (!existsSync(buttonPath)) {
      test.passed = false;
      test.details.push('❌ Button component not found');
      return test;
    }

    const buttonCode = readFileSync(buttonPath, 'utf8');

    // Check for keyboard event handling
    const keyboardFeatures = [
      { pattern: /onKeyDown|keydown|handleKeyDown/i, feature: 'Keyboard event handling' },
      { pattern: /Enter|Space|Escape/i, feature: 'Enter/Space key support' },
      { pattern: /tabindex|tabIndex/i, feature: 'Tab order management' },
      { pattern: /focus\(\)|\.focus|Focus/i, feature: 'Focus management' },
      { pattern: /aria-|role=|ariaLabel/i, feature: 'ARIA attributes' },
    ];

    let foundFeatures = 0;

    for (const { pattern, feature } of keyboardFeatures) {
      if (pattern.test(buttonCode)) {
        test.details.push(`✅ ${feature}: Found`);
        foundFeatures++;
      } else {
        test.details.push(`⚠️ ${feature}: Not found`);
        test.recommendations.push(`Implement ${feature.toLowerCase()} for better keyboard accessibility`);
      }
    }

    // Check CSS for focus styles
    const stylesPath = resolve(rootDir, 'packages/components/src/button/button.styles.ts');
    if (existsSync(stylesPath)) {
      const stylesCode = readFileSync(stylesPath, 'utf8');

      if (/:focus|:focus-visible/.test(stylesCode)) {
        test.details.push('✅ Focus styles: Defined');
        foundFeatures++;
      } else {
        test.details.push('❌ Focus styles: Missing');
        test.recommendations.push('Add visible focus indicators with :focus-visible pseudo-class');
      }
    }

    test.score = foundFeatures;
    test.expected = keyboardFeatures.length + 1; // +1 for focus styles
    test.passed = foundFeatures >= 4; // Minimum viable keyboard support

  } catch (error) {
    test.passed = false;
    test.details.push(`❌ Error testing keyboard navigation: ${error}`);
  }

  return test;
}

/**
 * Test semantic HTML compliance
 */
export function testSemanticHTML(): ComplianceTest {
  const test: ComplianceTest = {
    id: 'semantic',
    criterion: '1.3.1 Info and Relationships',
    level: 'A',
    description: 'Information, structure, and relationships must be programmatically determinable',
    passed: true,
    details: [],
    recommendations: []
  };

  try {
    const rootDir = process.cwd().includes('tools/testing') ? '../..' : '.';
    const buttonPath = resolve(rootDir, 'packages/components/src/button/button.ts');

    if (!existsSync(buttonPath)) {
      test.passed = false;
      test.details.push('❌ Button component not found');
      return test;
    }

    const buttonCode = readFileSync(buttonPath, 'utf8');

    // Check for semantic elements and ARIA
    const semanticFeatures = [
      { pattern: /<button/i, feature: 'Semantic button element' },
      { pattern: /aria-label|ariaLabel/i, feature: 'ARIA label support' },
      { pattern: /aria-describedby|ariaDescribedBy/i, feature: 'ARIA description support' },
      { pattern: /disabled|aria-disabled/i, feature: 'Disabled state handling' },
      { pattern: /role=/i, feature: 'ARIA role definition' },
      { pattern: /aria-pressed|ariaPressed/i, feature: 'Toggle button support' },
    ];

    let foundFeatures = 0;

    for (const { pattern, feature } of semanticFeatures) {
      if (pattern.test(buttonCode)) {
        test.details.push(`✅ ${feature}: Implemented`);
        foundFeatures++;
      } else {
        test.details.push(`⚠️ ${feature}: Not found`);
      }
    }

    // Check for proper element structure
    if (/<button.*>.*<\/button>/i.test(buttonCode) || /html`.*<button/i.test(buttonCode)) {
      test.details.push('✅ Proper button element structure: Found');
      foundFeatures++;
    } else {
      test.details.push('❌ Proper button element structure: Not found');
      test.recommendations.push('Use semantic <button> element for interactive buttons');
    }

    test.score = foundFeatures;
    test.expected = semanticFeatures.length;
    test.passed = foundFeatures >= 3; // Minimum viable semantic structure

  } catch (error) {
    test.passed = false;
    test.details.push(`❌ Error testing semantic HTML: ${error}`);
  }

  return test;
}

/**
 * Test touch target sizing compliance
 */
export function testTouchTargets(): ComplianceTest {
  const test: ComplianceTest = {
    id: 'touch-targets',
    criterion: '2.5.5 Target Size',
    level: 'AAA',
    description: 'Interactive elements must be at least 44x44px',
    passed: true,
    details: [],
    recommendations: []
  };

  try {
    const rootDir = process.cwd().includes('tools/testing') ? '../..' : '.';

    // Check design tokens for button sizing
    const tokensPath = resolve(rootDir, 'packages/tokens/dist/button.css');

    if (!existsSync(tokensPath)) {
      test.passed = false;
      test.details.push('❌ Button tokens CSS not found');
      return test;
    }

    const buttonCSS = readFileSync(tokensPath, 'utf8');

    // Check button size tokens
    const sizeTokens = ['xs', 'sm', 'md', 'lg', 'xl'];
    let compliantSizes = 0;
    let totalSizes = 0;

    for (const size of sizeTokens) {
      totalSizes++;
      const heightMatch = buttonCSS.match(new RegExp(`--btn-${size}-height:\\s*([^;]+);`));

      if (heightMatch) {
        const heightValue = heightMatch[1].trim();
        const heightPx = parseFloat(heightValue) * 16; // Convert rem to px (assuming 1rem = 16px)

        if (heightPx >= WCAG_REQUIREMENTS.MIN_TOUCH_TARGET) {
          test.details.push(`✅ Button ${size}: ${heightPx}px height (≥44px required)`);
          compliantSizes++;
        } else {
          test.details.push(`❌ Button ${size}: ${heightPx}px height (44px required)`);
          test.recommendations.push(`Increase ${size} button height to at least 44px`);
        }
      } else {
        test.details.push(`⚠️ Button ${size}: Height token not found`);
      }
    }

    test.score = compliantSizes;
    test.expected = totalSizes;
    test.passed = compliantSizes >= Math.ceil(totalSizes * 0.8); // 80% of sizes should be compliant

  } catch (error) {
    test.passed = false;
    test.details.push(`❌ Error testing touch targets: ${error}`);
  }

  return test;
}

/**
 * Test focus management compliance
 */
export function testFocusManagement(): ComplianceTest {
  const test: ComplianceTest = {
    id: 'focus',
    criterion: '2.4.7 Focus Visible',
    level: 'AA',
    description: 'Focus indicators must be clearly visible',
    passed: true,
    details: [],
    recommendations: []
  };

  try {
    const rootDir = process.cwd().includes('tools/testing') ? '../..' : '.';

    // Check button tokens for focus styles
    const tokensPath = resolve(rootDir, 'packages/tokens/dist/button.css');

    if (!existsSync(tokensPath)) {
      test.passed = false;
      test.details.push('❌ Button tokens CSS not found');
      return test;
    }

    const buttonCSS = readFileSync(tokensPath, 'utf8');

    // Check for focus-related tokens
    const focusFeatures = [
      { pattern: /--btn-focus-outline/i, feature: 'Focus outline definition' },
      { pattern: /2px|solid/i, feature: 'Adequate focus indicator size' },
      { pattern: /var\(--primary\)/i, feature: 'Consistent focus color' },
      { pattern: /outline|border|box-shadow/i, feature: 'Focus visual indicator' },
    ];

    let foundFeatures = 0;

    for (const { pattern, feature } of focusFeatures) {
      if (pattern.test(buttonCSS)) {
        test.details.push(`✅ ${feature}: Found`);
        foundFeatures++;
      } else {
        test.details.push(`⚠️ ${feature}: Not found`);
      }
    }

    // Check component styles for focus implementation
    const stylesPath = resolve(rootDir, 'packages/components/src/button/button.styles.ts');
    if (existsSync(stylesPath)) {
      const stylesCode = readFileSync(stylesPath, 'utf8');

      if (/:focus-visible|:focus/i.test(stylesCode)) {
        test.details.push('✅ Focus pseudo-classes: Implemented');
        foundFeatures++;
      } else {
        test.details.push('❌ Focus pseudo-classes: Missing');
        test.recommendations.push('Implement :focus-visible pseudo-class for focus indicators');
      }
    }

    test.score = foundFeatures;
    test.expected = focusFeatures.length;
    test.passed = foundFeatures >= 3; // Minimum viable focus management

  } catch (error) {
    test.passed = false;
    test.details.push(`❌ Error testing focus management: ${error}`);
  }

  return test;
}

/**
 * Run comprehensive WCAG compliance analysis
 */
export async function runWCAGCompliance(): Promise<ComplianceReport> {
  console.log('🔍 Running WCAG 2.1 AA Compliance Analysis...\n');

  const tests = [
    testColorContrast(),
    testKeyboardNavigation(),
    testSemanticHTML(),
    testTouchTargets(),
    testFocusManagement(),
  ];

  const passedTests = tests.filter(test => test.passed).length;
  const totalTests = tests.length;
  const overallScore = Math.round((passedTests / totalTests) * 100);

  // Calculate category scores
  const summary = {
    colorContrast: tests[0].passed ? 100 : Math.round(((tests[0].score || 0) / (tests[0].expected || 1)) * 100),
    keyboardNav: tests[1].passed ? 100 : Math.round(((tests[1].score || 0) / (tests[1].expected || 1)) * 100),
    semanticHTML: tests[2].passed ? 100 : Math.round(((tests[2].score || 0) / (tests[2].expected || 1)) * 100),
    touchTargets: tests[3].passed ? 100 : Math.round(((tests[3].score || 0) / (tests[3].expected || 1)) * 100),
    focusManagement: tests[4].passed ? 100 : Math.round(((tests[4].score || 0) / (tests[4].expected || 1)) * 100),
  };

  // Level AA compliance requires passing all A and AA level tests
  const levelAATests = tests.filter(test => test.level === 'A' || test.level === 'AA');
  const levelAACompliant = levelAATests.every(test => test.passed);

  // Generate recommendations
  const recommendations: string[] = [];

  for (const test of tests) {
    if (!test.passed && test.recommendations.length > 0) {
      recommendations.push(`${test.criterion}:`);
      recommendations.push(...test.recommendations.map(rec => `  • ${rec}`));
    }
  }

  if (levelAACompliant) {
    recommendations.unshift('🎉 All WCAG 2.1 AA requirements met!');
  } else {
    recommendations.unshift('⚠️ WCAG 2.1 AA compliance issues found - see details below');
  }

  return {
    timestamp: new Date().toISOString(),
    overallScore,
    passedTests,
    totalTests,
    levelAACompliant,
    tests,
    summary,
    recommendations
  };
}

/**
 * Display compliance report
 */
export function displayComplianceReport(report: ComplianceReport): void {
  console.log('\n🎯 WCAG 2.1 AA Compliance Report');
  console.log('=================================\n');

  console.log(`📊 Overall Score: ${report.overallScore}%`);
  console.log(`✅ Passed Tests: ${report.passedTests}/${report.totalTests}`);
  console.log(`🏆 WCAG 2.1 AA Compliant: ${report.levelAACompliant ? '✅' : '❌'}\n`);

  // Category breakdown
  console.log('📋 Category Scores:');
  console.log(`   Color Contrast: ${report.summary.colorContrast}%`);
  console.log(`   Keyboard Navigation: ${report.summary.keyboardNav}%`);
  console.log(`   Semantic HTML: ${report.summary.semanticHTML}%`);
  console.log(`   Touch Targets: ${report.summary.touchTargets}%`);
  console.log(`   Focus Management: ${report.summary.focusManagement}%\n`);

  // Detailed results
  for (const test of report.tests) {
    const status = test.passed ? '✅' : '❌';
    console.log(`${status} ${test.criterion} (Level ${test.level})`);
    console.log(`   ${test.description}`);

    if (test.score !== undefined && test.expected !== undefined) {
      console.log(`   Score: ${test.score}/${test.expected}`);
    }

    if (test.details.length > 0) {
      test.details.forEach(detail => console.log(`   ${detail}`));
    }

    console.log('');
  }

  // Recommendations
  if (report.recommendations.length > 0) {
    console.log('💡 Recommendations:');
    report.recommendations.forEach(rec => console.log(`${rec}`));
    console.log('');
  }
}

/**
 * CLI interface for running WCAG compliance tests
 */
export async function runComplianceTests(): Promise<void> {
  try {
    const report = await runWCAGCompliance();
    displayComplianceReport(report);

    // Save detailed report
    const reportPath = resolve('wcag-compliance-report.json');
    writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`📄 Detailed report saved to: ${reportPath}`);

    // Exit with appropriate code
    process.exit(report.levelAACompliant ? 0 : 1);

  } catch (error) {
    console.error('❌ WCAG compliance test failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runComplianceTests();
}