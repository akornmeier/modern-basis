import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-themes',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-links'
  ],
  framework: {
    name: '@storybook/angular',
    options: {
      enableIvy: true,
      enableProdMode: false
    }
  },
  docs: {
    autodocs: 'tag'
  },
  core: {
    disableTelemetry: true
  }
};

export default config;