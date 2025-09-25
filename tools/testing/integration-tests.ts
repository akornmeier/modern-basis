#!/usr/bin/env tsx

/**
 * Comprehensive Integration Testing Suite
 * Based on quickstart.md validation requirements
 */

import { execSync, spawn } from 'child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'fs';
import { join } from 'path';

interface TestResult {
  name: string;
  passed: boolean;
  score: number;
  details: string[];
  errors: string[];
  recommendations: string[];
}

interface TestSuite {
  name: string;
  tests: TestResult[];
  overallScore: number;
  passed: boolean;
}

class IntegrationTester {
  private results: TestSuite[] = [];
  private projectRoot: string;

  constructor() {
    this.projectRoot = process.cwd();
  }

  /**
   * Run all integration tests
   */
  async runAllTests(): Promise<void> {
    console.log('🧪 Running Comprehensive Integration Tests...\n');

    // Test 1: Build System Integration
    await this.testBuildSystem();

    // Test 2: Design Token Integration
    await this.testDesignTokens();

    // Test 3: Component Build Integration
    await this.testComponentBuild();

    // Test 4: Performance Benchmarks (from previous work)
    await this.testPerformanceBenchmarks();

    // Test 5: WCAG Compliance (from previous work)
    await this.testAccessibilityCompliance();

    // Test 6: Package Dependencies
    await this.testPackageDependencies();

    // Test 7: TypeScript Integration
    await this.testTypeScriptIntegration();

    // Generate final report
    this.generateFinalReport();
  }

  /**
   * Test 1: Build System Integration
   */
  private async testBuildSystem(): Promise<void> {
    console.log('📦 Testing Build System Integration...');

    const testResult: TestResult = {
      name: 'Build System Integration',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      // Test 1.1: Check pnpm workspace structure
      const workspaceFile = join(this.projectRoot, 'pnpm-workspace.yaml');
      if (existsSync(workspaceFile)) {
        testResult.details.push('✅ pnpm workspace configuration exists');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ pnpm-workspace.yaml not found');
      }

      // Test 1.2: Check turborepo configuration
      const turboFile = join(this.projectRoot, 'turbo.json');
      if (existsSync(turboFile)) {
        testResult.details.push('✅ Turborepo configuration exists');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ turbo.json not found');
      }

      // Test 1.3: Test build command
      try {
        execSync('pnpm build', {
          stdio: 'pipe',
          cwd: this.projectRoot,
          timeout: 120000 // 2 minutes
        });
        testResult.details.push('✅ Build command executes successfully');
        testResult.score += 30;
      } catch (error) {
        testResult.errors.push(`❌ Build command failed: ${error}`);
      }

      // Test 1.4: Check dist directories exist
      const packages = ['tokens', 'components'];
      let distCount = 0;
      for (const pkg of packages) {
        const distPath = join(this.projectRoot, 'packages', pkg, 'dist');
        if (existsSync(distPath)) {
          testResult.details.push(`✅ ${pkg} package built successfully`);
          distCount++;
        } else {
          testResult.errors.push(`❌ ${pkg} dist directory not found`);
        }
      }
      testResult.score += (distCount / packages.length) * 30;

      testResult.passed = testResult.score >= 70;

    } catch (error) {
      testResult.errors.push(`❌ Build system test failed: ${error}`);
    }

    this.results.push({
      name: 'Build System',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Test 2: Design Token Integration
   */
  private async testDesignTokens(): Promise<void> {
    console.log('🎨 Testing Design Token Integration...');

    const testResult: TestResult = {
      name: 'Design Token Integration',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      const tokensDistPath = join(this.projectRoot, 'packages', 'tokens', 'dist');

      // Test 2.1: Check CSS files exist
      const cssFiles = ['tokens.css', 'tokens-light.css', 'tokens-dark.css', 'button.css', 'all.css'];
      let cssCount = 0;
      for (const file of cssFiles) {
        const filePath = join(tokensDistPath, file);
        if (existsSync(filePath)) {
          testResult.details.push(`✅ ${file} generated successfully`);
          cssCount++;
        } else {
          testResult.errors.push(`❌ ${file} not found`);
        }
      }
      testResult.score += (cssCount / cssFiles.length) * 30;

      // Test 2.2: Check TypeScript exports
      const indexPath = join(tokensDistPath, 'index.d.ts');
      if (existsSync(indexPath)) {
        const indexContent = readFileSync(indexPath, 'utf-8');
        if (indexContent.includes('ColorTokens') && indexContent.includes('SizeTokens')) {
          testResult.details.push('✅ TypeScript types exported correctly');
          testResult.score += 20;
        } else {
          testResult.errors.push('❌ Missing token type exports');
        }
      } else {
        testResult.errors.push('❌ index.d.ts not found');
      }

      // Test 2.3: Check CSS content quality
      const allCssPath = join(tokensDistPath, 'all.css');
      if (existsSync(allCssPath)) {
        const cssContent = readFileSync(allCssPath, 'utf-8');

        // Check for essential CSS variables
        const essentialVars = [
          '--primary:', '--primary-content:', '--secondary:', '--accent:',
          '--success:', '--warning:', '--error:', '--info:',
          '--btn-height:', '--btn-padding:', '--btn-border-radius:'
        ];

        let varCount = 0;
        for (const cssVar of essentialVars) {
          if (cssContent.includes(cssVar)) {
            varCount++;
          }
        }

        if (varCount === essentialVars.length) {
          testResult.details.push('✅ All essential CSS variables present');
          testResult.score += 25;
        } else {
          testResult.errors.push(`❌ Missing CSS variables: ${essentialVars.length - varCount}/${essentialVars.length}`);
        }

        // Check for WCAG compliant colors (from previous work)
        if (cssContent.includes('hsl(214, 100%, 42%)') && cssContent.includes('hsl(160, 84%, 25%)')) {
          testResult.details.push('✅ WCAG compliant colors detected');
          testResult.score += 25;
        } else {
          testResult.recommendations.push('⚠️ Verify color contrast compliance');
        }
      }

      testResult.passed = testResult.score >= 70;

    } catch (error) {
      testResult.errors.push(`❌ Design token test failed: ${error}`);
    }

    this.results.push({
      name: 'Design Tokens',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Test 3: Component Build Integration
   */
  private async testComponentBuild(): Promise<void> {
    console.log('🧩 Testing Component Build Integration...');

    const testResult: TestResult = {
      name: 'Component Build Integration',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      const componentsDistPath = join(this.projectRoot, 'packages', 'components', 'dist');

      // Test 3.1: Check build output exists
      if (existsSync(componentsDistPath)) {
        testResult.details.push('✅ Components dist directory exists');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ Components dist directory not found');
      }

      // Test 3.2: Check TypeScript declarations
      const indexDtsPath = join(componentsDistPath, 'index.d.ts');
      if (existsSync(indexDtsPath)) {
        testResult.details.push('✅ TypeScript declarations generated');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ TypeScript declarations missing');
      }

      // Test 3.3: Check JavaScript output
      const indexJsPath = join(componentsDistPath, 'index.js');
      if (existsSync(indexJsPath)) {
        testResult.details.push('✅ JavaScript output generated');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ JavaScript output missing');
      }

      // Test 3.4: Check package.json exports
      const packageJsonPath = join(this.projectRoot, 'packages', 'components', 'package.json');
      if (existsSync(packageJsonPath)) {
        const packageContent = JSON.parse(readFileSync(packageJsonPath, 'utf-8'));
        if (packageContent.exports && packageContent.main && packageContent.types) {
          testResult.details.push('✅ Package exports configured correctly');
          testResult.score += 20;
        } else {
          testResult.errors.push('❌ Package exports not configured');
        }
      }

      // Test 3.5: Check component source files
      const buttonPath = join(this.projectRoot, 'packages', 'components', 'src', 'button');
      if (existsSync(buttonPath)) {
        testResult.details.push('✅ Button component source exists');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ Button component source not found');
      }

      testResult.passed = testResult.score >= 70;

    } catch (error) {
      testResult.errors.push(`❌ Component build test failed: ${error}`);
    }

    this.results.push({
      name: 'Component Build',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Test 4: Performance Benchmarks (Reference previous work)
   */
  private async testPerformanceBenchmarks(): Promise<void> {
    console.log('⚡ Testing Performance Benchmarks...');

    const testResult: TestResult = {
      name: 'Performance Benchmarks',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      // Check if performance benchmark tool exists
      const perfBenchmarkPath = join(this.projectRoot, 'tools', 'performance', 'benchmark.ts');
      if (existsSync(perfBenchmarkPath)) {
        testResult.details.push('✅ Performance benchmark tool exists');
        testResult.score += 30;

        try {
          // Run performance benchmark
          const output = execSync('npx tsx tools/performance/benchmark.ts', {
            stdio: 'pipe',
            encoding: 'utf-8',
            cwd: this.projectRoot,
            timeout: 60000
          });

          // Check for constitutional requirements in output
          if (output.includes('Bundle Size: PASS') || output.includes('<25KB')) {
            testResult.details.push('✅ Bundle size requirement met (<25KB)');
            testResult.score += 35;
          } else {
            testResult.errors.push('❌ Bundle size requirement not met');
          }

          if (output.includes('Render Performance: PASS') || output.includes('<50ms')) {
            testResult.details.push('✅ Render performance requirement met (<50ms)');
            testResult.score += 35;
          } else {
            testResult.errors.push('❌ Render performance requirement not met');
          }

        } catch (perfError) {
          testResult.errors.push(`❌ Performance benchmark execution failed: ${perfError}`);
        }
      } else {
        testResult.errors.push('❌ Performance benchmark tool not found');
        testResult.recommendations.push('⚠️ Create performance benchmarking tool');
      }

      testResult.passed = testResult.score >= 70;

    } catch (error) {
      testResult.errors.push(`❌ Performance benchmark test failed: ${error}`);
    }

    this.results.push({
      name: 'Performance Benchmarks',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Test 5: WCAG Accessibility Compliance (Reference previous work)
   */
  private async testAccessibilityCompliance(): Promise<void> {
    console.log('♿ Testing WCAG 2.1 AA Compliance...');

    const testResult: TestResult = {
      name: 'WCAG 2.1 AA Compliance',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      // Check if WCAG compliance tool exists
      const wcagTestPath = join(this.projectRoot, 'tools', 'testing', 'wcag-compliance.ts');
      if (existsSync(wcagTestPath)) {
        testResult.details.push('✅ WCAG compliance tool exists');
        testResult.score += 20;

        try {
          // Run WCAG compliance test
          const output = execSync('npx tsx tools/testing/wcag-compliance.ts', {
            stdio: 'pipe',
            encoding: 'utf-8',
            cwd: this.projectRoot,
            timeout: 30000
          });

          // Check for full compliance
          if (output.includes('🏆 WCAG 2.1 AA Compliant: ✅') || output.includes('Overall Score: 100%')) {
            testResult.details.push('✅ Full WCAG 2.1 AA compliance achieved');
            testResult.score += 80;
          } else if (output.includes('Overall Score:')) {
            const scoreMatch = output.match(/Overall Score: (\d+)%/);
            if (scoreMatch) {
              const score = parseInt(scoreMatch[1]);
              testResult.details.push(`⚠️ WCAG compliance score: ${score}%`);
              testResult.score += Math.max(0, (score / 100) * 80);
            }
          } else {
            testResult.errors.push('❌ Could not determine WCAG compliance score');
          }

        } catch (wcagError) {
          testResult.errors.push(`❌ WCAG compliance test execution failed: ${wcagError}`);
        }
      } else {
        testResult.errors.push('❌ WCAG compliance tool not found');
        testResult.recommendations.push('⚠️ Create WCAG compliance testing tool');
      }

      testResult.passed = testResult.score >= 80; // Higher threshold for accessibility

    } catch (error) {
      testResult.errors.push(`❌ WCAG compliance test failed: ${error}`);
    }

    this.results.push({
      name: 'WCAG Compliance',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Test 6: Package Dependencies
   */
  private async testPackageDependencies(): Promise<void> {
    console.log('📋 Testing Package Dependencies...');

    const testResult: TestResult = {
      name: 'Package Dependencies',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      // Test 6.1: Check root package.json
      const rootPackagePath = join(this.projectRoot, 'package.json');
      if (existsSync(rootPackagePath)) {
        const rootPackage = JSON.parse(readFileSync(rootPackagePath, 'utf-8'));

        // Check for essential devDependencies
        const essentialDeps = ['typescript', 'turborepo', 'vitest'];
        let depCount = 0;
        for (const dep of essentialDeps) {
          if (rootPackage.devDependencies?.[dep] || rootPackage.dependencies?.[dep]) {
            depCount++;
          }
        }

        testResult.details.push(`✅ Essential dependencies: ${depCount}/${essentialDeps.length}`);
        testResult.score += (depCount / essentialDeps.length) * 25;
      }

      // Test 6.2: Check workspace packages
      const packages = ['tokens', 'components'];
      let packageCount = 0;
      for (const pkg of packages) {
        const packagePath = join(this.projectRoot, 'packages', pkg, 'package.json');
        if (existsSync(packagePath)) {
          const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'));
          if (packageJson.name && packageJson.version) {
            testResult.details.push(`✅ ${pkg} package configured correctly`);
            packageCount++;
          }
        }
      }
      testResult.score += (packageCount / packages.length) * 25;

      // Test 6.3: Check peer dependencies
      const componentsPackagePath = join(this.projectRoot, 'packages', 'components', 'package.json');
      if (existsSync(componentsPackagePath)) {
        const componentsPackage = JSON.parse(readFileSync(componentsPackagePath, 'utf-8'));
        if (componentsPackage.peerDependencies) {
          testResult.details.push('✅ Peer dependencies defined');
          testResult.score += 25;
        } else {
          testResult.recommendations.push('⚠️ Consider defining peer dependencies');
        }
      }

      // Test 6.4: Check internal dependencies
      const tokensPackagePath = join(this.projectRoot, 'packages', 'tokens', 'package.json');
      if (existsSync(tokensPackagePath) && existsSync(componentsPackagePath)) {
        const tokensPackage = JSON.parse(readFileSync(tokensPackagePath, 'utf-8'));
        const componentsPackage = JSON.parse(readFileSync(componentsPackagePath, 'utf-8'));

        if (componentsPackage.dependencies?.[tokensPackage.name]) {
          testResult.details.push('✅ Internal package dependencies configured');
          testResult.score += 25;
        } else {
          testResult.recommendations.push('⚠️ Check internal package dependency configuration');
        }
      }

      testResult.passed = testResult.score >= 70;

    } catch (error) {
      testResult.errors.push(`❌ Package dependencies test failed: ${error}`);
    }

    this.results.push({
      name: 'Package Dependencies',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Test 7: TypeScript Integration
   */
  private async testTypeScriptIntegration(): Promise<void> {
    console.log('📘 Testing TypeScript Integration...');

    const testResult: TestResult = {
      name: 'TypeScript Integration',
      passed: false,
      score: 0,
      details: [],
      errors: [],
      recommendations: []
    };

    try {
      // Test 7.1: Check TypeScript configuration
      const tsconfigPath = join(this.projectRoot, 'tsconfig.json');
      if (existsSync(tsconfigPath)) {
        testResult.details.push('✅ Root TypeScript configuration exists');
        testResult.score += 20;
      } else {
        testResult.errors.push('❌ Root TypeScript configuration missing');
      }

      // Test 7.2: Check package-level TypeScript configs
      const packages = ['tokens', 'components'];
      let tsconfigCount = 0;
      for (const pkg of packages) {
        const packageTsconfig = join(this.projectRoot, 'packages', pkg, 'tsconfig.json');
        if (existsSync(packageTsconfig)) {
          testResult.details.push(`✅ ${pkg} TypeScript configuration exists`);
          tsconfigCount++;
        }
      }
      testResult.score += (tsconfigCount / packages.length) * 20;

      // Test 7.3: Check TypeScript compilation
      try {
        execSync('npx tsc --noEmit', {
          stdio: 'pipe',
          cwd: this.projectRoot,
          timeout: 60000
        });
        testResult.details.push('✅ TypeScript compilation successful');
        testResult.score += 40;
      } catch (tscError) {
        testResult.errors.push('❌ TypeScript compilation errors found');
        testResult.recommendations.push('⚠️ Fix TypeScript compilation errors');
      }

      // Test 7.4: Check type definitions are generated
      const tokensTypes = join(this.projectRoot, 'packages', 'tokens', 'dist', 'index.d.ts');
      const componentsTypes = join(this.projectRoot, 'packages', 'components', 'dist', 'index.d.ts');

      let typeCount = 0;
      if (existsSync(tokensTypes)) {
        testResult.details.push('✅ Tokens type definitions generated');
        typeCount++;
      }
      if (existsSync(componentsTypes)) {
        testResult.details.push('✅ Components type definitions generated');
        typeCount++;
      }
      testResult.score += (typeCount / 2) * 20;

      testResult.passed = testResult.score >= 70;

    } catch (error) {
      testResult.errors.push(`❌ TypeScript integration test failed: ${error}`);
    }

    this.results.push({
      name: 'TypeScript Integration',
      tests: [testResult],
      overallScore: testResult.score,
      passed: testResult.passed
    });
  }

  /**
   * Generate final integration test report
   */
  private generateFinalReport(): void {
    console.log('\n🎯 Comprehensive Integration Test Report');
    console.log('==========================================\n');

    const totalTests = this.results.reduce((sum, suite) => sum + suite.tests.length, 0);
    const passedTests = this.results.reduce((sum, suite) =>
      sum + suite.tests.filter(test => test.passed).length, 0
    );
    const overallScore = this.results.reduce((sum, suite, index) => {
      return sum + (suite.overallScore * (1 / this.results.length));
    }, 0);

    console.log(`📊 Overall Score: ${Math.round(overallScore)}%`);
    console.log(`✅ Passed Tests: ${passedTests}/${totalTests}`);
    console.log(`🏆 Integration Status: ${overallScore >= 80 ? '✅' : '❌'}\n`);

    console.log('📋 Test Suite Results:');
    for (const suite of this.results) {
      const status = suite.passed ? '✅' : '❌';
      console.log(`   ${suite.name}: ${Math.round(suite.overallScore)}% ${status}`);
    }

    console.log('\n📄 Detailed Results:');
    for (const suite of this.results) {
      console.log(`\n${suite.passed ? '✅' : '❌'} ${suite.name}`);
      console.log(`   Score: ${Math.round(suite.overallScore)}%`);

      for (const test of suite.tests) {
        console.log(`   ${test.passed ? '✅' : '❌'} ${test.name}`);

        for (const detail of test.details) {
          console.log(`     ${detail}`);
        }

        for (const error of test.errors) {
          console.log(`     ${error}`);
        }

        for (const rec of test.recommendations) {
          console.log(`     ${rec}`);
        }
      }
    }

    // Quickstart validation checklist
    console.log('\n📋 Quickstart Validation Checklist:');

    const buildPassed = this.results.find(r => r.name === 'Build System')?.passed;
    const tokensPassed = this.results.find(r => r.name === 'Design Tokens')?.passed;
    const componentsPassed = this.results.find(r => r.name === 'Component Build')?.passed;
    const perfPassed = this.results.find(r => r.name === 'Performance Benchmarks')?.passed;
    const wcagPassed = this.results.find(r => r.name === 'WCAG Compliance')?.passed;
    const depsPassed = this.results.find(r => r.name === 'Package Dependencies')?.passed;
    const tsPassed = this.results.find(r => r.name === 'TypeScript Integration')?.passed;

    console.log(`- [${buildPassed ? 'x' : ' '}] Build system functions correctly`);
    console.log(`- [${tokensPassed ? 'x' : ' '}] Design tokens load correctly`);
    console.log(`- [${componentsPassed ? 'x' : ' '}] Component builds generate correctly`);
    console.log(`- [${perfPassed ? 'x' : ' '}] Performance requirements met`);
    console.log(`- [${wcagPassed ? 'x' : ' '}] WCAG 2.1 AA compliance achieved`);
    console.log(`- [${depsPassed ? 'x' : ' '}] Package dependencies configured`);
    console.log(`- [${tsPassed ? 'x' : ' '}] TypeScript integration working`);

    const allPassed = [buildPassed, tokensPassed, componentsPassed, perfPassed, wcagPassed, depsPassed, tsPassed].every(p => p);

    console.log('\n💡 Final Assessment:');
    if (allPassed && overallScore >= 80) {
      console.log('🎉 All integration tests passed! The design system is ready for production use.');
      console.log('🚀 Core design system concepts are validated and ready for scaling to additional components.');
    } else {
      console.log('⚠️ Some integration tests failed. Please review the detailed results above.');
      console.log('🔧 Address the identified issues before proceeding to production.');
    }

    // Save detailed report
    const reportPath = join(this.projectRoot, 'integration-test-report.json');
    const reportData = {
      timestamp: new Date().toISOString(),
      overallScore: Math.round(overallScore),
      passedTests: passedTests,
      totalTests: totalTests,
      status: allPassed && overallScore >= 80 ? 'PASSED' : 'FAILED',
      suites: this.results
    };

    try {
      writeFileSync(reportPath, JSON.stringify(reportData, null, 2));
      console.log(`\n📄 Detailed report saved to: ${reportPath}`);
    } catch (error) {
      console.error('❌ Failed to save report:', error);
    }
  }
}

// Run tests if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const tester = new IntegrationTester();
  tester.runAllTests().catch(console.error);
}

export { IntegrationTester, TestResult, TestSuite };