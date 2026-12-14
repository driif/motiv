import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../../.storybook/ThemePair';
import { withMateria } from '../../../../.storybook/withMateria';
import { Markdown } from '../../../markdown/Markdown';

const meta = {
  title: 'Materia/Markdown',
  component: Markdown,
  decorators: [withMateria],
  args: {
    children:
      '# Observing log\n\nA **clear night** over the ridge, with *steady seeing*, `f/8` optics and [the star chart](/guide).\n\n## Targets\n\n- Andromeda galaxy\n- Double cluster\n\n1. Align the mount\n2. Log the transit\n\n> The sky is the oldest archive we have.\n\n```js\nconst seeing = 4;\n```\n\n---\n\n### Done',
  },
} satisfies Meta<typeof Markdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { children: '' } };
export const LongContent: Story = {
  args: {
    children: `A long link: [${'long-content-'.repeat(12)}](/guide)\n\n\`\`\`text\n${'long code line '.repeat(20)}\n\`\`\``,
  },
  render: (args) => (
    <div style={{ maxWidth: '20rem' }}>
      <Markdown {...args} />
    </div>
  ),
};
export const Themes: Story = {
  render: (args) => <ThemePair>{() => <Markdown {...args} />}</ThemePair>,
};
export const TokenOverride: Story = {
  render: (args) => (
    <div
      style={
        {
          '--motiv-color-primary': '#2563eb',
          '--motiv-font-title': 'system-ui, sans-serif',
        } as CSSProperties
      }
    >
      <Markdown {...args} />
    </div>
  ),
};
