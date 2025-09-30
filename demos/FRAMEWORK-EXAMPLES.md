# Framework-Specific Developer Experience Examples

Real code examples showing how developers in each framework experience the validation system.

---

## React Example

### ❌ The Problem: TypeScript Catches Accessibility Issues

**File: `BadButton.tsx`**
```tsx
import { ButtonProps } from '@modern-basis/tokens';

export function DeleteButton() {
  // ❌ TypeScript Error (before code even runs!)
  // Error: Type '{ iconStart: string; }' is missing the following
  // properties from type 'IconOnlyButtonProps': ariaLabel
  const props: ButtonProps = {
    iconStart: '🗑️'
  };

  return <modern-button {...props} />;
}
```

**What the Developer Sees in VSCode:**

```
┌─────────────────────────────────────────────────────────────┐
│ BadButton.tsx                                         × TS  │
├─────────────────────────────────────────────────────────────┤
│ 4   const props: ButtonProps = {                           │
│ 5     iconStart: '🗑️'                                       │
│         ~~~~~~~~~~~ [Red squiggly underline]               │
│ 6   };                                                      │
├─────────────────────────────────────────────────────────────┤
│ 💡 Quick Fix...                                            │
│ ⚠️  Property 'ariaLabel' is required when 'iconStart'      │
│     is present and 'children' is not provided              │
└─────────────────────────────────────────────────────────────┘
```

**Hover Tooltip Shows:**
```
┌──────────────────────────────────────────────────────────────┐
│ (property) iconStart?: string                                │
│                                                              │
│ Icon to display (start position)                            │
│                                                              │
│ ⚠️ Accessibility Rule: If iconStart is provided without     │
│    children (text), you MUST provide ariaLabel for screen   │
│    reader accessibility.                                     │
│                                                              │
│ Example:                                                     │
│   // ✅ Valid: Icon with text                               │
│   <Button iconStart="✓">Save</Button>                       │
│                                                              │
│   // ✅ Valid: Icon-only with ariaLabel                     │
│   <Button iconStart="🗑️" ariaLabel="Delete item" />        │
│                                                              │
│   // ❌ Invalid: Icon-only without ariaLabel                │
│   <Button iconStart="🗑️" />                                 │
└──────────────────────────────────────────────────────────────┘
```

### ✅ The Solution: TypeScript Guides to Accessible Pattern

**File: `GoodButton.tsx`**
```tsx
import { ButtonProps } from '@modern-basis/tokens';

export function DeleteButton() {
  // ✅ TypeScript Happy - Compiles successfully
  const props: ButtonProps = {
    iconStart: '🗑️',
    ariaLabel: 'Delete item' // ← Developer added this based on error message
  };

  return <modern-button {...props} />;
}
```

**What the Developer Sees:**
```
┌─────────────────────────────────────────────────────────────┐
│ GoodButton.tsx                                        ✓ TS  │
├─────────────────────────────────────────────────────────────┤
│ 4   const props: ButtonProps = {                           │
│ 5     iconStart: '🗑️',                                      │
│ 6     ariaLabel: 'Delete item'                             │
│ 7   };                                                      │
│                                                             │
│ ✓ No errors - code is accessible and ready to ship        │
└─────────────────────────────────────────────────────────────┘
```

### Runtime Validation: Catching Edge Cases

**File: `DynamicButton.tsx`**
```tsx
import { validateButtonAccessibility } from '@modern-basis/tokens';
import { useEffect } from 'react';

export function DynamicButton(props: ButtonProps) {
  // Development-time validation for props from APIs/databases
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const result = validateButtonAccessibility(props);

      if (!result.isValid) {
        console.error('[Button] Accessibility errors:', result.errors);
      }

      if (result.warnings.length > 0) {
        console.warn('[Button] Accessibility warnings:', result.warnings);
      }
    }
  }, [props]);

  return <modern-button {...props} />;
}

// Usage with dynamic props
function TodoItem({ item }: { item: Todo }) {
  // Props come from API - TypeScript can't validate these at compile-time
  // Runtime validation catches issues in development
  return (
    <DynamicButton
      iconStart="🗑️"
      ariaLabel={`Delete ${item.title}`} // ← Dynamically generated
    />
  );
}
```

**Browser Console Output (Development Mode):**
```
┌──────────────────────────────────────────────────────────────┐
│ Console  │  Errors: 0  │  Warnings: 0  │  Info: 1          │
├──────────────────────────────────────────────────────────────┤
│ ℹ️ [React] Component DynamicButton rendered                 │
│ ✅ [Button] All accessibility checks passed                  │
│                                                              │
│ Validated props:                                             │
│ {                                                            │
│   iconStart: "🗑️",                                           │
│   ariaLabel: "Delete Buy groceries"                         │
│ }                                                            │
└──────────────────────────────────────────────────────────────┘
```

---

## Vue Example

### ❌ The Problem: TypeScript in Vue SFC

**File: `BadButton.vue`**
```vue
<script setup lang="ts">
import type { ButtonProps } from '@modern-basis/tokens';

// ❌ TypeScript Error in script setup
// Error: Property 'ariaLabel' is missing in type '{ iconStart: string; }'
// but required in type 'IconOnlyButtonProps'
const props = defineProps<ButtonProps>();

const buttonConfig: ButtonProps = {
  iconStart: '🗑️'
  // Missing ariaLabel!
};
</script>

<template>
  <modern-button v-bind="buttonConfig">
    <!-- Icon rendered, but not accessible -->
  </modern-button>
</template>
```

**VSCode Vue Extension Shows:**
```
┌─────────────────────────────────────────────────────────────┐
│ BadButton.vue                                         × TS  │
├─────────────────────────────────────────────────────────────┤
│ <script setup lang="ts">                                   │
│ 9   const buttonConfig: ButtonProps = {                    │
│ 10    iconStart: '🗑️'                                       │
│          ~~~~~~~~~~~ [Red squiggly]                         │
│ 11  };                                                      │
│                                                             │
│ ⚠️  Type '{ iconStart: string; }' is not assignable to    │
│     type 'ButtonProps'. Property 'ariaLabel' is missing.   │
└─────────────────────────────────────────────────────────────┘
```

### ✅ The Solution: Vue with Type Safety

**File: `GoodButton.vue`**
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
  <modern-button
    icon-start="🗑️"
    aria-label="Delete item">
    <!-- ✅ Accessible! -->
  </modern-button>
</template>
```

**VSCode Shows:**
```
┌─────────────────────────────────────────────────────────────┐
│ GoodButton.vue                                        ✓ TS  │
├─────────────────────────────────────────────────────────────┤
│ <template>                                                  │
│   <modern-button                                            │
│     icon-start="🗑️"                                         │
│     aria-label="Delete item">  ← Hover shows documentation │
│   </modern-button>                                          │
│ </template>                                                 │
│                                                             │
│ ✓ Template type checking passed                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Angular Example

### ❌ The Problem: TypeScript in Angular Components

**File: `bad-button.component.ts`**
```typescript
import { Component } from '@angular/core';
import { ButtonProps } from '@modern-basis/tokens';

@Component({
  selector: 'app-bad-button',
  template: `
    <modern-button [attr.icon-start]="iconStart">
      <!-- Missing aria-label! -->
    </modern-button>
  `
})
export class BadButtonComponent {
  // ❌ TypeScript Error
  // Error: Type '{ iconStart: string; }' is missing the following
  // properties from type 'ButtonProps': ariaLabel
  buttonProps: ButtonProps = {
    iconStart: '🗑️'
  };
}
```

**VSCode Angular Language Service Shows:**
```
┌─────────────────────────────────────────────────────────────┐
│ bad-button.component.ts                               × TS  │
├─────────────────────────────────────────────────────────────┤
│ 11  buttonProps: ButtonProps = {                           │
│ 12    iconStart: '🗑️'                                       │
│          ~~~~~~~~~~~ [Red squiggly]                         │
│ 13  };                                                      │
│                                                             │
│ ⚠️  Type '{ iconStart: string; }' is not assignable to    │
│     type 'ButtonProps'                                      │
│                                                             │
│ 💡 Add property: ariaLabel                                 │
└─────────────────────────────────────────────────────────────┘
```

### ✅ The Solution: Angular with Type Safety

**File: `good-button.component.ts`**
```typescript
import { Component, OnInit } from '@angular/core';
import { ButtonProps, validateButtonAccessibility } from '@modern-basis/tokens';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-good-button',
  template: `
    <modern-button
      [attr.icon-start]="iconStart"
      [attr.aria-label]="ariaLabel">
      <!-- ✅ Accessible! -->
    </modern-button>
  `
})
export class GoodButtonComponent implements OnInit {
  // ✅ TypeScript Happy
  buttonProps: ButtonProps = {
    iconStart: '🗑️',
    ariaLabel: 'Delete item'
  };

  ngOnInit() {
    // Development-time validation
    if (!environment.production) {
      const result = validateButtonAccessibility(this.buttonProps);

      if (!result.isValid) {
        console.error('[Button]', result.errors);
      }
    }
  }
}
```

---

## Side-by-Side Comparison: Developer Journey

### Without Modern Basis Validation

```
Day 1:  Developer writes <button>🗑️</button>
        ✓ TypeScript compiles
        ✓ Tests pass
        ✓ PR approved

Week 2: Code deployed to production
        ✓ No errors in logs

Week 4: Accessibility audit
        ❌ WCAG 2.1 violation found
        ❌ Icon-only button lacks accessible name

Week 5: Emergency fix required
        - Find all instances in codebase
        - Write migration script
        - Update 47 components
        - Full regression testing
        - Emergency deployment

Cost:   ~40 hours of engineering time
        Compliance risk
        User impact
```

### With Modern Basis Validation

```
Day 1:  Developer writes <Button iconStart="🗑️"
        ❌ TypeScript error: "Property 'ariaLabel' is required"

        Developer hovers over iconStart prop
        📖 Sees documentation: "Icon-only buttons require ariaLabel"

        Developer adds: ariaLabel="Delete item"
        ✓ TypeScript compiles
        ✓ Tests pass
        ✓ PR approved

Week 2: Code deployed to production
        ✓ Fully WCAG compliant

Week 4: Accessibility audit
        ✅ Zero violations
        ✅ All buttons accessible

Cost:   ~30 seconds extra development time
        Zero compliance risk
        Perfect user experience
```

---

## How to Demo This to Stakeholders

### Setup (5 minutes before meeting):

1. Open VSCode with one of these examples
2. Open browser with http://localhost:3000 (if showing runtime)
3. Have dev tools console visible

### Demo Flow (10 minutes):

**Part 1: Show the Problem (2 min)**
1. Show `BadButton` file with TypeScript error
2. Point out red squiggly line
3. "Notice the code won't even compile - we catch this before runtime"

**Part 2: Show the Guidance (3 min)**
1. Hover over the prop with error
2. "See this documentation? It appears exactly when the developer needs it"
3. "It shows examples of both correct and incorrect usage"
4. "The developer doesn't need to leave their IDE or check docs"

**Part 3: Show the Fix (2 min)**
1. Add `ariaLabel` property
2. "Error disappears immediately"
3. "TypeScript autocomplete helped suggest this property"
4. "Developer learned accessibility best practice through this interaction"

**Part 4: Show Runtime Validation (3 min)**
1. Open browser with app running
2. Show console with validation output
3. "For dynamic props from APIs, runtime validation catches edge cases"
4. "Only runs in development mode - zero cost in production"

### Key Talking Points:

- **Shift Left**: "We catch issues in the IDE, not in production"
- **Education**: "Developers learn best practices through tooltips"
- **Consistency**: "Same validation across React, Vue, and Angular"
- **ROI**: "30 seconds now vs 40 hours later"

---

## Screenshots You Should Take

To include in presentations:

1. **TypeScript Error**: Red squiggly with error message
2. **Hover Tooltip**: Rich JSDoc documentation
3. **Autocomplete**: IDE suggesting `ariaLabel`
4. **Green Checkmark**: Code compiling successfully
5. **Console Output**: Browser dev tools with validation

---

## Questions Stakeholders Will Ask

**Q: "What if developers ignore the errors?"**
A: "TypeScript errors prevent code from compiling. It won't build, so it can't be deployed. There's no 'ignore' button."

**Q: "Does this slow down development?"**
A: "It adds about 30 seconds to write `ariaLabel='Delete'`. But it saves hours of debugging and fixing later. Net positive."

**Q: "What about legacy code?"**
A: "We can gradually adopt this. New components use strict types. Old components can use the flat type until migrated."

**Q: "Does this work with our CI/CD pipeline?"**
A: "Yes. TypeScript compilation is part of your build process. Inaccessible code won't pass CI checks."

**Q: "Can developers override this for special cases?"**
A: "Yes, but it requires explicit type assertion, which leaves a code smell and shows up in PR reviews."