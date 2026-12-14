import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { RuneScale } from './RuneScale';

function KilnHeat() {
  const [value, setValue] = useState(4);
  return (
    <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '24rem' }}>
      <RuneScale
        value={value}
        onValueChange={setValue}
        max={8}
        label="Kiln heat"
        valueText={(v, max) => `Heat ${v} of ${max}`}
      />
      <span>Kiln heat: {value} of 8</span>
    </div>
  );
}

const meta = {
  title: 'Materia/RuneScale',
  component: RuneScale,
  decorators: [withMateria],
  args: { defaultValue: 12, style: { maxWidth: '34rem' } },
} satisfies Meta<typeof RuneScale>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <>
          <RuneScale defaultValue={0} label="Empty" />
          <RuneScale defaultValue={9} label="Half" />
          <RuneScale defaultValue={20} label="Full" />
          <RuneScale defaultValue={6} disabled label="Disabled" />
        </>
      )}
    </ThemePair>
  ),
};

export const Controlled: Story = { render: () => <KilnHeat /> };

export const LongScale: Story = {
  args: { max: 32, defaultValue: 23, style: { maxWidth: '48rem' } },
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          maxWidth: '30rem',
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-space': '0.2rem',
        } as CSSProperties
      }
    >
      <RuneScale defaultValue={14} label="Re-themed" />
    </div>
  ),
};
