# Quickstart Guide: Storybook Stories

**Feature**: 004-relocate-storybook-stories
**Last Updated**: 2025-09-29

## Overview
Quick reference for working with Storybook stories across the Modern Basis design system packages.

---

## Running Storybook

### Components Package (Lit Web Components)

```bash
# Navigate to components package
cd packages/components

# Start Storybook dev server
pnpm storybook

# Server runs on http://localhost:6006
```

### Angular Package

```bash
# Navigate to angular package
cd packages/angular

# Start Storybook dev server
pnpm storybook

# Server runs on http://localhost:6006
```

### Vue Package

```bash
# Navigate to vue package
cd packages/vue

# Start Storybook dev server
pnpm storybook

# Server runs on http://localhost:6006
```

**Note**: Only one Storybook instance can run at a time (they all use port 6006). Stop one before starting another with `Ctrl+C`.

---

## Building Static Documentation

### Components Package Only

```bash
# Navigate to components package
cd packages/components

# Build static Storybook
pnpm build-storybook

# Output location: /storybook-static/ at repo root
```

**Note**: Angular and Vue packages do not support static builds (development only).

---

## Creating New Stories

### Components Package (Web Components)

**File Location**: `packages/components/stories/{component-name}.stories.ts`

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/{component-name}'; // Import component

const meta: Meta = {
  title: 'Components/{ComponentName}',
  component: 'mb-{component-name}',
  tags: ['autodocs'],
  argTypes: {
    // Define component props
    label: {
      control: 'text',
      description: 'Button label text'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'accent']
    }
  }
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: {
    label: 'Click me',
    variant: 'primary'
  },
  render: (args) => html`
    <mb-{component-name}
      .label=${args.label}
      .variant=${args.variant}
    ></mb-{component-name}>
  `
};

export const Secondary: Story = {
  args: {
    ...Primary.args,
    variant: 'secondary'
  }
};
```

### Angular Package

**File Location**: `packages/angular/stories/{component-name}.stories.ts`

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/angular';
import { {ComponentName}Component } from '../src/components/{component-name}.component';

const meta: Meta<{ComponentName}Component> = {
  title: 'Angular/{ComponentName}',
  component: {ComponentName}Component,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary'] }
  }
};

export default meta;
type Story = StoryObj<{ComponentName}Component>;

export const Primary: Story = {
  args: {
    label: 'Click me',
    variant: 'primary'
  }
};

export const Secondary: Story = {
  args: {
    label: 'Click me',
    variant: 'secondary'
  }
};
```

### Vue Package

**File Location**: `packages/vue/stories/{component-name}.stories.ts`

**Template**:
```typescript
import type { Meta, StoryObj } from '@storybook/vue3';
import {ComponentName}Component from '../src/components/{ComponentName}.vue';

const meta: Meta<typeof {ComponentName}Component> = {
  title: 'Vue/{ComponentName}',
  component: {ComponentName}Component,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary'] }
  }
};

export default meta;
type Story = StoryObj<typeof {ComponentName}Component>;

export const Primary: Story = {
  args: {
    label: 'Click me',
    variant: 'primary'
  }
};

export const Secondary: Story = {
  args: {
    label: 'Click me',
    variant: 'secondary'
  }
};
```

---

## Using Theme Switcher

All Storybook instances include the theme addon in the toolbar:

1. Open any Storybook instance
2. Look for the theme icon in the top toolbar
3. Click to see available DaisyUI themes
4. Select a theme to apply it to all stories
5. Theme persists across story navigation

**Available Themes**: light, dark, cupcake, bumblebee, emerald, corporate, synthwave, retro, cyberpunk, valentine, halloween, garden, forest, aqua, lofi, pastel, fantasy, wireframe, black, luxury, dracula, cmyk, autumn, business, acid, lemonade, night, coffee, winter, dim, nord, sunset

---

## Testing Stories

### Visual Testing

```bash
# From any package with Storybook
pnpm test-storybook

# Runs interaction tests defined in play functions
```

### Manual Testing Checklist

For each story:
- [ ] Story renders without errors
- [ ] Controls work as expected
- [ ] Component responds to interaction
- [ ] Theme switching works correctly
- [ ] Accessibility features work (keyboard navigation, screen reader)
- [ ] Responsive behavior (if applicable)

---

## Story Best Practices

### Do's
✅ Use meaningful story names (Primary, Secondary, Disabled, Loading, etc.)
✅ Include all common variants of the component
✅ Add descriptions to argTypes for better documentation
✅ Test accessibility in stories (use @storybook/addon-a11y)
✅ Keep stories focused on single use cases
✅ Use tags: ['autodocs'] for automatic documentation

### Don'ts
❌ Don't duplicate stories across packages unnecessarily
❌ Don't hardcode values that should be controls
❌ Don't skip error and loading states
❌ Don't forget to test theme switching
❌ Don't mix multiple components in one story (use composition instead)

---

## Troubleshooting

### Port 6006 Already in Use
**Problem**: Another Storybook instance is running
**Solution**: Stop the other instance with `Ctrl+C` before starting a new one

### Story Not Appearing
**Problem**: Story file not picked up by Storybook
**Solution**:
1. Check file is in `stories/` directory
2. Check file has `.stories.ts` extension
3. Check glob pattern in `.storybook/main.ts`
4. Restart Storybook dev server

### Component Not Rendering
**Problem**: Component doesn't appear in story
**Solution**:
1. Check import path is correct
2. For web components: ensure component is registered
3. For Angular: check component is in appropriate module
4. For Vue: check component is properly imported

### Theme Not Switching
**Problem**: Theme addon not working
**Solution**:
1. Check `@storybook/addon-themes` is in addons list
2. Check preview.ts has theme decorator configured
3. Check HTML has `data-theme` attribute capability
4. Clear browser cache and restart Storybook

### Build Fails
**Problem**: `pnpm build-storybook` fails
**Solution**:
1. Ensure you're in components package (only one with static build)
2. Check all story files have valid syntax
3. Run `pnpm storybook` first to catch errors in dev mode
4. Check Vite config is valid

---

## File Structure Reference

```
packages/
├── components/
│   ├── stories/
│   │   ├── button.stories.ts
│   │   └── theme-switcher.stories.ts
│   └── .storybook/
│       ├── main.ts
│       └── preview.ts
├── angular/
│   ├── stories/
│   │   ├── button.stories.ts
│   │   └── theme-switcher.stories.ts
│   └── .storybook/
│       ├── main.ts
│       └── preview.ts
└── vue/
    ├── stories/
    │   ├── button.stories.ts
    │   └── theme-switcher.stories.ts
    └── .storybook/
        ├── main.ts
        └── preview.ts
```

---

## Additional Resources

- [Storybook 9.x Documentation](https://storybook.js.org/docs)
- [Component Story Format (CSF3)](https://storybook.js.org/docs/api/csf)
- [Theme Addon Documentation](https://storybook.js.org/addons/@storybook/addon-themes)
- [DaisyUI Themes](https://daisyui.com/docs/themes/)
- Modern Basis Design System: `/packages/components/README.md`

---

**Quick Commands Summary**:

```bash
# Start Storybook (any package)
cd packages/{components|angular|vue}
pnpm storybook

# Build static docs (components only)
cd packages/components
pnpm build-storybook

# Test stories
pnpm test-storybook
```