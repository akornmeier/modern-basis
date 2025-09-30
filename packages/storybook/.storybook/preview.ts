import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { within as withinShadow } from 'shadow-dom-testing-library';
import type { Preview, WebComponentsRenderer } from '@storybook/web-components-vite';

// Import web components FIRST
import '@modern-basis/components';

// Import our DaisyUI themes AFTER DaisyUI is loaded
// This ensures our theme colors override DaisyUI defaults
import '@modern-basis/tokens/dist/daisyui-themes.css';

// Theme initialization logic - matches theme switcher component behavior
function initializeTheme(): 'modern-light' | 'modern-dark' | 'modern-high-contrast' {
  const STORAGE_KEY = 'theme-preference';
  const AVAILABLE_THEMES = ['modern-light', 'modern-dark', 'modern-high-contrast'];

  // 1. Check localStorage
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as 'modern-light' | 'modern-dark' | 'modern-high-contrast' | null;
    if (saved && AVAILABLE_THEMES.includes(saved)) {
      console.log(`🎨 Theme loaded from localStorage: ${saved}`);
      return saved;
    }
  } catch {
    // Ignore storage errors
  }

  // 2. Check system preference
  if (typeof window !== 'undefined') {
    try {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        console.log('🎨 Theme set from system preference: modern-dark');
        return 'modern-dark';
      }
      if (window.matchMedia('(prefers-contrast: more)').matches) {
        console.log('🎨 Theme set from system preference: modern-high-contrast');
        return 'modern-high-contrast';
      }
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        console.log('🎨 Theme set from system preference: modern-light');
        return 'modern-light';
      }
    } catch {
      // Ignore matchMedia errors
    }
  }

  // 3. Default fallback
  console.log('🎨 Theme set to default: modern-light');
  return 'modern-light';
}

// Initialize theme on load
const initialTheme = initializeTheme();

// Apply theme to document immediately
document.documentElement.setAttribute('data-theme', initialTheme);

// Ensure our custom theme CSS is loaded and has priority
// This ensures DaisyUI component styles work but use our theme colors
if (typeof window !== 'undefined') {
  // Wait for DaisyUI to be fully loaded, then ensure our theme is applied
  window.addEventListener('DOMContentLoaded', () => {
    document.documentElement.setAttribute('data-theme', initialTheme);
    console.log(`🎨 Theme applied after DOMContentLoaded: ${initialTheme}`);
  });
}

// Map theme values back to Storybook keys
function getStorybookThemeKey(theme: 'modern-light' | 'modern-dark' | 'modern-high-contrast'): string {
  const themeKeyMap = {
    'modern-light': 'light',
    'modern-dark': 'dark',
    'modern-high-contrast': 'highContrast'
  };
  return themeKeyMap[theme];
}

const initialStorybookTheme = getStorybookThemeKey(initialTheme);

// Listen for theme changes and sync with localStorage
// This ensures that manual theme changes in Storybook are persisted
const originalSetAttribute = document.documentElement.setAttribute;
document.documentElement.setAttribute = function(name: string, value: string) {
  if (name === 'data-theme' && value && typeof value === 'string' && value.startsWith('modern-')) {
    try {
      localStorage.setItem('theme-preference', value);
      console.log(`🎨 Theme saved to localStorage: ${value}`);
    } catch {
      // Ignore storage errors
    }
  }
  return originalSetAttribute.call(this, name, value);
};

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute<WebComponentsRenderer>({
      themes: {
        light: 'modern-light',
        dark: 'modern-dark',
        highContrast: 'modern-high-contrast',
      },
      defaultTheme: initialStorybookTheme,
      attributeName: 'data-theme',
    })
  ],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
      expanded: true,
    },
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: {
            width: '375px',
            height: '667px',
          },
        },
        tablet: {
          name: 'Tablet',
          styles: {
            width: '768px',
            height: '1024px',
          },
        },
        desktop: {
          name: 'Desktop',
          styles: {
            width: '1024px',
            height: '768px',
          },
        },
        large: {
          name: 'Large Desktop',
          styles: {
            width: '1440px',
            height: '900px',
          },
        },
      },
    },
    a11y: {
      context: '#storybook-root',
      config: {},
      options: {},
      manual: true,
    },
  },
  
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: initialStorybookTheme,
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', left: '☀️', title: 'Light' },
          { value: 'dark', left: '🌙', title: 'Dark' },
          { value: 'highContrast', left: '⚫', title: 'High Contrast' },
        ],
        dynamicTitle: true,
      },
    },
  },
};

export type ShadowQueries = ReturnType<typeof withinShadow>;

declare module 'storybook/internal/csf' {
  interface Canvas extends ShadowQueries { }
}

export default preview;