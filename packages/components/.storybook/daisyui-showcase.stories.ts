import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Design System/DaisyUI Integration',
  parameters: {
    docs: {
      description: {
        component: `
# DaisyUI Integration Showcase

Demonstrating how Modern Basis integrates with DaisyUI components and theming system.

## Features

- **Three Custom Themes**: Light, Dark, and High Contrast (WCAG AAA)
- **DaisyUI Components**: Full access to DaisyUI's component library
- **Theme Switching**: Seamless switching between themes
- **CSS Custom Properties**: Modern Basis theme values integrate with DaisyUI

## Usage

Use the theme selector in the toolbar to switch between our three custom themes and see how DaisyUI components adapt to Modern Basis colors.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const ThemeShowcase: Story = {
  render: () => `
    <div class="space-y-8">
      <!-- Theme Information -->
      <div class="alert alert-info">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div>
          <h3 class="font-bold">Active Theme Integration</h3>
          <div class="text-xs">Switch themes using the toolbar above to see Modern Basis colors applied to DaisyUI components</div>
        </div>
      </div>

      <!-- Buttons Section -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Button Variants</h2>
        <div class="flex flex-wrap gap-3">
          <button class="btn btn-primary">Primary</button>
          <button class="btn btn-secondary">Secondary</button>
          <button class="btn btn-accent">Accent</button>
          <button class="btn btn-neutral">Neutral</button>
          <button class="btn btn-info">Info</button>
          <button class="btn btn-success">Success</button>
          <button class="btn btn-warning">Warning</button>
          <button class="btn btn-error">Error</button>
        </div>
        <div class="flex flex-wrap gap-3">
          <button class="btn btn-outline btn-primary">Primary Outline</button>
          <button class="btn btn-outline btn-secondary">Secondary Outline</button>
          <button class="btn btn-ghost">Ghost</button>
          <button class="btn btn-link">Link</button>
        </div>
      </div>

      <!-- Cards Section -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Cards</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div class="card bg-base-200 shadow-md">
            <div class="card-body">
              <h2 class="card-title text-primary">Base 200 Card</h2>
              <p>This card uses base-200 background color from our Modern Basis theme.</p>
              <div class="card-actions justify-end">
                <button class="btn btn-primary btn-sm">Action</button>
              </div>
            </div>
          </div>
          <div class="card bg-base-300 shadow-md">
            <div class="card-body">
              <h2 class="card-title text-secondary">Base 300 Card</h2>
              <p>This card uses base-300 background color from our Modern Basis theme.</p>
              <div class="card-actions justify-end">
                <button class="btn btn-secondary btn-sm">Action</button>
              </div>
            </div>
          </div>
          <div class="card bg-neutral text-neutral-content shadow-md">
            <div class="card-body">
              <h2 class="card-title">Neutral Card</h2>
              <p>This card uses neutral colors from our Modern Basis theme.</p>
              <div class="card-actions justify-end">
                <button class="btn btn-accent btn-sm">Action</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Alerts Section -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Alerts</h2>
        <div class="space-y-3">
          <div class="alert alert-info">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>Info alert using Modern Basis info colors</span>
          </div>
          <div class="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Success alert using Modern Basis success colors</span>
          </div>
          <div class="alert alert-warning">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <span>Warning alert using Modern Basis warning colors</span>
          </div>
          <div class="alert alert-error">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Error alert using Modern Basis error colors</span>
          </div>
        </div>
      </div>

      <!-- Form Elements -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Form Elements</h2>
        <div class="form-control w-full max-w-xs">
          <label class="label">
            <span class="label-text">Input with Modern Basis styling</span>
          </label>
          <input type="text" placeholder="Type here" class="input input-bordered w-full max-w-xs" />
          <label class="label">
            <span class="label-text-alt">Themed input field</span>
          </label>
        </div>
        <div class="form-control w-full max-w-xs">
          <label class="label">
            <span class="label-text">Select with Modern Basis styling</span>
          </label>
          <select class="select select-bordered">
            <option disabled selected>Pick your favorite theme</option>
            <option>Light Theme</option>
            <option>Dark Theme</option>
            <option>High Contrast Theme</option>
          </select>
        </div>
      </div>

      <!-- Stats -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Statistics</h2>
        <div class="stats shadow bg-base-200">
          <div class="stat">
            <div class="stat-figure text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <div class="stat-title">Theme Colors</div>
            <div class="stat-value text-primary">3</div>
            <div class="stat-desc">Light, Dark, High Contrast</div>
          </div>
          <div class="stat">
            <div class="stat-figure text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7"></path>
              </svg>
            </div>
            <div class="stat-title">DaisyUI Integration</div>
            <div class="stat-value text-secondary">100%</div>
            <div class="stat-desc">Full compatibility</div>
          </div>
        </div>
      </div>

      <!-- Color Palette Display -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Modern Basis Color Palette</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-primary text-primary-content p-4 rounded-lg text-center">
            <div class="font-bold">Primary</div>
            <div class="text-xs opacity-75">Primary Content</div>
          </div>
          <div class="bg-secondary text-secondary-content p-4 rounded-lg text-center">
            <div class="font-bold">Secondary</div>
            <div class="text-xs opacity-75">Secondary Content</div>
          </div>
          <div class="bg-accent text-accent-content p-4 rounded-lg text-center">
            <div class="font-bold">Accent</div>
            <div class="text-xs opacity-75">Accent Content</div>
          </div>
          <div class="bg-neutral text-neutral-content p-4 rounded-lg text-center">
            <div class="font-bold">Neutral</div>
            <div class="text-xs opacity-75">Neutral Content</div>
          </div>
          <div class="bg-base-200 border border-base-300 text-base-content p-4 rounded-lg text-center">
            <div class="font-bold">Base 200</div>
            <div class="text-xs opacity-75">Base Content</div>
          </div>
          <div class="bg-base-300 text-base-content p-4 rounded-lg text-center">
            <div class="font-bold">Base 300</div>
            <div class="text-xs opacity-75">Base Content</div>
          </div>
          <div class="bg-success text-success-content p-4 rounded-lg text-center">
            <div class="font-bold">Success</div>
            <div class="text-xs opacity-75">Success Content</div>
          </div>
          <div class="bg-warning text-warning-content p-4 rounded-lg text-center">
            <div class="font-bold">Warning</div>
            <div class="text-xs opacity-75">Warning Content</div>
          </div>
        </div>
      </div>

      <!-- Extended Token Showcase -->
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Extended Token System</h2>
        <div class="alert alert-success">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 class="font-bold">Complete DaisyUI Token Coverage</h3>
            <div class="text-xs">All DaisyUI CSS variables including radius, size, border, depth, and noise tokens</div>
          </div>
        </div>

        <!-- Radius Token Examples -->
        <div class="grid md:grid-cols-3 gap-4">
          <div class="card bg-base-200 shadow-md" style="border-radius: var(--radius-selector)">
            <div class="card-body">
              <h3 class="card-title text-sm">radius-selector</h3>
              <p class="text-xs">0.25rem border radius</p>
            </div>
          </div>
          <div class="card bg-base-200 shadow-md" style="border-radius: var(--radius-field)">
            <div class="card-body">
              <h3 class="card-title text-sm">radius-field</h3>
              <p class="text-xs">0.5rem border radius</p>
            </div>
          </div>
          <div class="card bg-base-200 shadow-md" style="border-radius: var(--radius-box)">
            <div class="card-body">
              <h3 class="card-title text-sm">radius-box</h3>
              <p class="text-xs">1rem border radius</p>
            </div>
          </div>
        </div>

        <!-- Border Token Examples -->
        <div class="grid md:grid-cols-2 gap-4">
          <div class="p-4 bg-base-200 text-center" style="border: var(--border) solid; border-color: var(--primary);">
            <div class="font-bold text-primary">Border Token</div>
            <div class="text-xs opacity-75">Uses --border: 1.5px</div>
          </div>
          <div class="p-4 bg-base-300 text-center rounded-lg">
            <div class="font-bold">Size Tokens</div>
            <div class="text-xs opacity-75">--size-selector: 0.25rem, --size-field: 0.25rem</div>
          </div>
        </div>
      </div>
    </div>
  `
};

export const ComponentMixing: Story = {
  render: () => `
    <div class="space-y-8">
      <div class="alert alert-success">
        <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <h3 class="font-bold">Component Integration</h3>
          <div class="text-xs">Modern Basis web components work alongside DaisyUI components seamlessly</div>
        </div>
      </div>

      <div class="card bg-base-200 shadow-lg">
        <div class="card-body">
          <h2 class="card-title text-primary">Mixed Component Example</h2>
          <p class="mb-4">This demonstrates Modern Basis web components working with DaisyUI components:</p>

          <div class="flex flex-wrap gap-3 items-center">
            <!-- Modern Basis Component -->
            <modern-button variant="primary" size="lg">Modern Basis Button</modern-button>

            <!-- DaisyUI Components -->
            <button class="btn btn-secondary">DaisyUI Button</button>
            <button class="btn btn-accent btn-outline">Outline</button>
            <button class="btn btn-ghost">Ghost</button>
          </div>

          <div class="divider">Theme Colors Applied</div>

          <div class="flex flex-wrap gap-2">
            <div class="badge badge-primary">Primary</div>
            <div class="badge badge-secondary">Secondary</div>
            <div class="badge badge-accent">Accent</div>
            <div class="badge badge-neutral">Neutral</div>
            <div class="badge badge-info">Info</div>
            <div class="badge badge-success">Success</div>
            <div class="badge badge-warning">Warning</div>
            <div class="badge badge-error">Error</div>
          </div>
        </div>
      </div>
    </div>
  `
};