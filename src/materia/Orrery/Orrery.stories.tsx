import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Orrery } from './Orrery';

const meta = {
  title: 'Materia/Orrery',
  component: Orrery,
  decorators: [withMateria],
} satisfies Meta<typeof Orrery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Orrery />
          <Orrery style={{ width: '10rem' }} label="Loading star charts" />
        </div>
      )}
    </ThemePair>
  ),
};

export const Inline: Story = {
  render: () => (
    <p style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Orrery style={{ width: '2.5rem' }} label="Fetching readings" />
      Fetching readings from the observatory…
    </p>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <Orrery
      style={
        {
          width: '8rem',
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-materia-rare': '#f59e0b',
        } as CSSProperties
      }
    />
  ),
};
