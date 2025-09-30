import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview, WebComponentsRenderer } from '@storybook/web-components-vite';

import '../src/styles/themes.css';

const preview: Preview = {
  parameters: {
    actions: {
      argTypesRegex: '^on[A-Z].*'
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      },
      expanded: true
    },
    docs: {
      toc: true
    }
  },
  decorators: [
    withThemeByDataAttribute<WebComponentsRenderer>({
      themes: {
        light: 'nord',
        dark: 'dim',
        highContrast: 'cupcake'
      },
      defaultTheme: 'nord',
      attributeName: 'data-theme'
    })
  ]
};

export default preview;