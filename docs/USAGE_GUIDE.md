# Modern Basis Design System - Usage Guide

> **DaisyUI Powered**: Built on DaisyUI foundation with custom themes
> **Framework Support**: Angular, Vue, React, Vanilla JS
> **Accessibility**: WCAG 2.1 AA Compliant ✅

## Quick Start

### 1. Installation

```bash
# Install DaisyUI (required)
npm install daisyui

# Install Modern Basis tokens and components
npm install @modern-basis/tokens @modern-basis/components
```

### 2. Basic Setup

#### Option A: TailwindCSS Configuration

```css
/* styles.css */
@import "tailwindcss";
@plugin "daisyui";

/* Import Modern Basis themes */
@import '@modern-basis/tokens/dist/daisyui-themes.css';
```

#### Option B: CDN Setup (Quick start)

```html
<!-- TailwindCSS and DaisyUI -->
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://cdn.jsdelivr.net/npm/daisyui@4.12.10/dist/full.min.css" rel="stylesheet" />

<!-- Modern Basis Themes -->
<link href="path/to/@modern-basis/tokens/dist/daisyui-themes.css" rel="stylesheet" />
```

### 3. Apply Theme

```html
<!-- Set theme on html element -->
<html data-theme="modern-light">
  <body>
    <!-- Use DaisyUI classes with Modern Basis colors -->
    <button class="btn btn-primary">DaisyUI Button</button>

    <!-- Or use Modern Basis web components -->
    <mb-button variant="primary">Web Component</mb-button>
  </body>
</html>
```

### 4. Theme Switching

```javascript
// JavaScript theme switching
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

// Available themes
setTheme('modern-light');        // Light theme
setTheme('modern-dark');         // Dark theme
setTheme('modern-high-contrast'); // High contrast theme
```

## Framework Integration

### Angular Integration

**Requirements**: Angular 19+ with TypeScript 5.8+

#### 1. Install Dependencies

```bash
# Install DaisyUI (required)
npm install daisyui

# Install Modern Basis packages
npm install @modern-basis/tokens @modern-basis/angular
```

#### 2. Register Web Components & Bootstrap

```typescript
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import '@modern-basis/components'; // Register web components

bootstrapApplication(AppComponent);
```

#### 3. Import Standalone Components

```typescript
// app.component.ts (or any component)
import { Component } from '@angular/core';
import { ButtonComponent } from '@modern-basis/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent],
  template: `<mb-button>Click me!</mb-button>`
})
export class AppComponent {}
```

#### 4. Add Global Styles

```css
/* styles.css or angular.json styles array */
@import "tailwindcss";
@plugin "daisyui";

/* Import Modern Basis themes */
@import '@modern-basis/tokens/dist/daisyui-themes.css';
```

#### 5. Use in Components

```typescript
// my-component.component.ts
import { Component } from '@angular/core';
import { ButtonComponent } from '@modern-basis/angular';
import type { ButtonVariant } from '@modern-basis/angular';

@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="card bg-base-200 shadow-lg">
      <div class="card-body">
        <h1 class="card-title text-primary">Welcome to Modern Basis</h1>
        <p class="mb-4">Built with DaisyUI foundation and Modern Basis themes</p>
        <div class="card-actions justify-end">
          <mb-button
            [variant]="primaryVariant"
            [size]="'lg'"
            (buttonClick)="handleClick()">
            Get Started
          </mb-button>
          <button class="btn btn-secondary">DaisyUI Button</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* DaisyUI classes handle styling automatically */
    /* Custom styles can override DaisyUI defaults */
    .custom-enhancement {
      transition: all var(--transition-normal);
    }
  `]
})
export class MyComponent {
  primaryVariant: ButtonVariant = 'primary';

  handleClick() {
    console.log('Button clicked!');
  }
}
```

### Vue 3 Integration

#### 1. Install Dependencies

```bash
# Install DaisyUI (required)
npm install daisyui

# Install Modern Basis packages
npm install @modern-basis/tokens @modern-basis/components
```

#### 2. Register Plugin

```typescript
// main.ts
import { createApp } from 'vue';
import { ModernBasisPlugin } from '@modern-basis/components/vue';
import App from './App.vue';

const app = createApp(App);
app.use(ModernBasisPlugin);
app.mount('#app');
```

#### 3. Add Global Styles

```css
/* main.css or index.css */
@import "tailwindcss";
@plugin "daisyui";

/* Import Modern Basis themes */
@import '@modern-basis/tokens/dist/daisyui-themes.css';
```

#### 4. Use in Components

```vue
<!-- MyComponent.vue -->
<template>
  <div class="card bg-base-200 shadow-lg">
    <div class="card-body">
      <h1 class="card-title text-primary">Welcome to Modern Basis</h1>
      <p class="mb-4">Built with DaisyUI foundation and Modern Basis themes</p>
      <div class="card-actions justify-end">
        <mb-button
          :variant="buttonVariant"
          size="lg"
          @click="handleClick">
          Get Started
        </mb-button>
        <button class="btn btn-secondary">DaisyUI Button</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ButtonVariant } from '@modern-basis/components';

const buttonVariant = ref<ButtonVariant>('primary');

function handleClick() {
  console.log('Button clicked!');
}
</script>

<style scoped>
/* DaisyUI classes handle styling automatically */
/* Custom styles can override DaisyUI defaults */
.custom-enhancement {
  transition: all var(--transition-normal);
}
</style>
```

### React Integration

#### 1. Install Dependencies

```bash
# Install DaisyUI (required)
npm install daisyui

# Install Modern Basis packages
npm install @modern-basis/tokens @modern-basis/components
```

#### 2. Import Components

```tsx
// App.tsx
import { useEffect } from 'react';
import '@modern-basis/tokens/dist/daisyui-themes.css';
import '@modern-basis/components';
import type { ButtonVariant } from '@modern-basis/components';

function App() {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div className="card bg-base-200 shadow-lg">
      <div className="card-body">
        <h1 className="card-title text-primary">Welcome to Modern Basis</h1>
        <p className="mb-4">Built with DaisyUI foundation and Modern Basis themes</p>
        <div className="card-actions justify-end">
          <mb-button
            variant="primary"
            size="lg"
            onClick={handleClick}>
            Get Started
          </mb-button>
          <button className="btn btn-secondary">DaisyUI Button</button>
        </div>
      </div>
    </div>
  );
}

// Import DaisyUI and TailwindCSS in your build tool or HTML
// DaisyUI classes handle styling automatically
// Custom CSS can override DaisyUI defaults when needed
```

### Vanilla JavaScript

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Modern Basis Example</title>

  <!-- Import TailwindCSS and DaisyUI -->
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/daisyui@4.12.10/dist/full.min.css" rel="stylesheet" />

  <!-- Import Modern Basis themes -->
  <link rel="stylesheet" href="node_modules/@modern-basis/tokens/dist/daisyui-themes.css">

  <style>
    /* DaisyUI classes handle most styling automatically */
    body {
      margin: var(--spacing-md);
    }
  </style>
</head>
<body>
  <div class="card bg-base-200 shadow-lg">
    <div class="card-body">
      <h1 class="card-title text-primary">Welcome to Modern Basis</h1>
      <p class="mb-4">Built with DaisyUI foundation and Modern Basis themes</p>
      <div class="card-actions justify-end">
        <mb-button variant="primary" size="lg" id="main-button">
          Get Started
        </mb-button>
        <button class="btn btn-secondary">DaisyUI Button</button>
      </div>
    </div>
  </div>

  <!-- Import components -->
  <script type="module" src="node_modules/@modern-basis/components/dist/index.js"></script>

  <script>
    document.getElementById('main-button').addEventListener('click', () => {
      console.log('Button clicked!');
    });
  </script>
</body>
</html>
```

## Design Token Usage

### Color System

#### Basic Colors

```css
.primary-button {
  background-color: var(--primary);
  color: var(--primary-content);
  border: 1px solid var(--primary);
}

.primary-button:hover {
  background-color: var(--primary-focus);
  border-color: var(--primary-focus);
}
```

#### Semantic Colors

```css
.success-message {
  background-color: var(--success);
  color: var(--success-content);
}

.error-message {
  background-color: var(--error);
  color: var(--error-content);
}

.warning-alert {
  background-color: var(--warning);
  color: var(--warning-content);
}
```

#### Background System

```css
.main-layout {
  background-color: var(--base-100); /* Main background */
}

.card {
  background-color: var(--base-200); /* Secondary background */
  border: 1px solid var(--base-300); /* Border */
  color: var(--base-content); /* Text color */
}
```

### Typography System

```css
.heading-large {
  font-family: var(--font-family-base);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.body-text {
  font-family: var(--font-family-base);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
}

.code-text {
  font-family: var(--font-family-mono);
  font-size: var(--font-size-sm);
}
```

### Spacing System

```css
.content-section {
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.tight-spacing {
  gap: var(--spacing-xs);
}

.comfortable-spacing {
  gap: var(--spacing-md);
}
```

### Animation System

```css
.smooth-transition {
  transition: all var(--transition-normal) var(--ease-in-out);
}

.fast-feedback {
  transition: transform var(--transition-fast) var(--ease-out);
}

.slow-reveal {
  transition: opacity var(--transition-slow) var(--ease-in);
}
```

## Component Usage

### Button Component

#### Basic Variants

```html
<!-- Primary (default) -->
<mb-button variant="primary">Primary Button</mb-button>

<!-- Secondary -->
<mb-button variant="secondary">Secondary Button</mb-button>

<!-- Success -->
<mb-button variant="success">Success Button</mb-button>

<!-- Warning -->
<mb-button variant="warning">Warning Button</mb-button>

<!-- Error -->
<mb-button variant="error">Error Button</mb-button>
```

#### Sizes

```html
<!-- Extra Small (44px height - WCAG compliant) -->
<mb-button size="xs">Extra Small</mb-button>

<!-- Small (44px height - WCAG compliant) -->
<mb-button size="sm">Small</mb-button>

<!-- Medium (44px height - WCAG compliant) -->
<mb-button size="md">Medium</mb-button>

<!-- Large (48px height) -->
<mb-button size="lg">Large</mb-button>

<!-- Extra Large (56px height) -->
<mb-button size="xl">Extra Large</mb-button>
```

#### States

```html
<!-- Disabled -->
<mb-button disabled>Disabled Button</mb-button>

<!-- Loading -->
<mb-button loading>Loading...</mb-button>

<!-- Form submission -->
<mb-button type="submit">Submit Form</mb-button>
```

#### Event Handling

```typescript
// TypeScript
const button = document.querySelector('mb-button');
button?.addEventListener('click', (event: MouseEvent) => {
  console.log('Button clicked:', event);
});

// Angular
(click)="handleClick($event)"

// Vue
@click="handleClick"

// React
onClick={(event) => handleClick(event)}
```

## Theme Customization

### Custom Color Themes

#### 1. Define Custom Colors

```css
:root {
  /* Override default colors */
  --primary: hsl(220, 90%, 56%);      /* Custom blue */
  --primary-focus: hsl(220, 90%, 52%); /* Darker blue */
  --primary-content: hsl(0, 0%, 100%); /* White text */

  --secondary: hsl(280, 60%, 50%);     /* Custom purple */
  --accent: hsl(160, 70%, 35%);        /* Custom green */
}
```

#### 2. Brand-Specific Theme

```css
/* Brand theme variables */
:root {
  /* Brand Colors */
  --brand-blue: hsl(214, 100%, 42%);
  --brand-green: hsl(160, 84%, 25%);
  --brand-red: hsl(0, 72%, 51%);

  /* Map to design tokens */
  --primary: var(--brand-blue);
  --success: var(--brand-green);
  --error: var(--brand-red);
}
```

### Dark Mode Implementation

#### 1. Automatic Dark Mode

```css
/* Light theme (default) */
:root {
  --background: hsl(0, 0%, 100%);
  --text: hsl(220, 13%, 18%);
}

/* System preference dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --background: hsl(220, 13%, 9%);
    --text: hsl(220, 13%, 91%);
  }
}
```

#### 2. Manual Dark Mode Toggle

```typescript
// Theme toggle function
function toggleTheme() {
  const root = document.documentElement;
  const currentTheme = root.getAttribute('data-theme');

  if (currentTheme === 'dark') {
    root.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  } else {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }
}

// Load saved theme
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
}

// Initialize theme on page load
loadTheme();
```

#### 3. Theme Toggle Component

```html
<mb-button onclick="toggleTheme()">
  🌙 Toggle Dark Mode
</mb-button>
```

## Best Practices

### 1. Performance Optimization

#### Tree Shaking

```typescript
// Good: Import only what you need
import { colorTokens } from '@modern-basis/tokens';

// Avoid: Importing everything
import * as tokens from '@modern-basis/tokens';
```

#### Code Splitting

```typescript
// Lazy load components
const ButtonComponent = lazy(() => import('@modern-basis/components/button'));
```

### 2. Accessibility

#### Semantic HTML

```html
<!-- Good: Use semantic button -->
<mb-button type="button" aria-label="Close dialog">×</mb-button>

<!-- Avoid: Non-semantic elements -->
<div onclick="closeDialog()">×</div>
```

#### Color Contrast

```css
/* All predefined tokens meet WCAG AA standards */
.text-on-primary {
  background-color: var(--primary);      /* 5.94:1 contrast ratio */
  color: var(--primary-content);         /* White text */
}
```

#### Focus Management

```css
/* Built-in focus styles (customizable) */
mb-button:focus {
  outline: var(--btn-focus-outline); /* 2px solid primary */
  outline-offset: 2px;
}
```

### 3. Responsive Design

#### Breakpoint System

```css
.responsive-layout {
  padding: var(--spacing-sm);
}

@media (min-width: 768px) {
  .responsive-layout {
    padding: var(--spacing-lg);
  }
}

@media (min-width: 1024px) {
  .responsive-layout {
    padding: var(--spacing-xl);
  }
}
```

#### Touch-Friendly Sizes

```html
<!-- All button sizes meet 44px minimum touch target -->
<mb-button size="xs">Still 44px tall ✅</mb-button>
<mb-button size="sm">44px tall ✅</mb-button>
<mb-button size="md">44px tall ✅</mb-button>
```

### 4. TypeScript Integration

#### Type-Safe Token Usage

```typescript
import type { ButtonVariant, ButtonSize } from '@modern-basis/components';
import type { ColorTokens } from '@modern-basis/tokens';

function createButton(variant: ButtonVariant, size: ButtonSize) {
  const button = document.createElement('mb-button');
  button.setAttribute('variant', variant);
  button.setAttribute('size', size);
  return button;
}
```

## Troubleshooting

### Common Issues

#### 1. Styles Not Applied

```css
/* Make sure tokens are imported first */
@import '@modern-basis/tokens/dist/all.css';

/* Then add your custom styles */
.my-component {
  color: var(--primary);
}
```

#### 2. Component Not Recognized

```typescript
// Make sure components are imported
import '@modern-basis/components';

// Or specific components
import '@modern-basis/components/button';
```

#### 3. TypeScript Errors

```typescript
// Add type definitions
/// <reference types="@modern-basis/components" />

// Or install types separately
npm install --save-dev @types/modern-basis
```

### Browser Support Issues

#### Web Components Polyfill

```html
<!-- For older browsers -->
<script src="https://unpkg.com/@webcomponents/webcomponentsjs@^2/webcomponents-loader.js"></script>
```

#### CSS Custom Properties

```css
/* Fallback for very old browsers */
.my-button {
  background-color: #0056d6; /* Fallback */
  background-color: var(--primary); /* Modern */
}
```

## Performance Tips

### 1. Bundle Optimization

- Use tree shaking to eliminate unused code
- Import only required components
- Leverage CSS optimization tools

### 2. Runtime Performance

- Prefer CSS custom properties over JavaScript styling
- Use component caching for repeated elements
- Minimize DOM updates

### 3. Loading Strategy

```html
<!-- Preload critical CSS -->
<link rel="preload" href="/@modern-basis/tokens/dist/all.css" as="style">

<!-- Lazy load non-critical components -->
<script type="module" async src="/@modern-basis/components/advanced.js"></script>
```

## Migration Guide

### From Other Design Systems

1. **Audit current tokens**: Map existing design tokens to Modern Basis equivalents
2. **Update imports**: Replace old design system imports with Modern Basis
3. **Test accessibility**: Run WCAG compliance tests
4. **Performance check**: Verify bundle size improvements

### Version Updates

Check [CHANGELOG.md](./CHANGELOG.md) for breaking changes and migration guides between versions.

---

**Need Help?** Check out our [troubleshooting guide](./TROUBLESHOOTING.md) or [open an issue](https://github.com/your-org/modern-basis/issues).