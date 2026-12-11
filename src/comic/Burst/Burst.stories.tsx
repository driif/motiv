import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Burst } from './Burst';

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' };

const meta = {
  title: 'Comic/Burst',
  component: Burst,
  decorators: [withComic],
  args: { children: 'POW!' },
  argTypes: { tone: { control: 'inline-radio', options: ['gold', 'orange', 'green'] } },
} satisfies Meta<typeof Burst>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <div style={row}>
          <Burst>POW!</Burst>
          <Burst tone="orange">BAM!</Burst>
          <Burst tone="green">ZAP!</Burst>
        </div>
      )}
    </ThemePair>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Burst style={{ '--motiv-burst-size': '4.5rem' } as CSSProperties}>NEW</Burst>
      <Burst tone="orange">BOOM!</Burst>
      <Burst tone="green" style={{ '--motiv-burst-size': '11rem' } as CSSProperties}>
        KA-BOOM!
      </Burst>
    </div>
  ),
};

export const Named: Story = {
  args: { tone: 'orange', children: '-50%', 'aria-label': 'Half price' },
};
