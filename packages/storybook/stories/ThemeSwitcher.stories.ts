import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { ThemeId } from '@modern-basis/components';

// Import the web component
import '@modern-basis/components';

const meta: Meta = {
  title: 'Components/Theme Controller',
  component: 'theme-switcher',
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
      options: ['radio', 'checkbox', 'toggle', 'dropdown'],
      description: 'Controller type - determines UI presentation',
      defaultValue: 'radio'
    },
    availableThemes: {
      control: 'object',
      description: 'Array of available theme IDs (restricted to design system tokens)',
      defaultValue: ['modern-light', 'modern-dark', 'modern-high-contrast']
    },
    defaultTheme: {
      control: 'select',
      options: ['modern-light', 'modern-dark', 'modern-high-contrast'],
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
type Story = StoryObj;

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
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-dark,modern-high-contrast';

    return `
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Radio Controller</h3>
          <p class="mb-4">DaisyUI theme-controller with radio buttons. Supports multiple themes.</p>

          <theme-switcher
            type="radio"
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            ${args.showLabels ? 'show-labels' : ''}
            ${args.showIcons ? 'show-icons' : ''}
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
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-dark';

    return `
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Checkbox Controller</h3>
          <p class="mb-4">DaisyUI swap component for toggling between 2 themes.</p>

          <theme-switcher
            type="checkbox"
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            ${args.showLabels ? 'show-labels' : ''}
            ${args.showIcons ? 'show-icons' : ''}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Checkbox controller requires exactly 2 themes. Falls back to radio if more are provided.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Toggle Controller - switches between 2 themes
export const ToggleController: Story = {
  args: {
    type: 'toggle',
    availableThemes: ['modern-light', 'modern-dark'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: false
  },
  render: (args) => {
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-dark';

    return `
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Toggle Controller</h3>
          <p class="mb-4">DaisyUI toggle input for switching between 2 themes.</p>

          <theme-switcher
            type="toggle"
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            ${args.showLabels ? 'show-labels' : ''}
            ${args.showIcons ? 'show-icons' : ''}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Toggle controller requires exactly 2 themes. Falls back to radio if more are provided.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Dropdown Controller - supports all themes
export const DropdownController: Story = {
  args: {
    type: 'dropdown',
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: true,
    showIcons: true
  },
  render: (args) => {
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-dark,modern-high-contrast';

    return `
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Dropdown Controller</h3>
          <p class="mb-4">DaisyUI dropdown menu for selecting themes. Compact for many options.</p>

          <theme-switcher
            type="dropdown"
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            ${args.showLabels ? 'show-labels' : ''}
            ${args.showIcons ? 'show-icons' : ''}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <p class="text-sm">Dropdown is ideal when you have many themes or limited space.</p>
          </div>
        </div>
      </div>
    `;
  }
};

// Default story
export const Default: Story = {
  args: {
    availableThemes: ['modern-light', 'modern-dark', 'modern-high-contrast'],
    defaultTheme: 'modern-light',
    showLabels: true
  },
  render: (args) => {
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-dark,modern-high-contrast';

    return `
      <div class="card bg-base-100 text-base-content border border-base-300 shadow-lg max-w-2xl">
        <div class="card-body">
          <h3 class="card-title">Theme Switcher</h3>
          <p class="mb-4">Click a theme button to switch themes. The selection is saved to localStorage.</p>

          <theme-switcher
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            ${args.showLabels ? 'show-labels' : ''}
          ></theme-switcher>

          <div class="alert bg-base-200 mt-4">
            <div>
              <p><strong>Current Theme:</strong> <span id="current-theme-display">Detecting...</span></p>
              <p class="text-sm">This area will change appearance based on the selected theme.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  play: async () => {
    // Update current theme display
    const updateDisplay = () => {
      const theme = document.documentElement.getAttribute('data-theme') || 'none';
      const display = document.getElementById('current-theme-display');
      if (display) {
        display.textContent = theme;
      }
    };

    // Watch for theme changes
    const observer = new MutationObserver(updateDisplay);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Initial update
    updateDisplay();
  }
};

// Compact version (no labels)
export const Compact: Story = {
  args: {
    showLabels: false
  },
  render: (args) => `
    <div class="card bg-base-100 border text-base-content border-base-300">
      <div class="card-body">
        <h4 class="card-title">Compact Theme Switcher (Icons Only)</h4>
        <theme-switcher
          ${args.showLabels ? 'show-labels' : ''}
        ></theme-switcher>
      </div>
    </div>
  `
};

// Custom theme set
export const CustomThemes: Story = {
  args: {
    availableThemes: ['modern-light', 'modern-dark'],
    defaultTheme: 'modern-light'
  },
  render: (args) => {
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-dark';

    return `
      <div class="card bg-base-100 border text-base-content border-base-300">
        <div class="card-body">
          <h4 class="card-title">Custom Theme Set (Light & Dark Only)</h4>
          <theme-switcher
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            show-labels
          ></theme-switcher>
          <p class="mt-4 text-sm opacity-75">
            Only Light and Dark themes available
          </p>
        </div>
      </div>
    `;
  }
};

// High contrast only
export const HighContrastOnly: Story = {
  args: {
    availableThemes: ['modern-light', 'modern-high-contrast'],
    defaultTheme: 'modern-light'
  },
  render: (args) => {
    const themesAttr = Array.isArray(args.availableThemes)
      ? args.availableThemes.join(',')
      : 'modern-light,modern-high-contrast';

    return `
      <div class="card bg-base-100 border text-base-content border-base-300">
        <div class="card-body">
          <h4 class="card-title">Accessibility Focus (Light & High Contrast)</h4>
          <theme-switcher
            available-themes="${themesAttr}"
            default-theme="${args.defaultTheme}"
            show-labels
          ></theme-switcher>
          <p class="mt-4 text-sm opacity-75">
            Optimized for users who need high contrast
          </p>
        </div>
      </div>
    `;
  }
};

// Theme demonstration with content
export const ThemeDemo: Story = {
  render: () => `
    <div class="p-8 min-h-96 text-base-content">
      <div class="text-center mb-8">
        <theme-switcher show-labels></theme-switcher>
      </div>

      <div class="grid gap-4 md:grid-cols-2 mb-8">
        <div class="card bg-base-100 border border-base-300">
          <div class="card-body">
            <h3 class="card-title">Card Title</h3>
            <p>This card demonstrates how theme switching affects different content areas. The colors and contrast will change based on your theme selection.</p>
            <div class="card-actions">
              <button class="btn btn-primary">Action Button</button>
            </div>
          </div>
        </div>

        <div class="card bg-base-200 border border-base-300">
          <div class="card-body">
            <h3 class="card-title">Secondary Card</h3>
            <p>Another example of themed content. Notice how the background colors, text colors, and borders all respond to theme changes.</p>
            <div class="alert alert-info text-sm">
              Accent colored content block
            </div>
          </div>
        </div>
      </div>

      <div class="card bg-base-100 border text-base-content border-base-300 shadow-lg">
        <div class="card-body">
          <h3 class="card-title">Theme Information</h3>
          <ul class="list-disc list-inside space-y-2">
            <li><strong>Light:</strong> Clean, minimal appearance for normal lighting conditions</li>
            <li><strong>Dark:</strong> Reduced eye strain in low-light environments</li>
            <li><strong>High Contrast:</strong> Maximum accessibility for users with visual impairments</li>
          </ul>
        </div>
      </div>
    </div>
  `
};

// Event handling demonstration
export const EventHandling: Story = {
  render: () => {
    setTimeout(() => {
      const themeSwitcher = document.querySelector('theme-switcher');
      const eventLog = document.getElementById('event-log');

      if (themeSwitcher && eventLog) {
        themeSwitcher.addEventListener('theme-change', (e: any) => {
          const detail = e.detail;
          const timestamp = new Date().toLocaleTimeString();
          eventLog.innerHTML = `
            <strong>Theme Changed at ${timestamp}:</strong><br>
            Theme: ${detail.theme}<br>
            Source: ${detail.source}<br>
            <div class="divider my-2"></div>
            ${eventLog.innerHTML}
          `;
        });
      }
    }, 100);

    return `
      <div class="grid gap-8 md:grid-cols-2">
        <div class="card bg-base-100 border text-base-content border-base-300">
          <div class="card-body">
            <h4 class="card-title">Theme Switcher</h4>
            <theme-switcher show-labels></theme-switcher>
            <p class="mt-4 text-sm opacity-75">
              Switch themes to see events in the log →
            </p>
          </div>
        </div>

        <div class="card bg-base-100 border text-base-content border-base-300">
          <div class="card-body">
            <h4 class="card-title">Event Log</h4>
            <div
              id="event-log"
              class="p-4 bg-base-200 border border-base-300 rounded-lg min-h-48 font-mono text-sm overflow-y-auto"
            >
              Waiting for theme changes...
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

// Accessibility testing
export const AccessibilityTest: Story = {
  render: () => `
    <div class="card bg-base-100 border text-base-content border-base-300 max-w-3xl">
      <div class="card-body">
        <h3 class="card-title">Accessibility Testing</h3>
        <p class="mb-4">This story tests keyboard navigation and screen reader compatibility.</p>

        <div class="my-6">
          <theme-switcher show-labels></theme-switcher>
        </div>

        <div class="alert bg-base-200">
          <div>
            <h4 class="font-bold mb-2">Testing Instructions:</h4>
            <ul class="list-disc list-inside space-y-2">
              <li><strong>Keyboard Navigation:</strong> Use Tab to navigate between theme buttons</li>
              <li><strong>Keyboard Activation:</strong> Press Enter or Space to select a theme</li>
              <li><strong>Screen Reader:</strong> Each button has proper ARIA labels and announces current state</li>
              <li><strong>Focus Management:</strong> Focus indicators should be clearly visible</li>
              <li><strong>High Contrast:</strong> Try the high contrast theme to test visibility</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `
};

// System preference demonstration
export const SystemPreference: Story = {
  render: () => `
    <div class="card bg-base-100 border text-base-content border-base-300 max-w-3xl">
      <div class="card-body">
        <h3 class="card-title">System Preference Integration</h3>
        <p class="mb-4">This theme switcher respects your system's color scheme preference when no theme is saved.</p>

        <div class="my-6">
          <theme-switcher show-labels></theme-switcher>
        </div>

        <div class="alert bg-base-200">
          <div>
            <h4 class="font-bold mb-2">How it works:</h4>
            <ol class="list-decimal list-inside space-y-2 ml-4">
              <li><strong>Saved Preference:</strong> Uses your previously selected theme from localStorage</li>
              <li><strong>System Preference:</strong> If no saved theme, detects your OS dark/light mode setting</li>
              <li><strong>High Contrast:</strong> Detects if you have high contrast mode enabled</li>
              <li><strong>Default Fallback:</strong> Uses light theme if no preferences are detected</li>
            </ol>
            <p class="mt-4 text-sm"><em>Try clearing localStorage and refreshing to see system preference detection in action.</em></p>
          </div>
        </div>
      </div>
    </div>
  `
};

// Framework integration preview
export const FrameworkIntegration: Story = {
  render: () => `
    <div class="space-y-6">
      <h3 class="text-2xl font-bold">Framework Integration Preview</h3>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div class="card bg-base-100 border text-base-content-2 border-dashed border-base-300">
          <div class="card-body">
            <h4 class="card-title">React Integration</h4>
            <div class="mockup-code bg-base-200 text-xs mb-4">
              <pre><code>&lt;theme-switcher
  available-themes="light,dark,high-contrast"
  default-theme="light"
  show-labels={true}
  onThemeChange={handleThemeChange}
/&gt;</code></pre>
            </div>
            <theme-switcher show-labels></theme-switcher>
          </div>
        </div>

        <div class="card bg-base-100 border text-base-content-2 border-dashed border-base-300">
          <div class="card-body">
            <h4 class="card-title">Vue Integration</h4>
            <div class="mockup-code bg-base-200 text-xs mb-4">
              <pre><code>&lt;theme-switcher
  :available-themes="['light', 'dark', 'high-contrast']"
  default-theme="light"
  show-labels
  @theme-change="onThemeChange"
/&gt;</code></pre>
            </div>
            <theme-switcher show-labels></theme-switcher>
          </div>
        </div>

        <div class="card bg-base-100 border text-base-content-2 border-dashed border-base-300">
          <div class="card-body">
            <h4 class="card-title">Angular Integration</h4>
            <div class="mockup-code bg-base-200 text-xs mb-4">
              <pre><code>&lt;theme-switcher
  [available-themes]="availableThemes"
  default-theme="light"
  show-labels
  (theme-change)="onThemeChange($event)"
&gt;&lt;/theme-switcher&gt;</code></pre>
            </div>
            <theme-switcher show-labels></theme-switcher>
          </div>
        </div>
      </div>
    </div>
  `
};

// Performance test
export const Performance: Story = {
  render: () => {
    const switchers = Array.from({ length: 20 }, (_, i) =>
      `<theme-switcher show-labels class="m-2"></theme-switcher>`
    ).join('');

    return `
      <div class="card bg-base-100 border text-base-content border-base-300 max-w-5xl">
        <div class="card-body">
          <h3 class="card-title">Performance Test</h3>
          <p class="mb-4">Multiple theme switchers to test performance and memory usage.</p>

          <div class="flex flex-wrap gap-4 max-h-96 overflow-y-auto p-4 bg-base-200 rounded-lg border border-base-300">
            ${switchers}
          </div>

          <div class="alert alert-info mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span><strong>Performance Test:</strong> 20 theme switchers. All should respond to changes and maintain sync.</span>
          </div>
        </div>
      </div>
    `;
  }
};