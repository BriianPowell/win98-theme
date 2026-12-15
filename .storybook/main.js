// https://storybook.js.org/docs/configure
/** @type {import('@storybook/html-vite').StorybookConfig} */
export default {
  stories: ['../stories/**/*.stories.js'],
  framework: '@storybook/html-vite',
  // Served from https://<user>.github.io/win98-theme/, so asset URLs must be relative.
  viteFinal: async (config) => ({ ...config, base: './' }),
};
