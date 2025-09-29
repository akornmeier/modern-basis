# Theme Switcher Component - Quickstart Guide

**Feature**: Theme Switcher Component | **Created**: 2025-09-29 | **Input**: [spec.md](spec.md)

## Overview

The Theme Switcher Component is a Lit web component that enables Modern Basis design system users to switch between light, dark, and high-contrast themes. It integrates seamlessly with DaisyUI theming infrastructure and provides excellent accessibility support.

## Quick Integration

### 1. Installation

```bash
# Install the component package (once published)
npm install @modern-basis/components

# Or use from CDN
<script type="module" src="https://unpkg.com/@modern-basis/components/dist/theme-switcher.js"></script>
```

### 2. Basic Usage

```html
<!-- Simple theme switcher with defaults -->
<modern-theme-switcher></modern-theme-switcher>

<!-- Customized theme switcher -->
<modern-theme-switcher
  available-themes="modern-light,modern-dark"
  default-theme="modern-dark"
  class="my-theme-switcher"
></modern-theme-switcher>
```

### 3. Framework Integration

#### Vanilla HTML/JavaScript
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://unpkg.com/@modern-basis/tokens/dist/daisyui-themes.css">
</head>
<body>
  <modern-theme-switcher></modern-theme-switcher>

  <script type="module">
    const switcher = document.querySelector('modern-theme-switcher');

    // Listen for theme changes
    switcher.addEventListener('theme-changed', (event) => {
      console.log('Theme changed to:', event.detail.newTheme);
    });

    // Programmatically change theme
    await switcher.setTheme('modern-dark');
  </script>
</body>
</html>
```

#### React Integration
```jsx
import '@modern-basis/components/dist/theme-switcher.js';
import '@modern-basis/tokens/dist/daisyui-themes.css';

function MyApp() {
  const handleThemeChange = (event) => {
    console.log('Theme changed to:', event.detail.newTheme);
  };

  return (
    <div>
      <modern-theme-switcher
        onTheme-changed={handleThemeChange}
        available-themes="modern-light,modern-dark,modern-high-contrast"
        default-theme="modern-light"
      />

      {/* Your DaisyUI styled content */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-primary">Hello Modern Basis!</h2>
          <p className="text-base-content">This content will theme automatically.</p>
        </div>
      </div>
    </div>
  );
}
```

#### Vue Integration
```vue
<template>
  <div>
    <modern-theme-switcher
      :available-themes="availableThemes"
      default-theme="modern-light"
      @theme-changed="handleThemeChange"
    />

    <!-- Your DaisyUI styled content -->
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title text-primary">Hello Modern Basis!</h2>
        <p class="text-base-content">This content will theme automatically.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@modern-basis/components/dist/theme-switcher.js';
import '@modern-basis/tokens/dist/daisyui-themes.css';

const availableThemes = ['modern-light', 'modern-dark', 'modern-high-contrast'];

const handleThemeChange = (event) => {
  console.log('Theme changed to:', event.detail.newTheme);
};
</script>
```

#### Angular Integration
```typescript
// app.component.ts
import { Component } from '@angular/core';
import '@modern-basis/components/dist/theme-switcher.js';

@Component({
  selector: 'app-root',
  template: `
    <modern-theme-switcher
      [available-themes]="availableThemes"
      default-theme="modern-light"
      (theme-changed)="onThemeChange($event)"
    ></modern-theme-switcher>

    <!-- Your DaisyUI styled content -->
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title text-primary">Hello Modern Basis!</h2>
        <p class="text-base-content">This content will theme automatically.</p>
      </div>
    </div>
  `,
  styles: [`@import '@modern-basis/tokens/dist/daisyui-themes.css';`]
})
export class AppComponent {
  availableThemes = ['modern-light', 'modern-dark', 'modern-high-contrast'];

  onThemeChange(event: CustomEvent) {
    console.log('Theme changed to:', event.detail.newTheme);
  }
}
```

## Configuration Options

### Component Attributes

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `available-themes` | string | `"modern-light,modern-dark,modern-high-contrast"` | Comma-separated list of available themes |
| `default-theme` | string | `"modern-light"` | Default theme when no preference is set |
| `enable-persistence` | boolean | `true` | Whether to persist theme selection in localStorage |
| `respect-system-preference` | boolean | `true` | Whether to respect system color scheme preference |
| `disabled` | boolean | `false` | Whether the component is disabled |
| `class` | string | `""` | Additional CSS classes to apply |

### Custom Labels and Icons

```html
<modern-theme-switcher id="custom-switcher"></modern-theme-switcher>

<script>
  const switcher = document.getElementById('custom-switcher');

  // Set custom labels (useful for internationalization)
  switcher.themeLabels = {
    'modern-light': 'Light Mode',
    'modern-dark': 'Dark Mode',
    'modern-high-contrast': 'High Contrast'
  };

  // Set custom icons
  switcher.themeIcons = {
    'modern-light': '🌞',
    'modern-dark': '🌙',
    'modern-high-contrast': '⚫'
  };
</script>
```

## Events

### Theme Changed Event
```javascript
switcher.addEventListener('theme-changed', (event) => {
  console.log('Previous theme:', event.detail.previousTheme);
  console.log('New theme:', event.detail.newTheme);
  console.log('Change source:', event.detail.source); // 'user-selection' | 'system-preference' | 'default'
  console.log('Timestamp:', event.detail.timestamp);
});
```

### Initialization Event
```javascript
switcher.addEventListener('theme-initialized', (event) => {
  console.log('Initial theme:', event.detail.initialTheme);
  console.log('Available themes:', event.detail.availableThemes);
  console.log('Source:', event.detail.source);
});
```

### Error Event
```javascript
switcher.addEventListener('theme-error', (event) => {
  console.error('Theme error:', event.detail.error);
  console.error('Context:', event.detail.context);
});
```

## Programmatic API

### Methods

```javascript
const switcher = document.querySelector('modern-theme-switcher');

// Get current theme
const currentTheme = switcher.getCurrentTheme();

// Set theme programmatically
await switcher.setTheme('modern-dark', 'user-selection');

// Reset to default/system preference
await switcher.resetToDefault();

// Get available themes with metadata
const themes = switcher.getAvailableThemes();

// Check browser support
if (switcher.isSupported()) {
  // Theme switching is supported
}

// Force re-initialization
await switcher.reinitialize();
```

### Properties

```javascript
// Read-only status properties
console.log(switcher.status); // 'loading' | 'ready' | 'error'
console.log(switcher.error);  // Error | null
```

## Styling

### CSS Custom Properties

The component respects DaisyUI CSS custom properties and can be styled with standard CSS:

```css
modern-theme-switcher {
  /* Position the component */
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;

  /* Style the internal elements */
  --theme-switcher-bg: var(--base-100);
  --theme-switcher-border: var(--base-300);
  --theme-switcher-text: var(--base-content);
}

/* Style the dropdown */
modern-theme-switcher::part(selector) {
  border-radius: var(--radius-field);
  background: var(--base-100);
  border: 1px solid var(--base-300);
  color: var(--base-content);
}

/* Style individual options */
modern-theme-switcher::part(option) {
  padding: 0.5rem 1rem;
  background: var(--base-100);
  color: var(--base-content);
}

modern-theme-switcher::part(option):hover {
  background: var(--base-200);
}
```

### DaisyUI Integration

The component works seamlessly with DaisyUI components:

```html
<!-- Theme switcher in a navbar -->
<div class="navbar bg-base-100">
  <div class="navbar-start">
    <a class="btn btn-ghost normal-case text-xl">My App</a>
  </div>
  <div class="navbar-end">
    <modern-theme-switcher class="mr-4"></modern-theme-switcher>
    <button class="btn btn-square btn-ghost">
      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <!-- Menu icon -->
      </svg>
    </button>
  </div>
</div>
```

## Accessibility

The component is fully accessible and includes:

- **Keyboard Navigation**: Full keyboard support with Tab, Enter, and Arrow keys
- **Screen Reader Support**: Proper ARIA labels and announcements
- **Focus Management**: Visible focus indicators and logical tab order
- **High Contrast**: Automatic high-contrast theme detection and support

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Tab | Focus the theme switcher |
| Enter/Space | Open theme selector |
| Arrow Up/Down | Navigate theme options |
| Enter/Space | Select highlighted theme |
| Escape | Close theme selector |

## Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

Features gracefully degrade in older browsers with fallback to light theme.

## Troubleshooting

### Common Issues

1. **Themes not applying**
   - Ensure `@modern-basis/tokens/dist/daisyui-themes.css` is loaded
   - Check that the `data-theme` attribute is being set on `<html>`
   - Verify CSS custom properties are available

2. **Persistence not working**
   - Check localStorage availability in browser
   - Verify `enable-persistence` is not set to `false`
   - Check for storage quota issues

3. **System preference not detected**
   - Ensure `respect-system-preference` is `true` (default)
   - Check browser support for `prefers-color-scheme`
   - Verify media queries are working

### Debug Mode

```javascript
// Enable debug logging
switcher.debug = true;

// Check component status
console.log('Status:', switcher.status);
console.log('Current theme:', switcher.getCurrentTheme());
console.log('Available themes:', switcher.getAvailableThemes());
console.log('System preferences:', switcher.getSystemPreferences());
```

## Examples

### Complete Example with All Features

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Theme Switcher Example</title>
  <link rel="stylesheet" href="https://unpkg.com/@modern-basis/tokens/dist/daisyui-themes.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      plugins: [require('daisyui')],
      daisyui: {
        themes: ['modern-light', 'modern-dark', 'modern-high-contrast']
      }
    }
  </script>
</head>
<body>
  <div class="min-h-screen bg-base-200">
    <!-- Navigation with theme switcher -->
    <div class="navbar bg-base-100 shadow-lg">
      <div class="navbar-start">
        <h1 class="text-xl font-bold text-primary">Modern Basis Demo</h1>
      </div>
      <div class="navbar-end">
        <modern-theme-switcher
          available-themes="modern-light,modern-dark,modern-high-contrast"
          enable-persistence="true"
          respect-system-preference="true"
        ></modern-theme-switcher>
      </div>
    </div>

    <!-- Main content -->
    <div class="container mx-auto p-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body">
            <h2 class="card-title text-primary">Primary Card</h2>
            <p class="text-base-content">This card demonstrates the primary color scheme.</p>
            <div class="card-actions justify-end">
              <button class="btn btn-primary">Action</button>
            </div>
          </div>
        </div>

        <div class="card bg-secondary text-secondary-content shadow-xl">
          <div class="card-body">
            <h2 class="card-title">Secondary Card</h2>
            <p>This card uses secondary colors.</p>
            <div class="card-actions justify-end">
              <button class="btn btn-secondary-content">Action</button>
            </div>
          </div>
        </div>

        <div class="card bg-accent text-accent-content shadow-xl">
          <div class="card-body">
            <h2 class="card-title">Accent Card</h2>
            <p>This card uses accent colors.</p>
            <div class="card-actions justify-end">
              <button class="btn btn-accent">Action</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script type="module">
    import '@modern-basis/components/dist/theme-switcher.js';

    const switcher = document.querySelector('modern-theme-switcher');

    // Customize labels for better UX
    switcher.themeLabels = {
      'modern-light': 'Light Theme',
      'modern-dark': 'Dark Theme',
      'modern-high-contrast': 'High Contrast'
    };

    // Listen for theme changes
    switcher.addEventListener('theme-changed', (event) => {
      console.log(`Theme changed from ${event.detail.previousTheme} to ${event.detail.newTheme}`);

      // Optional: Add custom logic on theme change
      if (event.detail.newTheme === 'modern-dark') {
        document.body.style.transition = 'background-color 0.3s ease';
      }
    });

    // Handle initialization
    switcher.addEventListener('theme-initialized', (event) => {
      console.log('Theme switcher initialized with:', event.detail.initialTheme);
    });

    // Handle errors gracefully
    switcher.addEventListener('theme-error', (event) => {
      console.error('Theme switcher error:', event.detail.error.message);
      // Could show user-friendly error message
    });
  </script>
</body>
</html>
```

## Next Steps

1. **Customize Styling**: Modify the component appearance using CSS custom properties
2. **Add Internationalization**: Provide custom labels in your language
3. **Integrate with State Management**: Connect to your app's state management system
4. **Add Analytics**: Track theme usage patterns
5. **Extend Functionality**: Build additional theme-related features

For more advanced usage and API documentation, see the complete [Component Documentation](./README.md).