import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Nav } from './Nav';

const items = [
  { id: 'specimens', label: 'Specimens', count: 12 },
  { id: 'expeditions', label: 'Expeditions', count: 4 },
  { id: 'maps', label: 'Maps' },
  { id: 'archive', label: 'A very long archive of every field note ever written' },
];

function Demo() {
  const [value, setValue] = useState('specimens');
  return (
    <div style={{ width: '16rem' }}>
      <Nav items={items} value={value} onChange={setValue} label="Collection" />
    </div>
  );
}

const meta = {
  title: 'Materia/Nav',
  component: Nav,
  decorators: [withMateria],
  args: { items, value: 'specimens', onChange: () => {}, label: 'Collection' },
  render: () => <Demo />,
} satisfies Meta<typeof Nav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-nav-accent': 'var(--motiv-materia-rare)',
          '--motiv-nav-radius': '0',
        } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
