import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { TextField } from './TextField';

const meta = {
  title: 'Materia/TextField',
  component: TextField,
  decorators: [withMateria],
  args: { label: 'Observer' },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { label: 'Email', type: 'email', hint: 'Night reports go to this address.' },
};

export const Filled: Story = { args: { defaultValue: 'Caroline Herschel' } };

export const Invalid: Story = {
  args: {
    label: 'Email',
    type: 'email',
    defaultValue: 'caroline@',
    hint: 'Enter a full address, like name@observatory.org.',
    'aria-invalid': true,
  },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } };

export const LabelHidden: Story = {
  args: { labelPosition: 'hidden', defaultValue: 'Rename me' },
};

export const Color: Story = { args: { type: 'color', label: 'Accent', defaultValue: '#007a73' } };

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() => (
        <>
          <TextField {...args} hint="A short hint" />
          <TextField label="Filled" defaultValue="Caroline Herschel" />
          <TextField
            label="Email"
            defaultValue="caroline@"
            hint="Enter a full address."
            aria-invalid
          />
          <TextField label="Disabled" defaultValue="Read only" disabled />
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
          '--motiv-text-field-bg': '#eff6ff',
          '--motiv-text-field-border-color': '#93c5fd',
          '--motiv-text-field-color': '#1e3a8a',
          '--motiv-text-field-radius': '0.25rem',
          '--motiv-text-field-accent': '#2563eb',
        } as CSSProperties
      }
    >
      <TextField {...args} defaultValue="Re-themed" />
    </div>
  ),
};
