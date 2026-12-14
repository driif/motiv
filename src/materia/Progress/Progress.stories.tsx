import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Progress } from './Progress';

const meta = {
  title: 'Materia/Progress',
  component: Progress,
  decorators: [withMateria],
  args: { value: 62, label: 'Cataloguing samples' },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Complete: Story = { args: { value: 100, label: 'Survey complete' } };

export const Indeterminate: Story = {
  args: { value: undefined, label: 'Calibrating the spectrometer' },
};

export const WithoutValue: Story = { args: { showValue: false } };

export const Themes: Story = {
  render: (args) => <ThemePair>{() => <Progress {...args} />}</ThemePair>,
};

export const TokenOverride: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', maxWidth: '20rem' }}>
      <Progress
        value={80}
        label="Emerald seam"
        style={{ '--motiv-progress-accent': 'var(--motiv-color-secondary)' } as CSSProperties}
      />
      <Progress
        value={45}
        label="Amethyst seam"
        style={{ '--motiv-progress-accent': 'var(--motiv-materia-rare)' } as CSSProperties}
      />
      <Progress
        value={15}
        label="Rejected cores"
        style={
          {
            '--motiv-progress-accent': 'var(--motiv-color-danger)',
            '--motiv-progress-bg': '#e2e8f0',
          } as CSSProperties
        }
      />
    </div>
  ),
};
