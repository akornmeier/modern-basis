# Theme Controller Component

A Modern Basis abstraction of [DaisyUI's theme-controller](https://daisyui.com/components/theme-controller/) component. Provides type-safe theme switching restricted to our design system tokens.

## Features

- **Type-Safe**: Only allows values from our design system (`modern-light`, `modern-dark`, `modern-high-contrast`)
- **Multiple Controller Types**: Supports radio, checkbox, toggle, and dropdown presentations
- **DaisyUI Integration**: Uses DaisyUI's CSS classes for styling
- **Persistent**: Saves theme selection to localStorage
- **Accessible**: Follows WCAG guidelines with proper ARIA attributes
- **System Preference**: Respects OS dark/light mode settings

## Usage

### Basic Usage (Radio Controller)

```html
<theme-switcher
  type="radio"
  available-themes="modern-light,modern-dark,modern-high-contrast"
  default-theme="modern-light"
  show-labels
  show-icons
></theme-switcher>
```

### Checkbox Controller (2 themes)

For toggling between exactly 2 themes using a checkbox/swap interface:

```html
<theme-switcher
  type="checkbox"
  available-themes="modern-light,modern-dark"
  default-theme="modern-light"
  show-labels
  show-icons
></theme-switcher>
```

### Toggle Controller (2 themes)

For toggling between exactly 2 themes using a toggle switch:

```html
<theme-switcher
  type="toggle"
  available-themes="modern-light,modern-dark"
  default-theme="modern-light"
  show-labels
></theme-switcher>
```

### Dropdown Controller

For a compact dropdown menu (ideal for many themes or limited space):

```html
<theme-switcher
  type="dropdown"
  available-themes="modern-light,modern-dark,modern-high-contrast"
  default-theme="modern-light"
  show-labels
  show-icons
></theme-switcher>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'radio' \| 'checkbox' \| 'toggle' \| 'dropdown'` | `'radio'` | Controller presentation type |
| `available-themes` | `ThemeId[]` | `['modern-light', 'modern-dark', 'modern-high-contrast']` | Array of available themes (comma-separated string in HTML) |
| `default-theme` | `ThemeId` | `'modern-light'` | Default theme if no saved preference |
| `show-labels` | `boolean` | `true` | Whether to show text labels |
| `show-icons` | `boolean` | `true` | Whether to show theme icons |

## Theme IDs

Only these values are allowed (enforced by TypeScript):

- `modern-light` - Clean, minimal light theme
- `modern-dark` - Reduced eye strain dark theme
- `modern-high-contrast` - Maximum accessibility high contrast theme

## Events

### `theme-change`

Fired when the theme changes:

```typescript
interface ThemeChangeEvent {
  theme: ThemeId;
  source: 'user' | 'system' | 'storage';
}
```

Example:

```javascript
const switcher = document.querySelector('theme-switcher');
switcher.addEventListener('theme-change', (e) => {
  console.log('Theme changed to:', e.detail.theme);
  console.log('Changed by:', e.detail.source);
});
```

## Controller Types

### Radio
- Supports any number of themes
- Uses DaisyUI's `join` classes for grouped buttons
- Best for 2-4 themes

### Checkbox
- **Requires exactly 2 themes**
- Uses DaisyUI's `swap` component
- Best for simple light/dark toggle with animation

### Toggle
- **Requires exactly 2 themes**
- Uses DaisyUI's `toggle` input
- Most compact option for 2 themes

### Dropdown
- Supports any number of themes
- Uses DaisyUI's `dropdown` component
- Best for many themes or limited space

## Framework Integration

### React

```tsx
import '@modern-basis/components';

function App() {
  const handleThemeChange = (e: CustomEvent) => {
    console.log('New theme:', e.detail.theme);
  };

  return (
    <theme-switcher
      type="radio"
      available-themes="modern-light,modern-dark"
      default-theme="modern-light"
      show-labels
      onThemeChange={handleThemeChange}
    />
  );
}
```

### Vue

```vue
<template>
  <theme-switcher
    type="toggle"
    :available-themes="['modern-light', 'modern-dark']"
    default-theme="modern-light"
    show-labels
    @theme-change="handleThemeChange"
  />
</template>

<script setup>
import '@modern-basis/components';

const handleThemeChange = (e) => {
  console.log('New theme:', e.detail.theme);
};
</script>
```

### Angular

```typescript
import { Component } from '@angular/core';
import '@modern-basis/components';

@Component({
  selector: 'app-root',
  template: `
    <theme-switcher
      type="dropdown"
      [available-themes]="availableThemes"
      default-theme="modern-light"
      show-labels
      (theme-change)="handleThemeChange($event)"
    ></theme-switcher>
  `
})
export class AppComponent {
  availableThemes = ['modern-light', 'modern-dark', 'modern-high-contrast'];

  handleThemeChange(event: CustomEvent) {
    console.log('New theme:', event.detail.theme);
  }
}
```

## Design System Compliance

This component enforces type safety by:

1. Only accepting theme IDs from our design system tokens
2. Using TypeScript types to prevent invalid values
3. Providing runtime validation and fallbacks
4. Warning in console when invalid configurations are detected (e.g., checkbox with >2 themes)

## Accessibility

- Full keyboard navigation support
- ARIA labels for screen readers
- High contrast theme for visual impairments
- Focus indicators
- Semantic HTML with proper roles

## DaisyUI Classes Used

- `theme-controller` - Core functionality class
- `btn`, `join`, `join-item` - Button styling
- `swap`, `swap-rotate`, `swap-on`, `swap-off` - Checkbox animations
- `toggle` - Toggle switch styling
- `dropdown`, `dropdown-content`, `menu` - Dropdown menu
- `label-text` - Label styling