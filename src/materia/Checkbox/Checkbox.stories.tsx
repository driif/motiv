import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Materia/Checkbox',
  component: Checkbox,
  decorators: [withMateria],
  args: { label: 'Log the night readings' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

export const Mixed: Story = {
  args: {
    ref: (input: HTMLInputElement | null) => {
      if (input) input.indeterminate = true;
    },
  },
};

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() => (
        <>
          <Checkbox {...args} />
          <Checkbox label="Archive the plates" defaultChecked />
          <Checkbox {...args} {...Mixed.args} />
          <Checkbox label="Sealed" disabled defaultChecked />
        </>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: (args) => (
    <div
      style={
        {
          '--motiv-checkbox-accent': 'var(--motiv-materia-rare)',
          '--motiv-checkbox-radius': '50%',
        } as CSSProperties
      }
    >
      <Checkbox {...args} defaultChecked />
    </div>
  ),
};
