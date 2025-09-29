# Component Schemas - DaisyUI Inspired

Simple, practical validation schemas for Modern Basis components following DaisyUI token patterns.

## Philosophy

- **Prop-based validation** instead of complex color value validation
- **DaisyUI semantic tokens** (`primary`, `secondary`, `accent`, etc.)
- **Single source of truth** exported from components package
- **Framework agnostic** schemas that work across React, Vue, Angular
- **Runtime visual attribute warnings** to prevent design system conflicts

## Usage

### Basic Button Validation

```typescript
import { validateButtonProps, generateButtonClasses } from '@modern-basis/components/schemas';

// Validate props
const result = validateButtonProps({
  variant: 'primary',
  size: 'lg',
  buttonStyle: 'outline'
});

if (result.success) {
  // Generate CSS classes
  const classes = generateButtonClasses(result.data);
  // ['btn', 'btn-primary', 'btn-outline', 'btn-lg']
}
```

### Enhanced Validation with Visual Attribute Warnings

```typescript
import { validateButtonPropsWithWarningsSync } from '@modern-basis/components/schemas';

// This will validate AND warn about visual conflicts
const result = validateButtonPropsWithWarningsSync({
  variant: 'primary',
  size: 'lg',

  // ⚠️ These will trigger warnings:
  color: 'red',           // HTML color attribute conflicts with variant
  width: '200px',         // HTML width conflicts with responsive design
  style: 'padding: 20px'  // Inline styles override design system
}, {
  enableWarnings: true,
  logLevel: 'warn'
});

// Console output:
// ⚠️ Design System Warning in <ModernButton>:
//   Attribute "color=red"
//   HTML color attribute can override design system colors
//   💡 Use component variant prop instead
//   🎨 Alternative: variant="primary|secondary|accent|neutral|info|success|warning|error"
```

### Framework Integration

```typescript
// React/Vue/Angular components can import:
import {
  type ButtonSchemaProps,
  validateButtonProps,
  generateButtonClasses,
  validateHTMLAttributes,
  devOnlyAttributeCheck
} from '@modern-basis/components/schemas';
```

## Runtime Attribute Warnings

The system automatically detects HTML attributes that could conflict with design system styling:

### Detected Attributes

- **Color**: `color`, `bgcolor` → Use `variant` prop instead
- **Layout**: `width`, `height`, `size` → Use `size` prop or Tailwind classes
- **Typography**: `face` → Use design system font tokens
- **Spacing**: `margin`, `padding` → Use Tailwind spacing classes
- **Borders**: `border` → Use DaisyUI border classes
- **Alignment**: `align`, `valign` → Use flexbox/grid classes
- **Inline Styles**: Any visual CSS properties → Use component props

### Warning Configuration

```typescript
// Development-only warnings
const validatedProps = devOnlyAttributeCheck(props, 'MyComponent', {
  enableWarnings: true,
  logLevel: 'warn'
});

// Strict mode (throws errors)
const validator = createAttributeValidator({
  enableWarnings: true,
  throwOnConflicts: true,
  allowedAttributes: ['aria-label', 'data-testid']
});

// Silent mode
const result = validateButtonPropsWithWarningsSync(props, {
  logLevel: 'silent'
});
```

## Available Schemas

### Base Schemas
- `colorVariantSchema` - DaisyUI color tokens
- `sizeSchema` - xs, sm, md, lg, xl
- `styleVariantSchema` - solid, outline, dash, soft, ghost, link

### Component Schemas
- `buttonPropsSchema` - Complete button prop validation
- `buttonTokensSchema` - Design token validation
- `buttonClassSchema` - CSS class validation

### Validation Utilities
- `validateProps()` - Generic prop validation with helpful errors
- `validateDaisyUIClass()` - CSS class name validation
- `validateDesignToken()` - Token format validation
- `validateAccessibility()` - Basic a11y checks

### Attribute Warning System
- `validateHTMLAttributes()` - Check for visual attribute conflicts
- `logAttributeWarnings()` - Console logging with helpful suggestions
- `createAttributeValidator()` - Runtime validator factory
- `devOnlyAttributeCheck()` - Development-only warnings

## Design Tokens

Following DaisyUI's approach:

```css
--color-primary: oklch(55% 0.3 240);
--color-secondary: oklch(70% 0.25 200);
--color-accent: oklch(65% 0.25 160);
--size-field: 0.25rem;
--radius-field: 0.25rem;
```

## Real-World Example

```typescript
// This component usage will trigger helpful warnings:
const buttonProps = {
  variant: 'primary',          // ✅ Good: Using design system
  size: 'lg',                  // ✅ Good: Using design system
  'aria-label': 'Submit',      // ✅ Good: Accessibility

  // ⚠️ These trigger warnings with helpful alternatives:
  color: 'red',                // → Use variant prop
  width: '300px',              // → Use Tailwind w-* classes
  style: 'background: blue',   // → Use component styling
  align: 'center'              // → Use flexbox classes
};

// Warnings help developers learn the design system:
// "Use variant='primary|secondary|accent' instead of color attribute"
// "Use Tailwind w-* classes instead of width attribute"
// "Use component props instead of inline styles"
```

## Benefits

1. **Educational** - Teaches developers the design system through warnings
2. **Preventive** - Catches styling conflicts before they reach production
3. **Practical** - Focuses on actual usage patterns, not theory
4. **Framework Agnostic** - Works across all framework packages
5. **DaisyUI Compatible** - Follows proven design system patterns
6. **Development-Friendly** - Helpful error messages with alternatives

## Migration from Complex Schemas

The old approach validated individual color values:
```typescript
// OLD: Complex color validation
const colorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/);
```

The new approach validates semantic usage AND prevents conflicts:
```typescript
// NEW: Semantic prop validation + conflict detection
const variantSchema = z.enum(['primary', 'secondary', 'accent']);
validateHTMLAttributes(props); // Warns about color="red"
```

This is much more practical for actual component development and helps teams learn the design system.