import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview, WebComponentsRenderer } from '@storybook/web-components-vite';

// Import our DaisyUI themes
import '@modern-basis/tokens/dist/daisyui-themes.css';

// Import web components
import '@modern-basis/components';

// Custom elements manifest would be imported here when available
// For now, using basic Storybook controls
console.log('Custom elements manifest integration - to be configured when available');

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
      expanded: true,
    },
    decorators: [
      withThemeByDataAttribute<WebComponentsRenderer>({
        themes: {
          'modern-light': 'modern-basis-light',
          'modern-dark': 'modern-basis-dark',
          'modern-high-contrast': 'modern-basis-high-contrast',
        },
        defaultTheme: 'modern-light',
      })
    ],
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
      defaultValue: 'modern-light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'modern-light', left: '☀️', title: 'Light' },
          { value: 'modern-dark', left: '🌙', title: 'Dark' },
          { value: 'modern-high-contrast', left: '⚫', title: 'High Contrast' },
        ],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;