import { resolve } from 'path';
import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  stories: [
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],

  addons: [
    "@storybook/addon-links",
    "@storybook/addon-a11y", 
    "@storybook/addon-docs"
  ],

  framework: {
    name: '@storybook/web-components-vite',
    options: {},
  },

  viteFinal: async (config) => {
    // Customize the Vite config for Storybook
    config.plugins = config.plugins || [];

    // Import Tailwind CSS dynamically
    const { default: tailwindcss } = await import('@tailwindcss/vite');
    config.plugins.push(tailwindcss());


    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@modern-basis/tokens': resolve(__dirname, '../../tokens'),
        '@modern-basis/components': resolve(__dirname, '../../components'),
      };
    }
    
    return config;
  },

  staticDirs: ['../public']
};

export default config;