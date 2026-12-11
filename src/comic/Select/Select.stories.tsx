import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Select } from './Select';

const options = [
  { value: 'weekly', label: 'Weekly issue', code: 'WK', hint: 'A fresh issue every Friday.' },
  { value: 'monthly', label: 'Monthly digest', hint: 'The best panels, once a month.' },
  { value: 'special', label: 'Special editions only', hint: 'Only the big crossovers.' },
];

function Demo({
  clearable = false,
  disabled = false,
}: {
  clearable?: boolean;
  disabled?: boolean;
}) {
  const [value, setValue] = useState('weekly');
  return (
    <div style={{ width: '20rem', minHeight: '16rem' }}>
      <Select
        label="Delivery"
        options={options}
        value={value}
        onChange={setValue}
        clearable={clearable}
        disabled={disabled}
      />
    </div>
  );
}

const meta = {
  title: 'Comic/Select',
  component: Select,
  decorators: [withComic],
  args: { label: 'Delivery', options, value: '', onChange: () => {} },
  render: () => <Demo />,
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Clearable: Story = { render: () => <Demo clearable /> };

export const Disabled: Story = { render: () => <Demo disabled /> };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-select-accent': '#2563eb',
          '--motiv-select-radius': '0.25rem',
          '--motiv-select-bg': '#eff6ff',
          '--motiv-select-color': '#172554',
          '--motiv-select-border-color': '#1e3a8a',
        } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
