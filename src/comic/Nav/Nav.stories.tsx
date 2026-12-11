import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Nav } from './Nav';

const items = [
  { id: 'issues', label: 'Issues', count: 12 },
  { id: 'heroes', label: 'Heroes', count: 4 },
  { id: 'villains', label: 'Villains' },
  { id: 'archive', label: 'A very long archive of every issue ever printed' },
];

function Demo() {
  const [value, setValue] = useState('issues');
  return (
    <div style={{ width: '16rem' }}>
      <Nav items={items} value={value} onChange={setValue} label="Library" />
    </div>
  );
}

const meta = {
  title: 'Comic/Nav',
  component: Nav,
  decorators: [withComic],
  args: { items, value: 'issues', onChange: () => {}, label: 'Library' },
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
          '--motiv-nav-accent': 'var(--motiv-color-secondary)',
          '--motiv-nav-radius': '0',
        } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
