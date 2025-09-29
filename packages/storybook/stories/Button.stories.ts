import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { ButtonVariant, ButtonSize } from '@modern-basis/components';

// Import the web component
import '@modern-basis/components';

const meta: Meta = {
  title: 'Components/Button',
  component: 'modern-button',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A universal button component that works across frameworks. Built with Lit web components and following DaisyUI token structure.'
      }
    }
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'accent', 'neutral', 'ghost', 'link'],
      description: 'Visual variant of the button'
    },
    size: {
      control: 'select', 
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Size of the button'
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button'
    },
    loading: {
      control: 'boolean',
      description: 'Show loading state'
    },
    onClick: { action: 'clicked' }
  }
};

export default meta;
type Story = StoryObj;

// Default story
export const Default: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false
  },
  render: (args) => {
    return `
      <modern-button
        variant="${args.variant}"
        size="${args.size}"
        ${args.disabled ? 'disabled' : ''}
        ${args.loading ? 'loading' : ''}
      >
        Button Text
      </modern-button>
    `;
  }
};

// Variant stories
export const Primary: Story = {
  args: { variant: 'primary' },
  render: (args) => `<modern-button variant="${args.variant}">Primary</modern-button>`
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
  render: (args) => `<modern-button variant="${args.variant}">Secondary</modern-button>`
};

export const Accent: Story = {
  args: { variant: 'accent' },
  render: (args) => `<modern-button variant="${args.variant}">Accent</modern-button>`
};

export const Neutral: Story = {
  args: { variant: 'neutral' },
  render: (args) => `<modern-button variant="${args.variant}">Neutral</modern-button>`
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
  render: (args) => `<modern-button variant="${args.variant}">Ghost</modern-button>`
};

export const Link: Story = {
  args: { variant: 'link' },
  render: (args) => `<modern-button variant="${args.variant}">Link</modern-button>`
};

// Size stories
export const Sizes: Story = {
  render: () => `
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
  render: (args) => `
    <div class="flex gap-4 flex-wrap">
      <modern-button variant="primary" ${args.disabled ? 'disabled' : ''}>Primary Disabled</modern-button>
      <modern-button variant="secondary" ${args.disabled ? 'disabled' : ''}>Secondary Disabled</modern-button>
      <modern-button variant="accent" ${args.disabled ? 'disabled' : ''}>Accent Disabled</modern-button>
    </div>
  `
};

export const Loading: Story = {
  args: { loading: true },
  render: (args) => `
    <div class="flex gap-4 flex-wrap">
      <modern-button variant="primary" ${args.loading ? 'loading' : ''}>Primary Loading</modern-button>
      <modern-button variant="secondary" ${args.loading ? 'loading' : ''}>Secondary Loading</modern-button>
      <modern-button variant="accent" ${args.loading ? 'loading' : ''}>Accent Loading</modern-button>
    </div>
  `
};

// Combination stories
export const AllVariants: Story = {
  render: () => `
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
  render: () => `
    <div class="grid gap-4 grid-cols-1 md:grid-cols-3">
      <modern-button>Default</modern-button>
      <modern-button disabled>Disabled</modern-button>
      <modern-button loading>Loading</modern-button>
    </div>
  `
};

// Interactive stories for testing
export const InteractiveTest: Story = {
  render: () => {
    setTimeout(() => {
      const buttons = document.querySelectorAll('modern-button');
      buttons.forEach((button, index) => {
        if (index === 0) {
          button.addEventListener('click', () => alert('Primary clicked!'));
        } else if (index === 1) {
          button.addEventListener('click', () => console.log('Secondary clicked!'));
        }
      });
    }, 100);

    return `
      <div class="card bg-base-100 border border-base-300 w-full max-w-md">
        <div class="card-body gap-4">
          <modern-button variant="primary">
            Click Me (Primary)
          </modern-button>

          <modern-button variant="secondary">
            Console Log (Secondary)
          </modern-button>

          <modern-button variant="accent" disabled>
            Disabled (Should Not Click)
          </modern-button>

          <modern-button variant="neutral" loading>
            Loading (Should Not Click)
          </modern-button>
        </div>
      </div>
    `;
  }
};

// Accessibility testing story
export const AccessibilityTest: Story = {
  render: () => `
    <div class="card bg-base-100 border border-base-300 w-full max-w-lg">
      <div class="card-body gap-4">
        <h3 class="card-title">Accessibility Features</h3>
        <modern-button aria-label="Custom aria label">Button with ARIA label</modern-button>
        <modern-button role="button" tabindex="0">Explicit role and tabindex</modern-button>
        <modern-button>Keyboard navigable (try Tab and Enter)</modern-button>
      </div>
    </div>
  `
};

// Performance testing story
export const PerformanceTest: Story = {
  render: () => {
    const variants = ['primary', 'secondary', 'accent', 'neutral', 'ghost'];
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];

    const buttons = Array.from({ length: 50 }, (_, i) => {
      const variant = variants[i % 5];
      const size = sizes[i % 5];
      return `<modern-button variant="${variant}" size="${size}">Button ${i + 1}</modern-button>`;
    }).join('');

    return `
      <div class="space-y-4">
        <div class="grid gap-2 grid-cols-2 md:grid-cols-4 lg:grid-cols-6 max-h-96 overflow-y-auto p-4 bg-base-100 rounded-lg border border-base-300">
          ${buttons}
        </div>
        <div class="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span><strong>Performance Test:</strong> 50 buttons with mixed variants and sizes. Should render in &lt;50ms per constitutional requirements.</span>
        </div>
      </div>
    `;
  }
};

// Design token validation story
export const DesignTokens: Story = {
  render: () => `
    <div class="space-y-8">
      <div class="card bg-base-100 border border-base-300">
        <div class="card-body">
          <h3 class="card-title">Color Tokens (DaisyUI Structure)</h3>
          <div class="flex gap-4 flex-wrap">
            <modern-button variant="primary">Primary Color</modern-button>
            <modern-button variant="secondary">Secondary Color</modern-button>
            <modern-button variant="accent">Accent Color</modern-button>
            <modern-button variant="neutral">Neutral Color</modern-button>
          </div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body">
          <h3 class="card-title">Size Tokens</h3>
          <div class="flex gap-4 items-center flex-wrap">
            <modern-button size="xs">XS</modern-button>
            <modern-button size="sm">SM</modern-button>
            <modern-button size="md">MD</modern-button>
            <modern-button size="lg">LG</modern-button>
            <modern-button size="xl">XL</modern-button>
          </div>
        </div>
      </div>

      <div class="card bg-base-100 border border-base-300">
        <div class="card-body">
          <h3 class="card-title">Radius Tokens</h3>
          <p class="mb-4">Border radius should follow DaisyUI --radius-* token structure</p>
          <modern-button>Check border radius</modern-button>
        </div>
      </div>
    </div>
  `
};

// Framework integration preview stories
export const AngularPreview: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Preview of how this component will look when used in Angular applications'
      }
    }
  },
  render: () => `
    <div class="card bg-base-100 border-2 border-dashed border-base-300">
      <div class="card-body">
        <h4 class="card-title">Angular Integration Preview</h4>
        <p class="mb-4">In Angular, this will be used as:</p>
        <div class="mockup-code bg-base-200 mb-4">
          <pre><code>&lt;modern-button variant="primary" [disabled]="isDisabled"&gt;
  Angular Button
&lt;/modern-button&gt;</code></pre>
        </div>
        <modern-button variant="primary">Angular Button Preview</modern-button>
      </div>
    </div>
  `
};

export const VuePreview: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Preview of how this component will look when used in Vue applications'
      }
    }
  },
  render: () => `
    <div class="card bg-base-100 border-2 border-dashed border-base-300">
      <div class="card-body">
        <h4 class="card-title">Vue Integration Preview</h4>
        <p class="mb-4">In Vue, this will be used as:</p>
        <div class="mockup-code bg-base-200 mb-4">
          <pre><code>&lt;Button variant="primary" :disabled="isDisabled"&gt;
  Vue Button
&lt;/Button&gt;</code></pre>
        </div>
        <modern-button variant="primary">Vue Button Preview</modern-button>
      </div>
    </div>
  `
};