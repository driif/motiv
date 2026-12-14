import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { CommandMenu } from './CommandMenu';

const commands = [
  { id: 'log', label: 'Log a specimen', shortcut: 'L', onSelect: () => {} },
  { id: 'plan', label: 'Plan an expedition', shortcut: 'E', onSelect: () => {} },
  { id: 'archive', label: 'Open the archive', onSelect: () => {} },
];

const meta = {
  title: 'Materia/CommandMenu',
  component: CommandMenu,
  decorators: [withMateria],
  args: { commands },
  render: (args) => (
    <div style={{ minHeight: '14rem' }}>
      <CommandMenu {...args} />
    </div>
  ),
} satisfies Meta<typeof CommandMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHotkey: Story = { args: { hotkey: true } };

export const Compact: Story = { args: { size: 'sm', placeholder: 'Actions' } };

export const DisabledCommand: Story = {
  args: {
    commands: [
      ...commands,
      {
        id: 'publish',
        label: 'Publish the survey',
        onSelect: () => {},
        disabled: true,
        disabledReason: 'Curators only',
      },
    ],
  },
};

function ControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ minHeight: '14rem' }}>
      <button type="button" onClick={() => setOpen(true)}>
        Open from outside
      </button>
      <CommandMenu commands={commands} open={open} onOpenChange={setOpen} />
    </div>
  );
}

export const Controlled: Story = {
  render: () => <ControlledDemo />,
  parameters: {
    docs: {
      description: {
        story:
          'Every controlled opening, by pointer or from outside, focuses the first command. Uncontrolled pointer opens leave focus on the launcher.',
      },
    },
  },
};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <div style={{ minHeight: '14rem' }}>
          <CommandMenu commands={commands} open onOpenChange={() => {}} hotkey />
        </div>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          minHeight: '14rem',
          '--motiv-menu-accent': 'var(--motiv-materia-rare)',
          '--motiv-menu-radius': '0',
        } as CSSProperties
      }
    >
      <CommandMenu commands={commands} />
    </div>
  ),
};
