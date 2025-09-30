# Developer Experience Guide: Modern Basis Validation System

This guide explains how to leverage the Modern Basis validation system for the best developer experience in your IDE.

## Overview

Modern Basis provides **multi-layer validation** for design system components:

1. **Compile-time (TypeScript)**: Discriminated unions enforce accessibility rules before runtime
2. **Runtime (Validation functions)**: Catch dynamic prop combinations and provide helpful warnings
3. **IDE IntelliSense**: Rich JSDoc comments provide inline documentation and examples
4. **Console warnings**: Development-time feedback in browser console

---

## 1. IDE IntelliSense & Autocomplete

### Rich Hover Documentation

When you hover over any prop in your IDE, you'll see:

- **Description**: What the prop does
- **Examples**: Copy-paste code examples
- **Warnings**: Accessibility concerns highlighted with ⚠️
- **Defaults**: Default values clearly marked
- **See Also**: Links to related types and validation functions

**Example:**
```tsx
<Button
  modifier="square"  // Hover shows: ⚠️ Warning about icon-only usage
  ariaLabel="Add"    // Hover shows: Examples of when required vs optional
>
  +
</Button>
```

### Autocomplete Intelligence

TypeScript discriminated unions provide smart autocomplete:

```tsx
// When you type iconStart without children...
const props = {
  iconStart: '🗑️',
  // TypeScript autocomplete now REQUIRES ariaLabel
  ariaLabel: // <-- IDE suggests this is required
};
```

---

## 2. Compile-Time Type Safety

### TypeScript Prevents Bad Patterns

The type system catches accessibility issues before runtime:

```tsx
// ❌ TypeScript error - missing ariaLabel
const badButton: ButtonProps = {
  iconStart: '🗑️'
};
// Error: Type is missing the following properties from type 'IconOnlyButtonProps': ariaLabel

// ✅ TypeScript happy - ariaLabel provided
const goodButton: ButtonProps = {
  iconStart: '🗑️',
  ariaLabel: 'Delete item'
};
```

### Framework-Specific Type Safety

```tsx
// React
import { ButtonProps } from '@modern-basis/tokens';

function MyButton(props: ButtonProps) {
  // TypeScript ensures props satisfy accessibility requirements
  return <modern-button {...props} />;
}

// Usage
<MyButton iconStart="🗑️" ariaLabel="Delete" /> // ✅
<MyButton iconStart="🗑️" /> // ❌ TypeScript error
```

---

## 3. Runtime Validation

### Development-Time Console Warnings

In development mode, components automatically log accessibility issues:

```tsx
<Button loading>Save</Button>
```

**Browser console output:**
```
⚠️ [Button Accessibility Warning]
Loading buttons should have loadingLabel or ariaLabel to communicate state to screen readers.
```

### Manual Validation

Use `validateButtonAccessibility()` for dynamic scenarios:

```tsx
import { validateButtonAccessibility } from '@modern-basis/tokens';

// Validate props from API
const propsFromAPI = await fetchButtonConfig();
const validation = validateButtonAccessibility(propsFromAPI);

if (!validation.isValid) {
  console.error('Accessibility errors:', validation.errors);
  // Handle errors (show UI warning, use fallback, etc.)
}

if (validation.warnings.length > 0) {
  console.warn('Accessibility warnings:', validation.warnings);
  // Optional: Show warnings in dev tools
}
```

---

## 4. IDE Integration Strategies

### VS Code Setup

**Recommended extensions:**
- **TypeScript Importer**: Auto-import types
- **Error Lens**: Inline error display
- **Better Comments**: Highlight JSDoc warnings
- **Intellisense for JSDoc**: Enhanced JSDoc rendering

**settings.json:**
```json
{
  "typescript.inlayHints.parameterNames.enabled": "all",
  "typescript.suggest.completeFunctionCalls": true,
  "editor.quickSuggestions": {
    "strings": true
  }
}
```

### WebStorm/IntelliJ Setup

- Enable **TypeScript Language Service**
- Enable **Parameter name hints**
- Enable **JSDoc rendering** in Quick Documentation

---

## 5. Best Practices

### ✅ DO: Leverage TypeScript Strict Mode

```tsx
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "exactOptionalPropertyTypes": true
  }
}
```

This enables the most powerful type checking for accessibility.

### ✅ DO: Use ButtonProps for Props

```tsx
// ✅ Good - strict validation
import { ButtonProps } from '@modern-basis/tokens';

function MyButton(props: ButtonProps) {
  return <modern-button {...props} />;
}
```

### ✅ DO: Use ButtonPropsFlat for Framework Wrappers

```tsx
// ✅ Good - extendable for framework-specific props
import { ButtonPropsFlat } from '@modern-basis/tokens';

interface ReactButtonProps extends ButtonPropsFlat {
  className?: string;
  onClick?: () => void;
}
```

### ✅ DO: Add Runtime Validation for Dynamic Props

```tsx
// ✅ Good - validate props from external sources
const propsFromAPI = await fetchConfig();
const validation = validateButtonAccessibility(propsFromAPI);

if (validation.isValid) {
  return <Button {...propsFromAPI} />;
}
```

### ❌ DON'T: Ignore TypeScript Errors

```tsx
// ❌ Bad - suppressing accessibility checks
const badButton = {
  iconStart: '🗑️'
} as ButtonProps; // Type assertion bypasses validation
```

### ❌ DON'T: Use `any` Types

```tsx
// ❌ Bad - loses all type safety
function renderButton(props: any) {
  return <Button {...props} />;
}
```

---

## 6. Framework-Specific Examples

### React

```tsx
import { ButtonProps, validateButtonAccessibility } from '@modern-basis/tokens';
import { useEffect } from 'react';

function Button(props: ButtonProps) {
  // Development-time validation
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const result = validateButtonAccessibility(props);

      if (!result.isValid) {
        console.error('[Button]', result.errors);
      }

      if (result.warnings.length > 0) {
        console.warn('[Button]', result.warnings);
      }
    }
  }, [props]);

  return <modern-button {...props} />;
}
```

### Vue

```vue
<script setup lang="ts">
import type { ButtonProps } from '@modern-basis/tokens';
import { validateButtonAccessibility } from '@modern-basis/tokens';
import { watch } from 'vue';

const props = defineProps<ButtonProps>();

// Development-time validation
if (import.meta.env.DEV) {
  watch(() => props, (newProps) => {
    const result = validateButtonAccessibility(newProps);

    if (!result.isValid) {
      console.error('[Button]', result.errors);
    }
  }, { immediate: true });
}
</script>

<template>
  <modern-button v-bind="props">
    <slot />
  </modern-button>
</template>
```

### Angular

```typescript
import { Component, Input, OnInit } from '@angular/core';
import { ButtonProps, validateButtonAccessibility } from '@modern-basis/tokens';

@Component({
  selector: 'app-button',
  template: '<modern-button [attr.aria-label]="ariaLabel">{{children}}</modern-button>'
})
export class ButtonComponent implements OnInit {
  @Input() ariaLabel?: string;
  @Input() iconStart?: string;
  @Input() children?: string;

  ngOnInit() {
    if (!environment.production) {
      const props: Partial<ButtonProps> = {
        ariaLabel: this.ariaLabel,
        iconStart: this.iconStart,
        children: this.children
      };

      const result = validateButtonAccessibility(props);

      if (!result.isValid) {
        console.error('[Button]', result.errors);
      }
    }
  }
}
```

---

## 7. Troubleshooting

### "Property 'ariaLabel' is required" Error

**Cause:** Icon-only button without accessible label

**Solution:**
```tsx
// Before (error)
<Button iconStart="🗑️" />

// After (fixed)
<Button iconStart="🗑️" ariaLabel="Delete item" />
```

### "Cannot extend ButtonProps" Error

**Cause:** ButtonProps is a union type, not an interface

**Solution:**
```tsx
// Before (error)
interface MyProps extends ButtonProps {}

// After (fixed)
interface MyProps extends ButtonPropsFlat {}
```

### Not seeing JSDoc documentation in IDE

**VS Code solution:**
1. Ensure TypeScript version ≥5.0
2. Restart TypeScript server: `Cmd+Shift+P` → "TypeScript: Restart TS Server"
3. Check `typescript.suggest.completeJSDocs` is enabled

---

## 8. Contributing to DX

Want to improve the developer experience? Consider:

1. **Enhanced JSDoc**: Add more examples and clearer warnings
2. **ESLint Plugin**: Custom rules for pattern validation
3. **VS Code Extension**: Real-time accessibility hints
4. **Codemod Scripts**: Automated migration for breaking changes
5. **Interactive Documentation**: Storybook integration with validation demos

---

## Resources

- [TypeScript Discriminated Unions](https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions)
- [JSDoc Reference](https://jsdoc.app/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Modern Basis Storybook](./storybook) - Interactive validation examples