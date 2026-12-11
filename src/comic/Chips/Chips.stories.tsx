import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Chips } from './Chips';

const options = [
  { value: 'open', label: 'Open' },
  { value: 'review', label: 'In review' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'done', label: 'Done' },
];

function Demo({ showSummary }: { showSummary?: boolean }) {
  const [value, setValue] = useState(['open']);
  return (
    <Chips
      label="Status"
      options={options}
      value={value}
      onChange={setValue}
      showSummary={showSummary}
    />
  );
}

const meta = {
  title: 'Comic/Chips',
  component: Chips,
  decorators: [withComic],
  args: { label: 'Status', options, value: [], onChange: () => {} },
  render: () => <Demo />,
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutSummary: Story = { render: () => <Demo showSummary={false} /> };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div style={{ '--motiv-chip-accent': 'var(--motiv-comic-gold)' } as CSSProperties}>
      <Demo />
    </div>
  ),
};
