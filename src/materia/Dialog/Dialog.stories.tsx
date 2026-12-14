import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Button } from '../Button';
import { TextField } from '../TextField';
import { Dialog, type DialogProps } from '.';

function Example(args: DialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Log specimen</Button>
      <Dialog {...args} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const meta = {
  title: 'Materia/Dialog',
  component: Dialog,
  decorators: [withMateria],
  args: {
    open: false,
    title: 'Log specimen',
    onClose: () => {},
    children: (
      <div style={{ display: 'grid', gap: '1rem' }}>
        <TextField label="Name" defaultValue="Rose quartz" />
        <TextField label="Locality" />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <Button variant="outline">Cancel</Button>
          <Button variant="primary">Save</Button>
        </div>
      </div>
    ),
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const Wide: Story = { args: { size: 'wide', title: 'Survey plates' } };

export const LongContent: Story = {
  args: {
    title: 'Field notes from the northern glacier expedition, second season',
    children: (
      <ol>
        {Array.from({ length: 40 }, (_, i) => `Note ${i + 1}`).map((row) => (
          <li key={row}>{row}: depth, temperature, sample count and remarks</li>
        ))}
      </ol>
    ),
  },
};

export const Themes: Story = {
  render: (args) => <ThemePair>{() => <Example {...args} />}</ThemePair>,
};

export const Rethemed: Story = {
  render: (args) => (
    <div
      data-theme="light"
      style={
        {
          '--motiv-color-primary': '#2563eb',
          '--motiv-dialog-backdrop': 'rgb(30 58 138 / 0.55)',
        } as CSSProperties
      }
    >
      <Example {...args} />
    </div>
  ),
};
