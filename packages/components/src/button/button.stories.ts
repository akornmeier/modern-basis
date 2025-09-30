import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { expect, userEvent } from '@storybook/test';
import type { ButtonPropsFlat, ButtonVariant, ButtonSize } from './types';

// Import the web component
import './button';

/**
 * Type-safe args interface combining ButtonPropsFlat with Storybook actions
 * Uses ButtonPropsFlat for story args since it's an extendable interface
 */
interface ButtonStoryArgs extends ButtonPropsFlat {
  /** Button text content */
  children?: string;
  onClick?: () => void;
}

const meta: Meta<ButtonStoryArgs> = {
  title: 'Components/Button',
  component: 'modern-button',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A universal button component that works across frameworks. Built with Lit web components and following DaisyUI token structure.'
      }
    }
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Button text content'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'accent', 'neutral', 'info', 'success', 'warning', 'error', 'ghost', 'link'] as const satisfies ButtonVariant[],
      description: 'Visual variant of the button'
    },
    buttonStyle: {
      control: 'select',
      options: ['solid', 'outline', 'dash', 'soft'] as const,
      description: 'Style of the button'
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as const satisfies ButtonSize[],
      description: 'Size of the button'
    },
    modifier: {
      control: 'select',
      options: ['wide', 'block', 'square', 'circle'] as const,
      description: 'Layout modifier for the button'
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button'
    },
    loading: {
      control: 'boolean',
      description: 'Show loading state'
    },
    active: {
      control: 'boolean',
      description: 'Active (pressed) state'
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'] as const,
      description: 'Button type for forms'
    },
    'ariaLabel': {
      control: 'text',
      description: 'ARIA label for accessibility'
    },
    onClick: { action: 'clicked' }
  }
};

export default meta;
type Story = StoryObj<ButtonStoryArgs>;

// Default story
export const Default: Story = {
  args: {
    children: 'Default Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      button-style=${ifDefined(args.buttonStyle)}
      size=${ifDefined(args.size)}
      modifier=${ifDefined(args.modifier)}
      type=${ifDefined(args.type)}
      aria-label=${ifDefined(args.ariaLabel)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
      ?active=${args.active}
    >
      ${args.children || 'Button Text'}
    </modern-button>
  `,
  play: async ({ canvasElement }) => {
    const webComponent = canvasElement.querySelector('modern-button');
    const shadowButton = webComponent?.shadowRoot?.querySelector('button');

    // Test button is visible and enabled
    await expect(shadowButton).toBeVisible();
    await expect(shadowButton).toBeEnabled();

    // Test click interaction on the web component
    await userEvent.click(webComponent!);

    // Test hover interaction
    await userEvent.hover(webComponent!);

    // Test unhover
    await userEvent.unhover(webComponent!);
  }
};

// Variant stories
export const Primary: Story = {
  args: {
    variant: 'primary',
    loading: false
  },
  render: (args) => html`<modern-button variant=${ifDefined(args.variant)}>Primary</modern-button>`
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
  render: (args) => html`<modern-button variant=${ifDefined(args.variant)}>Secondary</modern-button>`
};

export const Accent: Story = {
  args: { variant: 'accent' },
  render: (args) => html`<modern-button variant=${ifDefined(args.variant)}>Accent</modern-button>`
};

export const Neutral: Story = {
  args: { variant: 'neutral' },
  render: (args) => html`<modern-button variant=${ifDefined(args.variant)}>Neutral</modern-button>`
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
  render: (args) => html`<modern-button variant=${ifDefined(args.variant)}>Ghost</modern-button>`
};

export const Link: Story = {
  args: { variant: 'link' },
  render: (args) => html`<modern-button variant=${ifDefined(args.variant)}>Link</modern-button>`
};

// Size stories
export const Sizes: Story = {
  render: () => html`
    <div class="flex gap-4 items-center flex-wrap">
      <modern-button size="xs">Extra Small</modern-button>
      <modern-button size="sm">Small</modern-button>
      <modern-button size="md">Medium</modern-button>
      <modern-button size="lg">Large</modern-button>
      <modern-button size="xl">Extra Large</modern-button>
    </div>
  `
};

// State stories
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => html`
    <div class="flex gap-4 flex-wrap">
      <modern-button variant="primary" ?disabled=${args.disabled}>Primary Disabled</modern-button>
      <modern-button variant="secondary" ?disabled=${args.disabled}>Secondary Disabled</modern-button>
      <modern-button variant="accent" ?disabled=${args.disabled}>Accent Disabled</modern-button>
    </div>
  `,
  play: async ({ canvasElement }) => {
    const webComponents = canvasElement.querySelectorAll('modern-button');

    // Test all buttons are disabled
    for (const component of webComponents) {
      const shadowButton = component.shadowRoot?.querySelector('button');
      await expect(shadowButton).toBeDisabled();

      // Verify disabled buttons don't respond to clicks
      const clickPromise = userEvent.click(component).catch(() => {
        // Expected to fail for disabled buttons
      });
      await clickPromise;
    }
  }
};

export const Loading: Story = {
  args: { loading: true },
  render: (args) => html`
    <div class="flex gap-4 flex-wrap">
      <modern-button variant="primary" ?loading=${args.loading}>Primary Loading</modern-button>
      <modern-button variant="secondary" ?loading=${args.loading}>Secondary Loading</modern-button>
      <modern-button variant="accent" ?loading=${args.loading}>Accent Loading</modern-button>
    </div>
  `,
  play: async ({ canvasElement }) => {
    const webComponents = canvasElement.querySelectorAll('modern-button');

    // Test all buttons have loading state
    for (const component of webComponents) {
      const shadowButton = component.shadowRoot?.querySelector('button');

      // Loading buttons should be disabled
      await expect(shadowButton).toBeDisabled();

      // Loading buttons should have aria-busy attribute
      await expect(shadowButton).toHaveAttribute('aria-busy', 'true');
    }
  }
};

// Combination stories
export const AllVariants: Story = {
  render: () => html`
    <div class="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      <modern-button variant="primary">Primary</modern-button>
      <modern-button variant="secondary">Secondary</modern-button>
      <modern-button variant="accent">Accent</modern-button>
      <modern-button variant="neutral">Neutral</modern-button>
      <modern-button variant="ghost">Ghost</modern-button>
      <modern-button variant="link">Link</modern-button>
    </div>
  `
};

export const AllStates: Story = {
  render: () => html`
    <div class="grid gap-4 grid-cols-1 md:grid-cols-3">
      <modern-button>Default</modern-button>
      <modern-button disabled>Disabled</modern-button>
      <modern-button loading>Loading</modern-button>
    </div>
  `
};

// Accessibility interaction tests
export const KeyboardAccessibility: Story = {
  args: {
    children: 'Keyboard Test Button',
    variant: 'primary'
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      size=${ifDefined(args.size)}
    >
      ${args.children}
    </modern-button>
  `,
  play: async ({ canvasElement }) => {
    const webComponent = canvasElement.querySelector('modern-button');
    const shadowButton = webComponent?.shadowRoot?.querySelector('button');

    // Test button is focusable
    shadowButton?.focus();
    await expect(shadowButton).toHaveFocus();

    // Test Enter key activation
    await userEvent.keyboard('{Enter}');

    // Test Space key activation
    await userEvent.keyboard(' ');

    // Test Tab navigation (button should lose focus when tabbing away)
    await userEvent.tab();
    await expect(shadowButton).not.toHaveFocus();

    // Test Shift+Tab navigation (back to button)
    await userEvent.tab({ shift: true });
    await expect(shadowButton).toHaveFocus();
  }
};

export const ActiveState: Story = {
  args: {
    children: 'Active Button',
    variant: 'primary',
    active: true
  },
  render: (args) => html`
    <modern-button
      variant=${ifDefined(args.variant)}
      ?active=${args.active}
    >
      ${args.children}
    </modern-button>
  `,
  play: async ({ canvasElement }) => {
    const webComponent = canvasElement.querySelector('modern-button');
    const shadowButton = webComponent?.shadowRoot?.querySelector('button');

    // Test active state is properly set
    await expect(shadowButton).toHaveAttribute('aria-pressed', 'true');
    await expect(shadowButton).toBeEnabled();

    // Test button is still clickable in active state
    await userEvent.click(webComponent!);
  }
};