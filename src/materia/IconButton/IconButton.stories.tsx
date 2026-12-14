import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { IconButton, IconButtonGroup } from './IconButton';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const edit = <Icon d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />;
const add = <Icon d="M12 5v14M5 12h14" />;
const remove = <Icon d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" />;

function Group() {
  return (
    <IconButtonGroup label="Tools">
      <IconButton icon={edit} label="Edit" />
      <IconButton icon={add} label="Add" />
      <IconButton icon={remove} label="Delete" />
    </IconButtonGroup>
  );
}

const row: CSSProperties = { display: 'flex', gap: '0.75rem', alignItems: 'center' };

const meta = {
  title: 'Materia/IconButton',
  component: IconButton,
  decorators: [withMateria],
  args: { icon: edit, label: 'Edit' },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'sm' } };

export const RowHeight: Story = { args: { size: 'xs' } };

export const Round: Story = { args: { shape: 'round' } };

export const SmallInGroup: Story = {
  render: () => (
    <IconButtonGroup label="Row actions" size="sm">
      <IconButton icon={edit} label="Edit row" />
      <IconButton icon={remove} label="Delete row" />
      <IconButton shape="round" icon={add} label="Add row" />
    </IconButtonGroup>
  ),
};

export const InGroup: Story = { render: () => <Group /> };

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <>
          <div style={row}>
            <IconButton icon={edit} label="Edit" />
            <IconButton icon={add} label="Add" shape="round" />
            <IconButton icon={add} label="Add small" size="sm" />
            <IconButton icon={add} label="Add row" size="xs" />
            <IconButton icon={remove} label="Delete" disabled />
          </div>
          <Group />
        </>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          ...row,
          '--motiv-icon-button-bg': 'var(--motiv-color-primary)',
          '--motiv-icon-button-color': 'var(--motiv-color-on-primary)',
          '--motiv-icon-button-radius': '0.25rem',
        } as CSSProperties
      }
    >
      <IconButton icon={edit} label="Edit" />
      <Group />
    </div>
  ),
};
