import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { ThemeSwitcherProps, ControllerType, ThemeId } from './types';

// Import the web component
import './index';

/**
 * Type-safe args interface for theme-switcher stories
 */
interface ThemeSwitcherStoryArgs extends ThemeSwitcherProps {
  // Add any story-specific args here if needed
}

const meta: Meta<ThemeSwitcherStoryArgs> = {
  title: 'Components/Theme Switcher',
  component: 'theme-switcher',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A Modern Basis abstraction of DaisyUI\'s theme-controller component. Type-safe theme switching restricted to our design system tokens (modern-light, modern-dark, modern-high-contrast). Supports multiple controller types: radio, checkbox, toggle, and dropdown.'
      }
    }
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['radio', 'checkbox', 'toggle', 'dropdown'] as const satisfies ControllerType[],
      description: 'Controller type - determines UI presentation'
    },
    availableThemes: {
      control: 'object',
      description: 'Array of available theme IDs (restricted to design system tokens)'
    },
    defaultTheme: {
      control: 'select',
      options: ['modern-light', 'modern-dark', 'modern-high-contrast'] as const satisfies ThemeId[],
      description: 'Default theme if no saved preference or system preference'
    },
    showLabels: {
      control: 'boolean',
      description: 'Whether to show text labels'
    },
    showIcons: {
      control: 'boolean',
      description: 'Whether to show theme icons'
    }
  }
};

export default meta;
type Story = StoryObj<ThemeSwitcherStoryArgs>;

// Radio Controller (default) - supports all 3 themes
export const RadioController: Story = {
  args: {
    type: 'radio',
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark,modern-high-contrast';

    return html`
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Radio Controller</h3>
          <p class="mb-4">DaisyUI theme-controller with radio buttons. Supports multiple themes.</p>

          <theme-switcher
            type=${ifDefined(args.type)}
            available-themes=${ifDefined(themesAttr)}
            default-theme=${ifDefined(args.defaultTheme)}
            ?show-labels=${args.showLabels}
            ?show-icons=${args.showIcons}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Radio controller uses DaisyUI's join classes for grouped buttons.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Checkbox Controller - switches between 2 themes
export const CheckboxController: Story = {
  args: {
    type: 'checkbox',
    availableThemes: ['modern-light', 'modern-dark'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark';

    return html`
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Checkbox Controller</h3>
          <p class="mb-4">DaisyUI theme-controller with checkbox toggle. Best for light/dark mode switching.</p>

          <theme-switcher
            type=${ifDefined(args.type)}
            available-themes=${ifDefined(themesAttr)}
            default-theme=${ifDefined(args.defaultTheme)}
            ?show-labels=${args.showLabels}
            ?show-icons=${args.showIcons}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Checkbox controller provides instant visual feedback with checked state.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Toggle Controller
export const ToggleController: Story = {
  args: {
    type: 'toggle',
    availableThemes: ['modern-light', 'modern-dark'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark';

    return html`
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Toggle Controller</h3>
          <p class="mb-4">DaisyUI theme-controller with toggle switch. Intuitive for binary theme switching.</p>

          <theme-switcher
            type=${ifDefined(args.type)}
            available-themes=${ifDefined(themesAttr)}
            default-theme=${ifDefined(args.defaultTheme)}
            ?show-labels=${args.showLabels}
            ?show-icons=${args.showIcons}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Toggle controller uses DaisyUI's toggle component for smooth transitions.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Dropdown Controller
export const DropdownController: Story = {
  args: {
    type: 'dropdown',
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark,modern-high-contrast';

    return html`
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Dropdown Controller</h3>
          <p class="mb-4">DaisyUI theme-controller with dropdown menu. Space-efficient for multiple themes.</p>

          <theme-switcher
            type=${ifDefined(args.type)}
            available-themes=${ifDefined(themesAttr)}
            default-theme=${ifDefined(args.defaultTheme)}
            ?show-labels=${args.showLabels}
            ?show-icons=${args.showIcons}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Dropdown controller is ideal when space is limited.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Default (simple)
export const Default: Story = {
  args: {
    type: 'radio',
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark,modern-high-contrast';
    return html`
      <theme-switcher
        type=${ifDefined(args.type)}
        available-themes=${ifDefined(themesAttr)}
        default-theme=${ifDefined(args.defaultTheme)}
        ?show-labels=${args.showLabels}
        ?show-icons=${args.showIcons}
      ></theme-switcher>
    `;
  }
};

// Without Labels
export const WithoutLabels: Story = {
  args: {
    type: 'radio',
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: false,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark,modern-high-contrast';
    return html`
      <theme-switcher
        type=${ifDefined(args.type)}
        available-themes=${ifDefined(themesAttr)}
        default-theme=${ifDefined(args.defaultTheme)}
        ?show-labels=${args.showLabels}
        ?show-icons=${args.showIcons}
      ></theme-switcher>
    `;
  }
};

// Without Icons
export const WithoutIcons: Story = {
  args: {
    type: 'radio',
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: false
  },
  render: (args) => {
    const themesAttr = args.availableThemes?.join(',') ?? 'modern-light,modern-dark,modern-high-contrast';
    return html`
      <theme-switcher
        type=${ifDefined(args.type)}
        available-themes=${ifDefined(themesAttr)}
        default-theme=${ifDefined(args.defaultTheme)}
        ?show-labels=${args.showLabels}
        ?show-icons=${args.showIcons}
      ></theme-switcher>
    `;
  }
};