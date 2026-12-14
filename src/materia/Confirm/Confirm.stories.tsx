import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Button } from '../Button';
import { Confirm, type ConfirmProps } from '.';

function Example(args: ConfirmProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant={args.confirmVariant === 'primary' ? 'primary' : 'danger'}
        onClick={() => setOpen(true)}
      >
        {args.confirmVariant === 'primary' ? 'Publish survey' : 'Delete survey'}
      </Button>
      <Confirm
        {...args}
        open={open}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

const meta = {
  title: 'Materia/Confirm',
  component: Confirm,
  decorators: [withMateria],
  args: {
    open: false,
    title: 'Delete the survey?',
    children: <p>This action cannot be undone.</p>,
    onConfirm: () => {},
    onCancel: () => {},
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof Confirm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const NonDestructive: Story = {
  args: { title: 'Publish the survey?', confirmLabel: 'Publish', confirmVariant: 'primary' },
};

export const Impact: Story = {
  args: {
    children: (
      <>
        <p>Deleting this survey also removes:</p>
        <ul>
          <li>3 expeditions</li>
          <li>12 specimen records</li>
          <li>48 engraved plates</li>
        </ul>
        <p>This action cannot be undone.</p>
      </>
    ),
  },
};

export const Slug: Story = { args: { slug: 'northern-glacier' } };

export const Pending: Story = {
  args: { pending: true, slug: 'northern-glacier' },
};

export const LongContent: Story = {
  args: {
    title:
      'Permanently delete the project and every resource belonging to the entire organization?',
    slug: 'organization-project-with-a-very-long-slug-that-must-still-wrap-on-a-small-screen',
    confirmLabel: 'Permanently delete this project and its resources',
    cancelLabel: 'Keep this project and all its resources',
    children: (
      <>
        <p>Review every affected workspace before continuing.</p>
        <ul>
          {Array.from({ length: 30 }, (_, i) => `Workspace ${i + 1}`).map((workspace) => (
            <li key={workspace}>{workspace}: 12 permissions and 48 saved submissions</li>
          ))}
        </ul>
      </>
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
          '--motiv-confirm-bg': '#eff6ff',
          '--motiv-confirm-color': '#1e3a8a',
          '--motiv-confirm-border-color': '#2563eb',
          '--motiv-confirm-radius': '0.25rem',
          '--motiv-button-radius': '0.25rem',
        } as CSSProperties
      }
    >
      <Example {...args} />
    </div>
  ),
};
