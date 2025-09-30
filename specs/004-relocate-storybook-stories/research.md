# Research: Storybook Stories Relocation and Framework Integration

**Feature**: 004-relocate-storybook-stories
**Date**: 2025-09-29
**Status**: Complete

## Overview
Research findings for relocating Storybook stories from centralized package to individual framework packages (components, Angular, Vue) with independent configurations and theme addon support.

---

## 1. Storybook Multi-Package Configuration

### Decision
**Use independent Storybook instances per package** with shared configuration patterns via common theme addon setup.

### Rationale
- Each package has different renderer requirements (web-components vs Angular vs Vue)
- Independent instances allow framework-specific story patterns
- Simpler dependency management per package
- Aligns with clarification: "one Storybook instance runs at a time"

### Implementation Approach
1. Each package gets own `.storybook/` directory with `main.ts` and `preview.ts`
2. Port configuration uses default 6006 (no conflicts since only one runs at a time)
3. Theme addon configuration duplicated but standardized across packages
4. Storybook dependencies installed at package level, not root

### Alternatives Considered
- **Shared Storybook configuration package**: Rejected due to complexity of handling multiple renderers
- **Root-level Storybook with multiple configs**: Rejected due to dependency conflicts between renderers
- **Single Storybook with framework detection**: Rejected as it doesn't align with requirement for independent instances

### References
- Storybook 9.x supports independent configurations per package
- Monorepo best practice: duplicate configuration for clarity over DRY when configs differ

---

## 2. Framework-Specific Story Patterns

### Decision
**Use framework-appropriate renderers** with distinct story syntaxes per package:
- Components package: `@storybook/web-components-vite`
- Angular package: `@storybook/angular`
- Vue package: `@storybook/vue3-vite`

### Rationale
- Each framework has optimal Storybook renderer
- Framework-specific renderers provide better type safety
- Enables framework-specific controls and args patterns
- Stories can demonstrate framework-native features

### Implementation Details

**Components Package (Lit/Web Components)**:
```typescript
// Story uses Lit templates
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/button';

const meta: Meta = {
  title: 'Components/Button',
  component: 'mb-button',
  tags: ['autodocs']
};

export const Primary: StoryObj = {
  render: (args) => html`<mb-button .label=${args.label}></mb-button>`
};
```

**Angular Package**:
```typescript
// Story uses Angular component
import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from '../src/components/button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Angular/Button',
  component: ButtonComponent
};

export const Primary: StoryObj<ButtonComponent> = {
  args: { label: 'Click me' }
};
```

**Vue Package**:
```typescript
// Story uses Vue SFC
import type { Meta, StoryObj } from '@storybook/vue3';
import ButtonComponent from '../src/components/Button.vue';

const meta: Meta<typeof ButtonComponent> = {
  title: 'Vue/Button',
  component: ButtonComponent
};

export const Primary: StoryObj<typeof ButtonComponent> = {
  args: { label: 'Click me' }
};
```

### Alternatives Considered
- **Single web-components renderer for all**: Rejected as Angular/Vue wrappers need framework context
- **MDX-only stories**: Rejected as CSF3 provides better type safety

### References
- Storybook 9.x CSF3 (Component Story Format 3)
- Framework-specific renderer documentation

---

## 3. Theme Addon Integration

### Decision
**Use `@storybook/addon-themes`** with DaisyUI theme list, integrate with existing `theme-change` library for persistence.

### Rationale
- `addon-themes` is official Storybook solution for theme switching
- Works with data-theme attribute (DaisyUI pattern)
- Can be configured identically across all three packages
- Integrates with existing design system theme infrastructure

### Implementation Details

**Preview Configuration (all packages)**:
```typescript
import { withThemeByDataAttribute } from '@storybook/addon-themes';

export const decorators = [
  withThemeByDataAttribute({
    themes: {
      light: 'light',
      dark: 'dark',
      cupcake: 'cupcake',
      // ... other DaisyUI themes from design tokens
    },
    defaultTheme: 'light',
    attributeName: 'data-theme',
  })
];
```

**Theme Persistence**:
- Theme addon handles theme state within Storybook
- Stories that include theme-switcher component can change theme
- Both mechanisms work independently but harmoniously

### Alternatives Considered
- **Custom theme decorator**: Rejected as addon-themes provides better UX
- **theme-change library only**: Rejected as it doesn't integrate with Storybook toolbar
- **CSS class-based themes**: Rejected as design system uses data-theme attribute

### References
- @storybook/addon-themes documentation
- DaisyUI theme system (data-theme attribute)
- Existing theme-change integration in theme-switcher component

---

## 4. Static Build Configuration

### Decision
**Configure static builds for components package only** using standard Storybook build command with optimization.

### Rationale
- Aligns with clarification: "only components package builds static output"
- Static build serves as component documentation
- Angular/Vue packages are development-only tools
- Reduces CI/CD complexity

### Implementation Details

**Components Package.json**:
```json
{
  "scripts": {
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build --output-dir ../../storybook-static",
    "build:docs": "npm run build-storybook"
  }
}
```

**Build Optimization**:
- Use production Vite config
- Enable tree-shaking
- Minify output
- Generate static HTML per story

**Deployment**:
- Build output: `/storybook-static/` at repo root
- Can be deployed to any static host (Netlify, Vercel, GitHub Pages)
- No server-side rendering required

### Alternatives Considered
- **Build all three packages**: Rejected per clarification
- **Chromatic for visual testing**: Deferred to future enhancement
- **Custom documentation generator**: Rejected as Storybook static build sufficient

### References
- Storybook static build documentation
- Vite production build optimization

---

## 5. Story Migration Strategy

### Decision
**Incremental migration with testing after each package** using copy-adapt-test-cleanup pattern.

### Rationale
- Minimizes risk of breaking existing functionality
- Allows validation at each step
- Preserves existing storybook package until migration complete
- Enables rollback if issues discovered

### Migration Steps

**Phase 1: Setup Infrastructure**
1. Add Storybook dependencies to components package
2. Create .storybook/ config in components package
3. Verify empty Storybook runs

**Phase 2: Migrate Components Package Stories**
1. Create stories/ directory in packages/components
2. Copy existing stories from packages/storybook/stories
3. Adapt to web-components renderer syntax
4. Test each story individually
5. Verify theme addon works

**Phase 3: Create Angular Stories**
1. Add Storybook dependencies to angular package
2. Create .storybook/ config with Angular renderer
3. Create Angular-specific stories for each component
4. Test Angular wrapper behavior
5. Verify theme addon consistency

**Phase 4: Create Vue Stories**
1. Add Storybook dependencies to vue package
2. Create .storybook/ config with Vue renderer
3. Create Vue-specific stories for each component
4. Test Vue wrapper behavior
5. Verify theme addon consistency

**Phase 5: Cleanup**
1. Verify all three packages working independently
2. Remove or repurpose packages/storybook
3. Update root documentation
4. Update CI/CD if needed

### Testing Strategy
- Run `pnpm run storybook` in each package
- Visually verify each story renders correctly
- Test theme switching via addon
- Run existing visual regression tests
- Verify static build (components package only)

### Rollback Plan
- Keep packages/storybook until all three packages validated
- Git branching allows easy revert
- No destructive changes until final cleanup phase

### Alternatives Considered
- **Big bang migration**: Rejected due to high risk
- **Automated story transformation**: Rejected as stories need framework-specific adaptations
- **Keep centralized storybook**: Rejected as doesn't meet requirements

### References
- Storybook migration guides
- Monorepo refactoring patterns

---

## Summary of Decisions

| Area | Decision | Key Benefit |
|------|----------|-------------|
| Configuration | Independent per package | Framework-specific renderers |
| Story Patterns | Framework-appropriate syntax | Type safety and native features |
| Theme Addon | @storybook/addon-themes | Official solution, consistent UX |
| Static Builds | Components package only | Focused documentation |
| Migration | Incremental with testing | Low risk, high confidence |

---

## Dependencies Summary

### Components Package
```json
{
  "devDependencies": {
    "@storybook/web-components-vite": "^9.1.8",
    "@storybook/addon-themes": "^9.1.8",
    "@storybook/addon-a11y": "^9.1.8",
    "@storybook/addon-docs": "^9.1.8",
    "storybook": "^9.1.8"
  }
}
```

### Angular Package
```json
{
  "devDependencies": {
    "@storybook/angular": "^9.1.8",
    "@storybook/addon-themes": "^9.1.8",
    "@storybook/addon-a11y": "^9.1.8",
    "storybook": "^9.1.8"
  }
}
```

### Vue Package
```json
{
  "devDependencies": {
    "@storybook/vue3-vite": "^9.1.8",
    "@storybook/addon-themes": "^9.1.8",
    "@storybook/addon-a11y": "^9.1.8",
    "storybook": "^9.1.8"
  }
}
```

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Story syntax incompatibility | Medium | Medium | Incremental testing per package |
| Theme addon conflicts | Low | Medium | Use same configuration pattern |
| Port conflicts | Low | Low | Only one instance runs at a time |
| Build size increase | Low | Low | Monitor bundle sizes |
| Developer confusion | Medium | Low | Clear quickstart documentation |

---

**Status**: ✅ All research complete - Ready for Phase 1 design