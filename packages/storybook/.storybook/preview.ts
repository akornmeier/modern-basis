import type { Preview } from '@storybook/web-components';
import { setCustomElementsManifest } from '@storybook/web-components';

// Import design tokens CSS
import '@modern-basis/tokens/dist/tokens.css';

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
    docs: {
      extractComponentDescription: (component, { notes }) => {
        if (notes) {
          return typeof notes === 'string' ? notes : notes.markdown || notes.text;
        }
        return null;
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: 'hsl(0, 0%, 100%)',
        },
        {
          name: 'dark',
          value: 'hsl(222, 84%, 5%)',
        },
        {
          name: 'neutral',
          value: 'hsl(210, 40%, 98%)',
        },
      ],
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
      element: '#storybook-root',
      config: {},
      options: {},
      manual: true,
    },
  },
  
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', left: '☀️', title: 'Light' },
          { value: 'dark', left: '🌙', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  
  decorators: [
    (story, context) => {
      // Apply theme to the story
      const theme = context.globals.theme || 'light';
      
      return `
        <div class="storybook-wrapper" data-theme="${theme}">
          <style>
            .storybook-wrapper {
              min-height: 100vh;
              padding: 1rem;
              background-color: var(--base-100, hsl(0, 0%, 100%));
              color: var(--base-content, hsl(215, 28%, 17%));
              transition: background-color 0.3s ease, color 0.3s ease;
            }
            
            .storybook-wrapper[data-theme="dark"] {
              background-color: var(--base-100-dark, hsl(222, 84%, 5%));
              color: var(--base-content-dark, hsl(220, 13%, 91%));
            }
          </style>
          ${story()}
        </div>
      `;
    },
  ],
};

export default preview;