import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { TextField } from './TextField';

const meta = {
  title: 'Comic/TextField',
  component: TextField,
  decorators: [withComic],
  args: { label: 'Your name' },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { label: 'Email', type: 'email', hint: 'We only use it to reply.' },
};

export const Filled: Story = { args: { defaultValue: 'Ada Lovelace' } };

export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } };

export const LabelHidden: Story = {
  args: { labelPosition: 'hidden', defaultValue: 'Rename me' },
};

export const Color: Story = { args: { type: 'color', label: 'Accent', defaultValue: '#ff6a1f' } };

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() => (
        <>
          <TextField {...args} hint="A short hint" />
          <TextField label="Filled" defaultValue="Ada Lovelace" />
        </>
      )}
    </ThemePair>
  ),
};
