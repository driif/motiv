import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../../.storybook/ThemePair';
import { withMateria } from '../../../../.storybook/withMateria';
import { Button } from '../../Button';
import { MarkdownEditor } from './MarkdownEditor';

const meta = {
  title: 'Materia/MarkdownEditor',
  component: MarkdownEditor,
  decorators: [withMateria],
  args: {
    defaultValue:
      '## Expedition log\n\nWrite **Markdown** here.\n\n- Basalt samples\n- Quartz vein',
    rows: 6,
  },
} satisfies Meta<typeof MarkdownEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { defaultValue: '' } };
export const Disabled: Story = { args: { disabled: true } };
export const Controlled: Story = {
  render: function ControlledEditor(args) {
    const [value, setValue] = useState(args.defaultValue ?? '');
    return (
      <MarkdownEditor
        {...args}
        defaultValue={undefined}
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
      />
    );
  },
};
export const FormReset: Story = {
  render: (args) => (
    <form style={{ display: 'grid', gap: '1rem' }}>
      <MarkdownEditor {...args} />
      <Button type="reset" variant="outline">
        Reset
      </Button>
    </form>
  ),
};
export const LongContent: Story = {
  args: {
    label: 'Detailed release notes for the next version',
    previewLabel: 'Preview of the release notes',
    defaultValue: `# Long content\n\n${'unbroken-content'.repeat(15)}\n\n\`\`\`text\n${'long line '.repeat(30)}\n\`\`\``,
  },
  render: (args) => (
    <div style={{ maxWidth: '20rem' }}>
      <MarkdownEditor {...args} />
    </div>
  ),
};
export const Themes: Story = {
  render: (args) => <ThemePair>{() => <MarkdownEditor {...args} />}</ThemePair>,
};
export const TokenOverride: Story = {
  render: (args) => (
    <div
      style={
        {
          '--motiv-textarea-bg': '#eff6ff',
          '--motiv-textarea-border-color': '#93c5fd',
          '--motiv-textarea-color': '#1e3a8a',
          '--motiv-textarea-radius': '0.25rem',
          '--motiv-textarea-accent': '#2563eb',
        } as CSSProperties
      }
    >
      <MarkdownEditor {...args} />
    </div>
  ),
};
