/**
 * Button Accessibility Stories
 * Demonstrates compile-time and runtime validation of accessibility requirements
 */

import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { validateButtonAccessibility } from '@modern-basis/tokens';
import type { ButtonPropsFlat } from './types';
import './button';

const meta: Meta<ButtonPropsFlat> = {
  title: 'Components/Button/Accessibility',
  component: 'modern-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'accent', 'neutral', 'info', 'success', 'warning', 'error', 'ghost', 'link'],
      description: 'Button color variant',
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Button size',
    },
    buttonStyle: {
      control: 'select',
      options: ['solid', 'outline', 'ghost', 'link'],
      description: 'Button visual style',
    },
    modifier: {
      control: 'select',
      options: ['wide', 'block', 'square', 'circle'],
      description: 'Button layout modifier',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether button is disabled',
    },
    loading: {
      control: 'boolean',
      description: 'Whether button is in loading state',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible label (REQUIRED for icon-only buttons)',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
# Button Accessibility Validation

Modern Basis enforces WCAG accessibility standards at **compile-time** and **runtime**.

## Key Features

- ✅ **Icon-only buttons** MUST have \`ariaLabel\`
- ✅ **Loading state** should be communicated
- ✅ **Disabled state** should explain why
- ✅ **TypeScript** enforces rules at compile-time
- ✅ **Runtime validation** for dynamic scenarios

## Validation Rules

### Critical Errors (Block Compilation)
- Icon without text requires \`ariaLabel\`

### Warnings (Development Console)
- Square/circle buttons should have \`ariaLabel\`
- Loading buttons should communicate state
- Disabled buttons should explain reason
        `,
      },
    },
  },
};

export default meta;

type Story = StoryObj<ButtonPropsFlat>;

// ============================================================================
// ✅ GOOD Examples - Accessible Buttons
// ============================================================================

/**
 * ✅ Text button with proper accessible name from content
 */
export const TextButton: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      Save Changes
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: '✅ **Accessible**: Button text provides accessible name. No ariaLabel needed.',
      },
    },
  },
};

/**
 * ✅ Icon button with proper ariaLabel
 */
export const IconButtonWithLabel: Story = {
  args: {
    variant: 'ghost',
    size: 'md',
    ariaLabel: 'Delete item',
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      aria-label=${ifDefined(args.ariaLabel)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      🗑️
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: '✅ **Accessible**: Icon-only button has descriptive ariaLabel for screen readers.',
      },
    },
  },
};

/**
 * ✅ Icon + text button (ariaLabel optional)
 */
export const IconWithText: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      ✓ Save
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: '✅ **Accessible**: Text provides context, ariaLabel optional.',
      },
    },
  },
};

/**
 * ✅ Loading button with proper state communication
 */
export const LoadingWithLabel: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    loading: true,
    ariaLabel: 'Saving changes, please wait',
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      aria-label=${ifDefined(args.ariaLabel)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      Save
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: '✅ **Accessible**: Loading state communicated via ariaLabel.',
      },
    },
  },
};

/**
 * ✅ Disabled button with explanation
 */
export const DisabledWithReason: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: true,
    ariaLabel: 'Save disabled, form has validation errors',
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      aria-label=${ifDefined(args.ariaLabel)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      Save
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: '✅ **Accessible**: Disabled state explains why button cannot be activated.',
      },
    },
  },
};

// ============================================================================
// ⚠️ WARNING Examples - Accessibility Concerns
// ============================================================================

/**
 * ⚠️ Icon-only button without ariaLabel
 * TypeScript should show an error for this in strict mode
 */
export const IconButtonWithoutLabel: Story = {
  args: {
    variant: 'neutral',
    size: 'md',
  },
  render: (args) => {
    // Validate the button props
    const validation = validateButtonAccessibility({
      iconStart: '🗑️',
      ...(args.ariaLabel && { ariaLabel: args.ariaLabel }),
    });

    return html`
      <div class="card bg-base-200 shadow-xl max-w-2xl">
        <div class="card-body">
          <h2 class="card-title text-error">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Inaccessible Pattern
          </h2>

          <p class="text-sm">
            This icon-only button has no accessible label. Screen readers cannot understand what this button does, making it unusable for blind users.
          </p>

          <div class="flex gap-4 items-center my-4">
            <modern-button
              variant=${ifDefined(args.variant)}
              size=${ifDefined(args.size)}
              ?disabled=${args.disabled}
              ?loading=${args.loading}>
              🗑️
            </modern-button>
            <div class="badge badge-error">Missing aria-label</div>
          </div>

          ${!validation.isValid || validation.warnings.length > 0 ? html`
            <div role="alert" class="alert alert-warning">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div class="text-sm">
                <div class="font-bold">Runtime Validation Error</div>
                ${validation.errors.length > 0 ? html`
                  <ul class="list-disc list-inside mt-1">
                    ${validation.errors.map(error => html`<li>${error}</li>`)}
                  </ul>
                ` : ''}
                ${validation.warnings.length > 0 ? html`
                  <ul class="list-disc list-inside mt-1">
                    ${validation.warnings.map(warning => html`<li>${warning}</li>`)}
                  </ul>
                ` : ''}
              </div>
            </div>
          ` : ''}

          <div class="card-actions justify-end mt-4">
            <div class="text-sm text-base-content/70">
              <strong>Solution:</strong> Add <code class="bg-base-300 px-2 py-1 rounded">aria-label="Delete item"</code>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  parameters: {
    docs: {
      description: {
        story: `
⚠️ **Inaccessible**: Icon-only button missing ariaLabel.

**Problem**: Screen readers cannot understand what this button does.

**Solution**: Add \`ariaLabel="Delete item"\`

**Runtime Validation**: The validation box below the button shows the actual accessibility error detected by the \`validateButtonAccessibility\` function.

**TypeScript Error** (if using strict ButtonProps):
\`\`\`
Property 'ariaLabel' is required when 'iconStart' is present
and 'children' is not provided
\`\`\`
        `,
      },
    },
  },
};

/**
 * ⚠️ Square button without ariaLabel (likely icon-only)
 */
export const SquareButtonWithoutLabel: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    modifier: 'square',
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      modifier=${ifDefined(args.modifier)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      +
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: `
⚠️ **Warning**: Square/circle buttons typically contain only icons.

**Runtime Warning**: "Button with modifier='square' typically contains only an icon. Consider adding ariaLabel."

**Solution**: Add \`ariaLabel="Add item"\`
        `,
      },
    },
  },
};

/**
 * ⚠️ Loading button without state communication
 */
export const LoadingWithoutCommunication: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    loading: true,
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}>
      Save
    </modern-button>
  `,
  parameters: {
    docs: {
      description: {
        story: `
⚠️ **Warning**: Loading state not communicated to screen readers.

**Runtime Warning**: "Loading buttons should have loadingLabel or ariaLabel to communicate state."

**Solution**: Add \`ariaLabel="Saving changes, please wait"\` or \`loadingLabel="Saving..."\`
        `,
      },
    },
  },
};

// ============================================================================
// 📚 Comparison Examples
// ============================================================================

/**
 * Side-by-side comparison of accessible vs inaccessible patterns
 */
export const AccessibilityComparison: Story = {
  render: () => html`
    <div class="grid gap-4">
      <!-- Icon without ariaLabel -->
      <div class="card bg-error/10 shadow">
        <div class="card-body">
          <h3 class="card-title text-sm">❌ Inaccessible: Icon without ariaLabel</h3>
          <div class="flex gap-4 items-center my-2">
            <modern-button variant="ghost">🗑️</modern-button>
          </div>
          <div role="alert" class="alert alert-error py-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs">No ariaLabel - screen readers can't understand this button's purpose</span>
          </div>
        </div>
      </div>

      <!-- Icon with ariaLabel -->
      <div class="card bg-success/10 shadow">
        <div class="card-body">
          <h3 class="card-title text-sm">✅ Accessible: Icon with ariaLabel</h3>
          <div class="flex gap-4 items-center my-2">
            <modern-button variant="ghost" aria-label="Delete item">🗑️</modern-button>
          </div>
          <div role="alert" class="alert alert-success py-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs">Has ariaLabel - screen readers announce "Delete item"</span>
          </div>
        </div>
      </div>

      <!-- Square button without ariaLabel -->
      <div class="card bg-error/10 shadow">
        <div class="card-body">
          <h3 class="card-title text-sm">❌ Inaccessible: Square button without ariaLabel</h3>
          <div class="flex gap-4 items-center my-2">
            <modern-button variant="primary" modifier="square">+</modern-button>
          </div>
          <div role="alert" class="alert alert-error py-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs">Square button typically used for icons - missing ariaLabel</span>
          </div>
        </div>
      </div>

      <!-- Square button with ariaLabel -->
      <div class="card bg-success/10 shadow">
        <div class="card-body">
          <h3 class="card-title text-sm">✅ Accessible: Square button with ariaLabel</h3>
          <div class="flex gap-4 items-center my-2">
            <modern-button variant="primary" modifier="square" aria-label="Add new item">+</modern-button>
          </div>
          <div role="alert" class="alert alert-success py-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs">Square button with descriptive ariaLabel - fully accessible</span>
          </div>
        </div>
      </div>

      <!-- Disabled without explanation -->
      <div class="card bg-warning/10 shadow">
        <div class="card-body">
          <h3 class="card-title text-sm">⚠️ Poor UX: Disabled without explanation</h3>
          <div class="flex gap-4 items-center my-2">
            <modern-button variant="primary" disabled>Save</modern-button>
          </div>
          <div role="alert" class="alert alert-warning py-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span class="text-xs">Disabled without explanation - users don't know why they can't interact</span>
          </div>
        </div>
      </div>

      <!-- Disabled with explanation -->
      <div class="card bg-success/10 shadow">
        <div class="card-body">
          <h3 class="card-title text-sm">✅ Good UX: Disabled with explanation</h3>
          <div class="flex gap-4 items-center my-2">
            <modern-button variant="primary" disabled aria-label="Save disabled, form has errors">Save</modern-button>
          </div>
          <div role="alert" class="alert alert-success py-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs">Disabled with helpful explanation - users understand the constraint</span>
          </div>
        </div>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of accessible vs inaccessible button patterns using DaisyUI cards and alerts.',
      },
    },
  },
};