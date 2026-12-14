import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Textarea } from './Textarea';

const meta = {
  title: 'Materia/Textarea',
  component: Textarea,
  decorators: [withMateria],
  args: { label: 'Field notes', placeholder: 'What did you observe?', rows: 1, maxRows: 6 },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = { args: { hint: 'Enter saves, Shift+Enter adds a line.' } };

export const HiddenLabel: Story = { args: { hideLabel: true } };

export const Filled: Story = {
  args: {
    defaultValue:
      'Line one\nLine two\nLine three\nLine four\nLine five\nLine six\nLine seven\nLine eight',
  },
};

export const Invalid: Story = {
  args: {
    defaultValue: 'Too short',
    hint: 'Describe the sighting in at least 20 characters.',
    'aria-invalid': true,
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() => (
        <>
          <Textarea {...args} />
          <Textarea {...args} label="Invalid" hint="Add at least one line." aria-invalid />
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
          '--motiv-textarea-bg': '#eff6ff',
          '--motiv-textarea-border-color': '#93c5fd',
          '--motiv-textarea-color': '#1e3a8a',
          '--motiv-textarea-radius': '0.25rem',
          '--motiv-textarea-accent': '#2563eb',
        } as CSSProperties
      }
    >
      <Textarea {...args} />
    </div>
  ),
};
