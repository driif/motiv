import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Select } from './Select';

const options = [
  { value: 'refractor', label: 'Great refractor', code: 'GR', hint: 'North dome, 38 cm lens.' },
  { value: 'reflector', label: 'Reflector', code: 'RF', hint: 'South dome, wide field.' },
  { value: 'transit', label: 'Transit circle', hint: 'Meridian hall, timing only.' },
];

function Demo({
  clearable = false,
  disabled = false,
}: {
  clearable?: boolean;
  disabled?: boolean;
}) {
  const [value, setValue] = useState('refractor');
  return (
    <div style={{ width: '20rem', minHeight: '16rem' }}>
      <Select
        label="Instrument"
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
  title: 'Materia/Select',
  component: Select,
  decorators: [withMateria],
  args: { label: 'Instrument', options, value: '', onChange: () => {} },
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
