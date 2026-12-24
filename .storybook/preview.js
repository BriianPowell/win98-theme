import './preview.css';
import '../src/tokens.css';
import '../src/elements.css';
import '../src/scrollbar.css';
import '../src/classes.css';
import '../src/window.css';
import '../src/widgets.css';
import '../src/dropdown.js';
import '../src/color-picker.js';

/** @type {import('@storybook/html-vite').Preview} */
export default {
  parameters: {
    layout: 'padded',
    // The page background is part of the theme (body gets the window face colour).
    backgrounds: { disabled: true },
  },
  globalTypes: {
    theme: {
      description: 'Colour scheme (sets data-theme on <html>)',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, context) => {
      document.documentElement.dataset.theme = context.globals.theme ?? 'light';
      return story();
    },
  ],
};
