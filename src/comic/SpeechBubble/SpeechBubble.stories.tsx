import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { SpeechBubble } from './SpeechBubble';

const meta = {
  title: 'Comic/SpeechBubble',
  component: SpeechBubble,
  decorators: [withComic],
  args: { children: 'Every button here goes POW when you click it!' },
  argTypes: {
    tail: { control: 'inline-radio', options: ['left', 'right', 'bottom'] },
    variant: { control: 'inline-radio', options: ['speech', 'thought'] },
  },
} satisfies Meta<typeof SpeechBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Thought: Story = {
  args: { variant: 'thought', tail: 'right', children: 'Maybe one more panel…' },
};

export const Tails: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'start' }}>
      <SpeechBubble {...args} tail="left">
        Tail left
      </SpeechBubble>
      <SpeechBubble {...args} tail="bottom">
        Tail bottom
      </SpeechBubble>
      <SpeechBubble {...args} tail="right">
        Tail right
      </SpeechBubble>
    </div>
  ),
};

export const LongText: Story = {
  args: {
    style: { maxWidth: '22rem' },
    children:
      'Bubbles wrap long lines too: keep them to a sentence or two so the lettering stays readable.',
  },
};

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() => (
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'start' }}>
          <SpeechBubble {...args} />
          <SpeechBubble {...args} variant="thought" tail="right">
            Hmm…
          </SpeechBubble>
        </div>
      )}
    </ThemePair>
  ),
};
