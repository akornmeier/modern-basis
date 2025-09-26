# Quickstart: Type-Safe Design Token Schema Enforcement

## Overview
This quickstart guide demonstrates the implementation and usage of type-safe design token schema enforcement in the Modern Basis design system.

## Prerequisites
- Node.js 20+ installed
- pnpm package manager
- Modern Basis design system repository cloned
- Basic familiarity with TypeScript and design tokens

## Installation

1. **Install dependencies**:
   ```bash
   cd modern-basis
   pnpm install
   ```

2. **Install schema validation packages**:
   ```bash
   pnpm add -D @modern-basis/token-schemas zod colorjs.io
   ```

## Quick Start Steps

### Step 1: Define a Token Schema

Create a Zod schema for color tokens with WCAG compliance validation:

```typescript
// packages/token-schemas/src/color-schema.ts
import { z } from 'zod';
import { ColorJS } from 'colorjs.io';

// Base color value validation
const hexColorRegex = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;

// Brand approved colors
const BRAND_COLORS = ['#007ACC', '#FF6B35', '#4CAF50', '#F44336'] as const;

// WCAG contrast validation function
function validateContrastRatio(color: string, requiredRatio = 4.5): boolean {
  try {
    const colorObj = new ColorJS(color);
    const whiteContrast = colorObj.contrast('white');
    const blackContrast = colorObj.contrast('black');
    return Math.max(whiteContrast, blackContrast) >= requiredRatio;
  } catch {
    return false;
  }
}

// Color token schema
export const colorTokenSchema = z.object({
  name: z.string().min(1, 'Token name is required'),
  value: z.string()
    .regex(hexColorRegex, 'Color must be valid hex format (#RRGGBB or #RRGGBBAA)')
    .refine(
      (color) => validateContrastRatio(color),
      'Color contrast ratio must meet WCAG AA standards (4.5:1)'
    ),
  type: z.literal('color'),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  aliases: z.array(z.string()).default([]),
  deprecated: z.boolean().default(false),
  metadata: z.object({
    category: z.string(),
    usage: z.array(z.string()).default([]),
    platforms: z.array(z.string()).default(['web']),
    accessibility: z.object({
      contrastRatio: z.number().optional(),
      focusable: z.boolean().optional()
    }).optional(),
    brand: z.object({
      approved: z.boolean(),
      approvalDate: z.string().datetime().optional(),
      approver: z.string().optional()
    }).optional()
  })
});

// Brand compliance refinement (warning level)
export const brandCompliantColorSchema = colorTokenSchema.refine(
  (token) => BRAND_COLORS.includes(token.value as any),
  {
    message: 'Consider using approved brand colors: ' + BRAND_COLORS.join(', '),
    path: ['value']
  }
);

// Export TypeScript type
export type ColorToken = z.infer<typeof colorTokenSchema>;
```

### Step 2: Create Design Tokens

Define color tokens that conform to the Zod schema:

```typescript
// packages/tokens/src/colors.ts
import { ColorToken, colorTokenSchema } from '@modern-basis/token-schemas';

export const colorTokens: ColorToken[] = [
  {
    name: 'color-primary-500',
    value: '#007ACC',
    type: 'color',
    description: 'Primary brand color for interactive elements',
    tags: ['primary', 'interactive'],
    aliases: ['primary-blue'],
    deprecated: false,
    metadata: {
      category: 'brand',
      usage: ['buttons', 'links', 'focus-states'],
      platforms: ['web', 'mobile'],
      accessibility: {
        contrastRatio: 5.2,
        focusable: true
      },
      brand: {
        approved: true,
        approvalDate: '2025-01-15T00:00:00Z',
        approver: 'design-team'
      }
    }
  },
  {
    name: 'color-error-500',
    value: '#F44336',
    type: 'color',
    description: 'Error state color for alerts and validation',
    tags: ['semantic', 'error'],
    aliases: ['error-red'],
    deprecated: false,
    metadata: {
      category: 'semantic',
      usage: ['error-messages', 'validation', 'destructive-actions'],
      platforms: ['web', 'mobile'],
      accessibility: {
        contrastRatio: 4.7,
        focusable: false
      },
      brand: {
        approved: true,
        approvalDate: '2025-01-15T00:00:00Z',
        approver: 'design-team'
      }
    }
  }
];

// Validate tokens at compile time
colorTokens.forEach(token => {
  colorTokenSchema.parse(token); // Throws if invalid
});
```

### Step 3: Set Up Validation

Create validation setup using Zod in your build process:

```typescript
// packages/token-schemas/src/validator.ts
import { z } from 'zod';
import { colorTokenSchema, brandCompliantColorSchema } from './color-schema';
import { colorTokens } from '@modern-basis/tokens';

// Validation result types
export interface ValidationViolation {
  id: string;
  tokenName: string;
  severity: 'error' | 'warning';
  message: string;
  path: string[];
  location: {
    filePath: string;
    component: string;
    context: string;
  };
  detectedAt: string;
}

// Validate tokens against Zod schemas
export function validateTokens(): ValidationViolation[] {
  const violations: ValidationViolation[] = [];

  for (const token of colorTokens) {
    try {
      // Required validation (errors)
      colorTokenSchema.parse(token);

      // Brand compliance validation (warnings)
      const brandResult = brandCompliantColorSchema.safeParse(token);
      if (!brandResult.success) {
        brandResult.error.issues.forEach(issue => {
          violations.push({
            id: `${token.name}-brand-compliance`,
            tokenName: token.name,
            severity: 'warning',
            message: issue.message,
            path: issue.path.map(String),
            location: {
              filePath: 'packages/tokens/src/colors.ts',
              component: token.name,
              context: `Brand compliance check for ${token.name}`
            },
            detectedAt: new Date().toISOString()
          });
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        error.issues.forEach(issue => {
          violations.push({
            id: `${token.name}-${issue.path.join('.')}`,
            tokenName: token.name,
            severity: 'error',
            message: issue.message,
            path: issue.path.map(String),
            location: {
              filePath: 'packages/tokens/src/colors.ts',
              component: token.name,
              context: `Schema validation for ${token.name}`
            },
            detectedAt: new Date().toISOString()
          });
        });
      }
    }
  }

  return violations;
}

// Safe validation function for development
export function safeValidateToken(token: unknown) {
  const result = colorTokenSchema.safeParse(token);
  return {
    success: result.success,
    data: result.success ? result.data : null,
    errors: result.success ? [] : result.error.issues
  };
}
```

### Step 4: Integration with Build Process

Add validation to your build pipeline:

```typescript
// packages/token-schemas/scripts/validate-build.ts
import { validateTokens } from '../src/validator';

async function runValidation() {
  console.log('🔍 Validating design tokens...');

  const violations = validateTokens();

  if (violations.length === 0) {
    console.log('✅ All tokens valid!');
    process.exit(0);
  }

  console.log(`❌ Found ${violations.length} violations:`);

  const errors = violations.filter(v => v.severity === 'error');
  const warnings = violations.filter(v => v.severity === 'warning');

  warnings.forEach(violation => {
    console.warn(`⚠️  ${violation.tokenName}: ${violation.message}`);
  });

  errors.forEach(violation => {
    console.error(`🚫 ${violation.tokenName}: ${violation.message}`);
  });

  if (errors.length > 0) {
    console.error('Build failed due to token validation errors.');
    process.exit(1);
  }

  console.log('Build completed with warnings.');
}

runValidation().catch(console.error);
```

### Step 5: Add to Package Scripts

Update package.json to include Zod validation:

```json
{
  "scripts": {
    "validate:tokens": "tsx packages/token-schemas/scripts/validate-build.ts",
    "build": "pnpm validate:tokens && turbo build",
    "test:tokens": "vitest packages/token-schemas/tests/"
  }
}
```

### Step 6: Development Time Integration

Add ESLint rule for real-time Zod validation:

```typescript
// packages/token-schemas/eslint/token-validation.js
import { colorTokenSchema } from '../src/color-schema';

module.exports = {
  rules: {
    'valid-token-usage': {
      create(context) {
        return {
          Property(node) {
            if (node.key.name?.startsWith('color-')) {
              // Validate token usage in CSS-in-JS using Zod
              const tokenName = node.value.value;
              const mockToken = {
                name: tokenName,
                value: node.value.value,
                type: 'color',
                metadata: { category: 'unknown' }
              };

              const result = colorTokenSchema.safeParse(mockToken);
              if (!result.success) {
                context.report({
                  node,
                  message: `Invalid token: ${result.error.issues[0].message}`
                });
              }
            }
          }
        };
      }
    }
  }
};
```

## Testing the Implementation

### Test 1: Valid Token Validation
```bash
pnpm validate:tokens
# Expected: ✅ All tokens valid!
```

### Test 2: Invalid Token Detection
Add an invalid token to test Zod error detection:

```typescript
// Add to colorTokens array
{
  name: 'color-invalid',
  value: 'not-a-color',  // Invalid format
  type: 'color',
  metadata: { category: 'test' }
}
```

```bash
pnpm validate:tokens
# Expected: ❌ Found 1 violations: color-invalid: Color must be valid hex format (#RRGGBB or #RRGGBBAA)
```

### Test 3: Development Time Validation
Create a component using tokens:

```typescript
// Example component with token usage
const Button = styled.button`
  background-color: var(--color-primary-500);  // Valid
  border-color: var(--color-invalid);          // Should trigger ESLint warning
`;
```

## Expected Results

After completing this quickstart:

1. **Schema Definition**: Color tokens have defined validation rules
2. **Build Integration**: Invalid tokens prevent successful builds
3. **Development Feedback**: Real-time validation in IDE/editor
4. **Compliance Tracking**: WCAG and brand compliance automatically checked
5. **Error Reporting**: Clear, actionable error messages for violations

## Next Steps

1. **Extend schemas**: Add spacing, typography, and other token types
2. **Advanced rules**: Implement custom validation logic for complex requirements
3. **CI/CD integration**: Add validation to continuous integration pipeline
4. **Reporting dashboard**: Create compliance reports for design system governance
5. **Framework integration**: Add token validation to Angular, Vue, and React components

## Validation Scenarios

This quickstart validates the core user stories from the specification:

- ✅ **Schema Definition**: Maintainers can define schemas for color tokens
- ✅ **Validation Enforcement**: Invalid tokens are prevented from building
- ✅ **Clear Error Messages**: Specific feedback provided for violations
- ✅ **Multi-type Support**: Framework ready for all token types
- ✅ **Build/Dev Integration**: Validation works at both development and build time
- ✅ **Compliance Standards**: WCAG and brand standards enforced through schemas