# Conditional Type Validation in Modern Basis

This document demonstrates how Modern Basis enforces accessibility and design system rules through **compile-time TypeScript validation** and **runtime checks**.

## Concept

TypeScript's discriminated unions allow us to enforce **conditional requirements** - properties that become required based on the values of other properties.

## Button Example: Icon-Only Accessibility

### The Problem

Icon-only buttons are inaccessible to screen readers without proper labels:

```tsx
// ❌ BAD: Screen readers can't understand this
<modern-button iconStart="trash"></modern-button>
```

### The Solution

Modern Basis enforces `ariaLabel` at compile-time when `iconStart` is present without `children`:

```tsx
// ✅ TypeScript ERROR: Property 'ariaLabel' is required
<modern-button iconStart="trash"></modern-button>

// ✅ GOOD: TypeScript compiles successfully
<modern-button iconStart="trash" ariaLabel="Delete item"></modern-button>

// ✅ ALSO GOOD: Text content provides context
<modern-button iconStart="trash">Delete</modern-button>
```

## How It Works

### Type Definition

```typescript
// Base button props
interface BaseButtonProps {
  iconStart?: string;
  iconEnd?: string;
  children?: string;
  ariaLabel?: string;
  // ... other props
}

// Icon-only button REQUIRES ariaLabel
type IconOnlyButtonProps = BaseButtonProps & {
  iconStart: string;
  children?: never;     // No text allowed
  ariaLabel: string;    // Required!
};

// Text button - ariaLabel is optional
type TextButtonProps = BaseButtonProps & {
  children: string;
  ariaLabel?: string;   // Optional
};

// Union type enforces the rules
export type ButtonProps =
  | IconOnlyButtonProps
  | TextButtonProps
  | BaseButtonProps;
```

### TypeScript Enforcement

```typescript
import type { ButtonProps } from '@modern-basis/tokens';

// ✅ Valid: Icon + aria label
const iconButton: ButtonProps = {
  iconStart: 'plus',
  ariaLabel: 'Add new item'
};

// ❌ TypeScript Error: Missing ariaLabel
const badButton: ButtonProps = {
  iconStart: 'plus'
  // Error: Property 'ariaLabel' is required when 'iconStart' is present
  // and 'children' is not provided
};

// ✅ Valid: Text button
const textButton: ButtonProps = {
  children: 'Save'
  // ariaLabel is optional
};

// ✅ Valid: Icon + text
const iconTextButton: ButtonProps = {
  iconStart: 'save',
  children: 'Save',
  // ariaLabel is optional because text provides context
};
```

## Runtime Validation

For cases where TypeScript can't enforce rules (dynamic props, framework boundaries), use runtime validation:

```typescript
import { validateButtonAccessibility, assertButtonAccessibility } from '@modern-basis/tokens';

// Option 1: Validate and get results
const result = validateButtonAccessibility({
  iconStart: 'trash',
  // Missing ariaLabel
});

console.log(result.isValid);  // false
console.log(result.errors);   // ["Icon-only buttons require ariaLabel..."]
console.log(result.warnings); // []

// Option 2: Assert (throws in development)
try {
  assertButtonAccessibility({
    iconStart: 'trash',
    // Missing ariaLabel
  });
} catch (error) {
  console.error(error.message);
  // "Button accessibility validation failed:
  //  Icon-only buttons require ariaLabel for screen reader accessibility..."
}
```

## Additional Validation Rules

Modern Basis validates multiple accessibility scenarios:

### 1. Square/Circle Modifiers (Warning)

```typescript
// ⚠️ Warning: Square buttons are usually icon-only
<modern-button modifier="square" iconStart="search"></modern-button>

// ✅ Better
<modern-button modifier="square" iconStart="search" ariaLabel="Search"></modern-button>
```

### 2. Loading State (Warning)

```typescript
// ⚠️ Warning: Loading state not communicated
<modern-button loading></modern-button>

// ✅ Better
<modern-button loading loadingLabel="Saving changes..."></modern-button>
// or
<modern-button loading ariaLabel="Save button, currently saving"></modern-button>
```

### 3. Disabled State (Warning)

```typescript
// ⚠️ Warning: Doesn't explain why disabled
<modern-button disabled>Save</modern-button>

// ✅ Better
<modern-button disabled ariaLabel="Save disabled, form has errors">Save</modern-button>
// or
<modern-button disabled ariaDescribedBy="error-message">Save</modern-button>
```

## Benefits

### Compile-Time Safety
- ✅ Catch accessibility issues during development
- ✅ No runtime performance cost
- ✅ IDE autocomplete shows required properties
- ✅ Refactoring is safe - compiler catches breaking changes

### Runtime Safety
- ✅ Validates dynamic props from APIs/databases
- ✅ Framework boundary protection
- ✅ Development-time warnings
- ✅ Helpful error messages guide fixes

### Developer Experience
- ✅ Self-documenting code
- ✅ Clear error messages
- ✅ Prevents common accessibility mistakes
- ✅ Enforces design system rules automatically

## Extending to Other Components

The same pattern applies to other components:

```typescript
// Form input with label requirement
type LabeledInputProps = BaseInputProps & {
  id: string;
  label: string;        // Required
};

type AriaLabeledInputProps = BaseInputProps & {
  id: string;
  ariaLabel: string;    // Required if no label
};

export type InputProps = LabeledInputProps | AriaLabeledInputProps;

// Card with clickable actions
type ClickableCardProps = BaseCardProps & {
  onClick: () => void;
  ariaLabel: string;    // Required for clickable cards
};

export type CardProps = ClickableCardProps | BaseCardProps;
```

## Summary

Modern Basis enforces design system rules at **both compile-time and runtime**:

1. **TypeScript Discriminated Unions** - Conditional property requirements
2. **Runtime Validation Functions** - Dynamic prop validation
3. **Helpful Error Messages** - Guide developers to correct usage
4. **Accessibility by Default** - Prevents common WCAG violations

This creates a **strongly-typed design system** that prevents bugs before they reach production.