import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { ThemeToggle } from './ThemeToggle';

function Toggle() {
  const [dark, setDark] = useState(false);
  return <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />;
}

const meta = {
  title: 'Comic/ThemeToggle',
  component: ThemeToggle,
  decorators: [withComic],
  args: { dark: false, onToggle: () => {} },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Toggle /> };

export const Themes: Story = {
  render: () => <ThemePair>{() => <Toggle />}</ThemePair>,
};

/** No `dark` prop: the toggle follows `data-theme` on the root element. */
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
          '--motiv-theme-toggle-color': 'var(--motiv-comic-ink)',
        } as CSSProperties
      }
    >
      <Toggle />
    </div>
  ),
};
