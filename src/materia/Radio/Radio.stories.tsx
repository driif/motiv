import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Radio, RadioGroup } from './Radio';

const meta = {
  title: 'Materia/Radio',
  component: Radio,
  decorators: [withMateria],
  args: { label: 'Marble', name: 'single' },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'marble', label: 'Marble' },
  { value: 'basalt', label: 'Basalt' },
  { value: 'obsidian', label: 'Obsidian' },
];

function Group({ name }: { name: string }) {
  const [value, setValue] = useState('marble');
  return (
    <RadioGroup name={name} legend="Stone" options={options} value={value} onChange={setValue} />
  );
}

export const Default: Story = {};

export const InGroup: Story = { name: 'RadioGroup', render: () => <Group name="stone" /> };

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

export const Themes: Story = {
  render: () => <ThemePair>{(theme) => <Group name={`stone-${theme}`} />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-radio-accent': 'var(--motiv-materia-rare)',
          '--motiv-radio-bg': 'var(--motiv-color-bg)',
        } as CSSProperties
      }
    >
      <Group name="stone-override" />
    </div>
  ),
};
