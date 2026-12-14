import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { SplitButton } from './SplitButton';

const noop = () => {};

const meta = {
  title: 'Materia/SplitButton',
  component: SplitButton,
  decorators: [withMateria],
  args: {
    children: 'Log sample',
    onClick: noop,
    items: [
      { label: 'Log and photograph', onSelect: noop },
      { label: 'Log to field archive', onSelect: noop, disabled: true },
      { label: 'Log as duplicate', onSelect: noop },
    ],
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  render: (args) => (
    <div style={{ minHeight: '12rem' }}>
      <SplitButton {...args} />
    </div>
  ),
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Outline: Story = { args: { variant: 'outline', size: 'sm' } };

export const Disabled: Story = { args: { disabled: true } };

const square = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="2" />
  </svg>
);

export const WithIcons: Story = {
  args: {
    items: [
      { label: 'Log and photograph', onSelect: noop, icon: square },
      {
        label: 'Log to field archive',
        onSelect: noop,
        icon: square,
        disabled: true,
        disabledReason: 'The archive is offline',
      },
      { label: 'Log as duplicate', onSelect: noop, icon: square },
    ],
  },
};

export const Themes: Story = {
  render: (args) => (
    <ThemePair>
      {() =>
        (['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map((variant) => (
          <div key={variant}>
            <SplitButton {...args} variant={variant} />
          </div>
        ))
      }
    </ThemePair>
  ),
};
