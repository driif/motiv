import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Chips } from './Chips';

const options = [
  { value: 'quartz', label: 'Quartz' },
  { value: 'malachite', label: 'Malachite' },
  { value: 'jade', label: 'Jade' },
  { value: 'lapis', label: 'Lapis lazuli' },
  { value: 'garnet', label: 'Garnet' },
];

function Demo({ showSummary }: { showSummary?: boolean }) {
  const [value, setValue] = useState(['quartz', 'jade']);
  return (
    <Chips
      label="Minerals"
      options={options}
      value={value}
      onChange={setValue}
      showSummary={showSummary}
    />
  );
}

const meta = {
  title: 'Materia/Chips',
  component: Chips,
  decorators: [withMateria],
  args: { label: 'Minerals', options, value: [], onChange: () => {} },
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
    <div style={{ '--motiv-chip-accent': 'var(--motiv-materia-rare)' } as CSSProperties}>
      <Demo />
    </div>
  ),
};
