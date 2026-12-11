import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { MenuButton } from './MenuButton';

function Burger() {
  const [open, setOpen] = useState(false);
  return <MenuButton open={open} onToggle={() => setOpen(!open)} />;
}

const meta = {
  title: 'Comic/MenuButton',
  component: MenuButton,
  decorators: [withComic],
  args: { open: false, onToggle: () => {} },
} satisfies Meta<typeof MenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Burger /> };

export const Open: Story = { args: { open: true } };

export const Disabled: Story = { args: { disabled: true } };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Burger />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-menu-button-bg': 'var(--motiv-color-primary)',
          '--motiv-menu-button-color': 'var(--motiv-comic-ink)',
          '--motiv-menu-button-radius': '50%',
        } as CSSProperties
      }
    >
      <Burger />
    </div>
  ),
};
