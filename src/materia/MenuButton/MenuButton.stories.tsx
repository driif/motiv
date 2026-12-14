import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { MenuButton } from './MenuButton';

function Burger() {
  const [open, setOpen] = useState(false);
  return <MenuButton open={open} onToggle={() => setOpen(!open)} />;
}

const meta = {
  title: 'Materia/MenuButton',
  component: MenuButton,
  decorators: [withMateria],
  args: { open: false, onToggle: () => {} },
} satisfies Meta<typeof MenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Burger /> };

export const Open: Story = { args: { open: true } };

export const Disabled: Story = { args: { disabled: true } };

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Burger />
          <MenuButton open onToggle={() => {}} label="Open menu" />
          <MenuButton open={false} onToggle={() => {}} disabled />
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
          '--motiv-menu-button-bg': 'var(--motiv-color-primary)',
          '--motiv-menu-button-color': 'var(--motiv-color-on-primary)',
          '--motiv-menu-button-radius': '50%',
        } as CSSProperties
      }
    >
      <Burger />
    </div>
  ),
};
