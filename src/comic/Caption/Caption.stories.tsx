import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Card } from '../Card';
import { Caption } from './Caption';

const meta = {
  title: 'Comic/Caption',
  component: Caption,
  decorators: [withComic],
  args: { children: 'Meanwhile, in the build…' },
  argTypes: { tone: { control: 'inline-radio', options: ['gold', 'orange', 'green'] } },
} satisfies Meta<typeof Caption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <>
          <Caption>Meanwhile, in the build…</Caption>
          <Caption tone="orange">Release day!</Caption>
          <Caption tone="green">All tests pass</Caption>
        </>
      )}
    </ThemePair>
  ),
};

export const InAPanel: Story = {
  render: () => (
    <Card style={{ maxWidth: '24rem' }}>
      <Caption>Chapter 1</Caption>
      <p style={{ margin: 0 }}>A new style lands in motiv: ink, halftone and a lot of POW.</p>
    </Card>
  ),
};

export const Wrapping: Story = {
  render: () => (
    <div style={{ width: '14rem' }}>
      <Caption tone="green">
        A long caption wraps inside its box and keeps the ink outline around every line
      </Caption>
    </div>
  ),
};
