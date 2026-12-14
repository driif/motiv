import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Eclipse } from './Eclipse';

const meta = {
  title: 'Materia/Eclipse',
  component: Eclipse,
  decorators: [withMateria],
  args: { style: { maxWidth: '36rem' } },
} satisfies Meta<typeof Eclipse>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => <Eclipse label="Total solar eclipse" style={{ width: '22rem' }} />}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <Eclipse
      style={
        {
          maxWidth: '28rem',
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-materia-deep': '#0b1530',
        } as CSSProperties
      }
    />
  ),
};
