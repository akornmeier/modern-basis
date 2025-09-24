# Quickstart: Design System Component Validation Platform

## Overview
Quick validation guide for the cross-framework button component implementation. This quickstart validates that the core design system concepts work correctly across Angular and Vue frameworks.

## Prerequisites
- Node.js 20+
- pnpm latest version
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Setup Instructions

### 1. Install Dependencies
```bash
# Clone repository and navigate to project
cd modern-basis

# Install all monorepo dependencies
pnpm install

# Build all packages
pnpm build

# Start development environment
pnpm dev
```

### 2. Launch Storybook
```bash
# Start Storybook for component documentation and testing
pnpm storybook

# Storybook will open at http://localhost:6006
```

## Core Validation Tests

### Test 1: Design Token Integration
**Objective**: Verify DaisyUI token system works correctly

**Steps**:
1. Open Storybook in browser
2. Navigate to "Design Tokens" section
3. Verify all color tokens display correctly:
   - Primary, secondary, accent colors
   - Neutral and base colors  
   - Feedback colors (info, success, warning, error)
4. Check size tokens for button variants (xs, sm, md, lg, xl)
5. Validate radius tokens (selector, field, box)

**Expected Results**:
- All tokens render with correct values
- Color contrast meets WCAG 2.1 AA standards
- Size progression follows logical scale
- Tokens match DaisyUI specification

### Test 2: Button Component - Core Functionality
**Objective**: Validate basic button behavior

**Steps**:
1. Navigate to "Button Component" in Storybook
2. Test each variant:
   - Primary button (default state)
   - Secondary button
   - Accent button
   - Neutral button
3. Verify all sizes render correctly (xs through xl)
4. Test interactive states:
   - Hover (visual feedback)
   - Active (pressed state)
   - Focus (keyboard navigation)
   - Disabled (non-interactive)
   - Loading (loading indicator)

**Expected Results**:
- All variants display with correct styling
- Size variations maintain aspect ratios
- Interactive states provide clear visual feedback
- Disabled state prevents interaction
- Loading state shows appropriate indicator

### Test 3: Angular Integration
**Objective**: Verify button works in Angular application

**Steps**:
1. Navigate to "Angular Integration" story in Storybook
2. Test button in Angular component context:
   - Props binding works correctly
   - Event handlers fire properly
   - Angular change detection updates component
3. Verify Angular-specific features:
   - Form integration (submit buttons)
   - Template-driven and reactive forms
   - Angular Material compatibility (if applicable)

**Expected Results**:
- Button integrates seamlessly with Angular
- All props/inputs work as expected
- Events propagate correctly to parent components
- Form integration functions properly

### Test 4: Vue Integration  
**Objective**: Verify button works in Vue application

**Steps**:
1. Navigate to "Vue Integration" story in Storybook
2. Test button in Vue component context:
   - Props reactivity works correctly
   - Event handlers fire properly  
   - Vue reactivity updates component state
3. Verify Vue-specific features:
   - v-model support (if applicable)
   - Slot content rendering
   - Vue 3 Composition API compatibility

**Expected Results**:
- Button integrates seamlessly with Vue
- All props are reactive
- Events emit correctly to parent components
- Slot content renders properly

### Test 5: Cross-Framework Consistency
**Objective**: Ensure identical behavior across frameworks

**Steps**:
1. Compare Angular and Vue button implementations side-by-side
2. Test identical props in both frameworks:
   - Same variant, size, and state configurations
   - Identical event handling scenarios
3. Verify visual consistency:
   - Same colors, spacing, typography
   - Identical hover/focus/active states
   - Consistent loading animations

**Expected Results**:
- Visual appearance identical across frameworks
- Interaction behavior consistent
- Performance characteristics similar
- Accessibility features work identically

## Accessibility Validation

### Test 6: WCAG 2.1 AA Compliance
**Objective**: Verify accessibility compliance

**Steps**:
1. Use Storybook accessibility addon to run automated tests
2. Test with screen reader (enable browser screen reader):
   - Button announces correctly
   - State changes are announced
   - Loading states communicate properly
3. Keyboard navigation testing:
   - Tab to button focuses correctly
   - Enter/Space activates button
   - Focus indicators are visible
4. Color contrast validation:
   - All text meets 4.5:1 contrast ratio
   - Focus indicators meet contrast requirements

**Expected Results**:
- Zero accessibility violations in automated tests
- Screen reader announces button purpose and state
- Keyboard navigation works without mouse
- All contrast ratios pass WCAG AA standards

## Performance Validation

### Test 7: Performance Benchmarks
**Objective**: Verify performance meets constitutional requirements

**Steps**:
1. Use browser DevTools Performance tab
2. Measure initial render time:
   - Should be < 50ms from props to DOM
3. Check bundle size:
   - Inspect network tab for component bundle
   - Should be < 25KB gzipped
4. Memory usage testing:
   - Create 100 button instances
   - Monitor memory consumption
   - Should be < 1MB total for all instances
5. Interaction responsiveness:
   - Measure click-to-visual-feedback time
   - Should maintain 60fps during interactions

**Expected Results**:
- Initial render: ≤ 50ms
- Bundle size: ≤ 25KB gzipped
- Memory usage: ≤ 1MB for 100 instances
- Smooth 60fps interactions

## Validation Checklist

### Design System Validation
- [ ] Design tokens load correctly
- [ ] DaisyUI compatibility maintained
- [ ] Color system follows semantic naming
- [ ] Size scale is consistent and logical
- [ ] Typography tokens render properly

### Component Functionality
- [ ] All button variants render correctly
- [ ] All size variations display properly
- [ ] Interactive states work as expected
- [ ] Loading state displays correctly
- [ ] Disabled state prevents interaction

### Framework Integration
- [ ] Angular integration works seamlessly
- [ ] Vue integration works seamlessly  
- [ ] Props/attributes bind correctly in both frameworks
- [ ] Event handling works in both frameworks
- [ ] Framework-specific features function properly

### Cross-Framework Consistency
- [ ] Visual appearance identical across frameworks
- [ ] Interaction behavior consistent
- [ ] Event handling patterns equivalent
- [ ] Performance characteristics similar

### Accessibility Compliance
- [ ] Zero automated accessibility violations
- [ ] Screen reader compatibility verified
- [ ] Keyboard navigation functional
- [ ] Color contrast meets WCAG AA standards
- [ ] Focus indicators visible and appropriate

### Performance Requirements
- [ ] Initial render ≤ 50ms
- [ ] Bundle size ≤ 25KB gzipped
- [ ] Memory usage ≤ 1MB per 100 instances
- [ ] Smooth 60fps interactions maintained

## Troubleshooting

### Common Issues
1. **Tokens not loading**: Check that design token package is built and imported
2. **Framework adapter errors**: Verify peer dependencies are installed
3. **Storybook not starting**: Clear node_modules and reinstall dependencies
4. **Performance issues**: Check for memory leaks in event listeners
5. **Accessibility failures**: Review ARIA attributes and semantic HTML structure

### Debug Commands
```bash
# Check package builds
pnpm run build --filter=@modern-basis/*

# Run tests in watch mode
pnpm test --watch

# Analyze bundle size
pnpm run analyze

# Run accessibility tests
pnpm run test:a11y

# Performance profiling
pnpm run profile
```

## Success Criteria
This quickstart validation passes when:
- All 7 test scenarios complete successfully
- All checklist items are verified
- Zero critical accessibility violations
- Performance benchmarks meet constitutional requirements
- Cross-framework consistency is maintained

The successful completion of this quickstart demonstrates that the core design system concepts are validated and ready for scaling to additional components.