import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Progress } from './Progress';

const meta = {
  title: 'Comic/Progress',
  component: Progress,
  decorators: [withComic],
  args: { value: 62, label: 'Uploading' },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Complete: Story = { args: { value: 100, label: 'Done' } };

export const Indeterminate: Story = { args: { value: undefined, label: 'Preparing import' } };

export const WithoutValue: Story = { args: { showValue: false } };

export const Themes: Story = {
  render: (args) => <ThemePair>{() => <Progress {...args} />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', maxWidth: '20rem' }}>
      <Progress
        value={80}
        label="HP"
        style={{ '--motiv-progress-accent': 'var(--motiv-color-secondary)' } as CSSProperties}
      />
      <Progress
        value={45}
        label="XP"
        style={{ '--motiv-progress-accent': 'var(--motiv-comic-gold)' } as CSSProperties}
      />
      <Progress
        value={15}
        label="Shield"
        style={{ '--motiv-progress-accent': 'var(--motiv-color-danger)' } as CSSProperties}
      />
    </div>
  ),
};
