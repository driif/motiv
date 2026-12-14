import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { SegmentedControl } from './SegmentedControl';

const options = [
  { value: 'dusk', label: 'Dusk', hint: 'Readings from sunset to midnight' },
  { value: 'night', label: 'Night', hint: 'The full observation window' },
  { value: 'dawn', label: 'Dawn', hint: 'The last hour before sunrise' },
];

function Demo({ hints = true }: { hints?: boolean }) {
  const [value, setValue] = useState('night');
  return (
    <SegmentedControl
      label="Window"
      options={hints ? options : options.map(({ hint: _, ...option }) => option)}
      value={value}
      onChange={setValue}
      style={{ maxWidth: '20rem' }}
    />
  );
}

const meta = {
  title: 'Materia/SegmentedControl',
  component: SegmentedControl,
  decorators: [withMateria],
  args: { label: 'Window', options, value: 'night', onChange: () => {} },
  render: () => <Demo />,
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutHints: Story = { render: () => <Demo hints={false} /> };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        { '--motiv-segmented-control-accent': 'var(--motiv-color-secondary)' } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
