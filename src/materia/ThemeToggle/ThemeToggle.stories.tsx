import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { ThemeToggle } from './ThemeToggle';

function Toggle() {
  const [dark, setDark] = useState(false);
  return <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />;
}

const meta = {
  title: 'Materia/ThemeToggle',
  component: ThemeToggle,
  decorators: [withMateria],
  args: { dark: false, onToggle: () => {} },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Toggle /> };

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {(theme) => (
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <ThemeToggle dark={theme === 'dark'} onToggle={() => {}} />
          <ThemeToggle dark={theme === 'dark'} onToggle={() => {}} disabled />
        </div>
      )}
    </ThemePair>
  ),
};

/** No `dark` prop: the toggle follows `data-theme` on the root element, revealed by a fracture. */
export const FollowsRootTheme: Story = {
  render: () => (
    <ThemeToggle
      onToggle={() => {
        const root = document.documentElement;
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      }}
    />
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-theme-toggle-bg': 'var(--motiv-color-secondary)',
          '--motiv-theme-toggle-color': 'var(--motiv-color-on-secondary)',
          '--motiv-theme-toggle-border-color': 'var(--motiv-color-secondary)',
        } as CSSProperties
      }
    >
      <Toggle />
    </div>
  ),
};
