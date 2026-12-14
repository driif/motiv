/// <reference types="vite/client" />
import type { Decorator } from '@storybook/react-vite';
import materiaCss from '../src/styles/materia.css?inline';

// Mounted per story so materia tokens and styles never leak into the other stories.
export const withMateria: Decorator = (Story) => (
  <>
    <style>{materiaCss}</style>
    <div className="motiv-materia-ground" style={{ padding: '1.5rem', minHeight: '100%' }}>
      <Story />
    </div>
  </>
);
