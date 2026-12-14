import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  // The style stylesheets load their fonts from ./fonts, relative to the story iframe.
  staticDirs: [{ from: '../src/styles/fonts', to: '/fonts' }],
  framework: '@storybook/react-vite',
};

export default config;
