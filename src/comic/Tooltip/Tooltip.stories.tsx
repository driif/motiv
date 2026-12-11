import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Comic/Tooltip',
  component: Tooltip,
  decorators: [withComic],
  args: { content: 'Every comic component reads the same --motiv-* tokens.' },
  render: (args) => (
    <p style={{ marginTop: '6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      A curious detail <Tooltip {...args} />
    </p>
  ),
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() => (
        <p style={{ marginTop: '6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Click the i <Tooltip {...args} />
        </p>
      )}
    </ThemePair>
  ),
};
