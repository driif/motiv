/// <reference types="vite/client" />
import type { Decorator } from '@storybook/react-vite';
import comicCss from '../src/styles/comic.css?inline';

// Mounted per story so comic tokens and styles never leak into the other stories.
export const withComic: Decorator = (Story) => (
  <>
    <style>{comicCss}</style>
    <Story />
  </>
);
