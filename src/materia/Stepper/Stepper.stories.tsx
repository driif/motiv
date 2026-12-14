import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Stepper } from './Stepper';

function Demo() {
  const [value, setValue] = useState(2);
  return <Stepper label="Samples" value={value} onChange={setValue} min={1} max={12} />;
}

const meta = {
  title: 'Materia/Stepper',
  component: Stepper,
  decorators: [withMateria],
  args: { label: 'Samples', value: 2, onChange: () => {} },
  render: () => <Demo />,
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function Offset() {
  const [value, setValue] = useState(-0.5);
  return (
    <Stepper label="Declination" value={value} onChange={setValue} min={-20} max={20} step={0.1} />
  );
}

export const Fractional: Story = { render: () => <Offset /> };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Demo />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-stepper-bg': 'var(--motiv-color-primary-subtle)',
          '--motiv-stepper-border-color': 'var(--motiv-color-primary)',
          '--motiv-stepper-radius': 'var(--motiv-materia-carve-sm)',
        } as CSSProperties
      }
    >
      <Demo />
    </div>
  ),
};
