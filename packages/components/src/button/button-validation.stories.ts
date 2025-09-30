/**
 * Button Runtime Validation Stories
 * Demonstrates runtime validation API from @modern-basis/tokens
 */

import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { validateButtonAccessibility } from '@modern-basis/tokens';
import type { ButtonProps, ButtonPropsFlat } from './types';
import './button';

const meta: Meta<ButtonPropsFlat> = {
  title: 'Components/Button/Runtime Validation',
  component: 'modern-button',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Runtime Accessibility Validation

Modern Basis provides runtime validation functions to check button accessibility.

## API

\`\`\`typescript
import { validateButtonAccessibility } from '@modern-basis/tokens';

const result = validateButtonAccessibility({
  iconStart: 'trash',
  // Missing ariaLabel
});

// result.isValid = false
// result.errors = ["Icon-only buttons require ariaLabel..."]
// result.warnings = []
\`\`\`

## Use Cases

- ✅ Validate props from APIs/databases
- ✅ Framework boundary validation
- ✅ Development-time checks
- ✅ Custom linting rules
        `,
      },
    },
  },
};

export default meta;

type Story = StoryObj<ButtonPropsFlat>;

/**
 * Interactive validation demo
 * Try removing ariaLabel to see validation fail
 */
export const InteractiveValidation: Story = {
  args: {
    variant: 'ghost',
    ariaLabel: 'Delete item',
  },
  render: (args) => {
    // Simulate runtime validation
    const props: Partial<ButtonProps> = {
      iconStart: '🗑️',
      ...(args.ariaLabel && { ariaLabel: args.ariaLabel }),
    };

    const validation = validateButtonAccessibility(props);

    return html`
      <div class="card bg-base-200 shadow-xl max-w-2xl">
        <div class="card-body">
          <h2 class="card-title">Interactive Validation Demo</h2>
          <p class="text-sm mb-4">Try removing the aria-label using the controls below to see validation fail.</p>

          <div class="divider">Button Preview</div>
          <div class="flex gap-4 items-center">
            <modern-button
              variant=${ifDefined(args.variant)}
              aria-label=${ifDefined(args.ariaLabel)}>
              🗑️
            </modern-button>
            ${validation.isValid
              ? html`<div class="badge badge-success">Valid</div>`
              : html`<div class="badge badge-error">Invalid</div>`
            }
          </div>

          <div class="divider">Validation Result</div>
          ${!validation.isValid || validation.warnings.length > 0 ? html`
            <div role="alert" class="${validation.isValid ? 'alert alert-warning' : 'alert alert-error'}">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div class="text-sm">
                ${validation.errors.length > 0 ? html`
                  <div class="font-bold">Errors:</div>
                  <ul class="list-disc list-inside mt-1">
                    ${validation.errors.map(error => html`<li>${error}</li>`)}
                  </ul>
                ` : ''}
                ${validation.warnings.length > 0 ? html`
                  <div class="font-bold mt-2">Warnings:</div>
                  <ul class="list-disc list-inside mt-1">
                    ${validation.warnings.map(warning => html`<li>${warning}</li>`)}
                  </ul>
                ` : ''}
              </div>
            </div>
          ` : html`
            <div role="alert" class="alert alert-success">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm">All accessibility checks passed!</span>
            </div>
          `}

          <div class="divider">Props Being Validated</div>
          <div class="mockup-code text-xs">
            <pre><code>${JSON.stringify(props, null, 2)}</code></pre>
          </div>
        </div>
      </div>
    `;
  },
  parameters: {
    docs: {
      description: {
        story: `
Try changing the controls to see validation in action:

1. **Remove ariaLabel** → See validation error
2. **Add ariaLabel** → Validation passes
        `,
      },
    },
  },
};

/**
 * All validation scenarios
 */
export const ValidationScenarios: Story = {
  render: () => {
    const scenarios = [
      {
        name: '✅ Icon with ariaLabel',
        props: {
          iconStart: 'trash',
          ariaLabel: 'Delete item',
        },
      },
      {
        name: '❌ Icon without ariaLabel',
        props: {
          iconStart: 'trash',
        },
      },
      {
        name: '✅ Text button',
        props: {
          children: 'Save',
        },
      },
      {
        name: '⚠️ Square without ariaLabel',
        props: {
          modifier: 'square' as const,
        },
      },
      {
        name: '✅ Square with ariaLabel',
        props: {
          modifier: 'square' as const,
          ariaLabel: 'Add item',
        },
      },
      {
        name: '⚠️ Loading without communication',
        props: {
          loading: true,
          children: 'Save',
        },
      },
      {
        name: '✅ Loading with ariaLabel',
        props: {
          loading: true,
          children: 'Save',
          ariaLabel: 'Saving changes, please wait',
        },
      },
      {
        name: '⚠️ Disabled without explanation',
        props: {
          disabled: true,
          children: 'Save',
        },
      },
      {
        name: '✅ Disabled with explanation',
        props: {
          disabled: true,
          children: 'Save',
          ariaLabel: 'Save disabled, form has errors',
        },
      },
    ];

    return html`
      <div class="grid gap-4">
        ${scenarios.map(scenario => {
          const validation = validateButtonAccessibility(scenario.props);
          const hasIssues = !validation.isValid || validation.warnings.length > 0;

          return html`
            <div class="card ${hasIssues ? 'bg-error/10' : 'bg-success/10'} shadow">
              <div class="card-body compact">
                <h3 class="card-title text-sm">${scenario.name}</h3>

                <div class="grid gap-3 text-xs">
                  <div>
                    <div class="font-bold mb-1">Props:</div>
                    <div class="mockup-code text-xs">
                      <pre><code>${JSON.stringify(scenario.props, null, 2)}</code></pre>
                    </div>
                  </div>

                  <div>
                    <div class="font-bold mb-1">Validation Result:</div>
                    <div class="flex items-center gap-2 mb-2">
                      ${validation.isValid
                        ? html`<div class="badge badge-success badge-sm">Valid</div>`
                        : html`<div class="badge badge-error badge-sm">Invalid</div>`
                      }
                    </div>

                    ${validation.errors.length > 0 ? html`
                      <div class="alert alert-error py-2">
                        <div class="text-xs">
                          <div class="font-bold">Errors:</div>
                          <ul class="list-disc list-inside mt-1">
                            ${validation.errors.map(e => html`<li>${e}</li>`)}
                          </ul>
                        </div>
                      </div>
                    ` : ''}

                    ${validation.warnings.length > 0 ? html`
                      <div class="alert alert-warning py-2 ${validation.errors.length > 0 ? 'mt-2' : ''}">
                        <div class="text-xs">
                          <div class="font-bold">Warnings:</div>
                          <ul class="list-disc list-inside mt-1">
                            ${validation.warnings.map(w => html`<li>${w}</li>`)}
                          </ul>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                </div>
              </div>
            </div>
          `;
        })}
      </div>
    `;
  },
  parameters: {
    docs: {
      description: {
        story: 'Comprehensive validation scenarios showing errors and warnings for different button configurations.',
      },
    },
  },
};

/**
 * Code example demonstrating API usage
 */
export const CodeExample: Story = {
  render: () => html`
    <div style="display: grid; gap: 1.5rem;">
      <div>
        <h3>TypeScript Example</h3>
        <pre style="padding: 1rem; background: #282c34; color: #abb2bf; border-radius: 0.5rem; overflow: auto; font-size: 0.875rem;"><code>import { validateButtonAccessibility } from '@modern-basis/tokens';

// Validate button props
const result = validateButtonAccessibility({
  iconStart: 'trash',
  // Missing ariaLabel - validation will fail
});

if (!result.isValid) {
  console.error('Validation failed:', result.errors);
  // ["Icon-only buttons require ariaLabel for screen reader accessibility..."]
}

// Show warnings
if (result.warnings.length > 0) {
  console.warn('Accessibility warnings:', result.warnings);
}</code></pre>
      </div>

      <div>
        <h3>React Integration Example</h3>
        <pre style="padding: 1rem; background: #282c34; color: #abb2bf; border-radius: 0.5rem; overflow: auto; font-size: 0.875rem;"><code>import { validateButtonAccessibility } from '@modern-basis/tokens';
import { useEffect } from 'react';

function Button(props) {
  useEffect(() => {
    // Validate in development
    if (process.env.NODE_ENV === 'development') {
      const validation = validateButtonAccessibility(props);

      if (!validation.isValid) {
        console.error('Button validation failed:', validation.errors);
      }

      if (validation.warnings.length > 0) {
        console.warn('Button warnings:', validation.warnings);
      }
    }
  }, [props]);

  return <modern-button {...props} />;
}</code></pre>
      </div>

      <div>
        <h3>Vue Integration Example</h3>
        <pre style="padding: 1rem; background: #282c34; color: #abb2bf; border-radius: 0.5rem; overflow: auto; font-size: 0.875rem;"><code>import { validateButtonAccessibility } from '@modern-basis/tokens';
import { watch } from 'vue';

export default {
  props: ['iconStart', 'ariaLabel', 'children'],
  setup(props) {
    // Validate when props change
    watch(() => props, (newProps) => {
      if (process.env.NODE_ENV === 'development') {
        const validation = validateButtonAccessibility(newProps);

        if (!validation.isValid) {
          console.error('Button validation failed:', validation.errors);
        }
      }
    }, { immediate: true });
  }
}</code></pre>
      </div>
    </div>
  `,
  parameters: {
    docs: {
      description: {
        story: 'Examples of integrating runtime validation in different frameworks.',
      },
    },
  },
};