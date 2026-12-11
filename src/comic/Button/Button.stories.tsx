import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Button, buttonClassName } from './Button';

const variants = ['primary', 'secondary', 'outline', 'ghost', 'danger'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const row: CSSProperties = {
  display: 'flex',
  gap: '0.75rem',
  alignItems: 'center',
  flexWrap: 'wrap',
};

const meta = {
  title: 'Comic/Button',
  component: Button,
  decorators: [withComic],
  args: { children: 'Save' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    size: { control: 'inline-radio', options: sizes },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VariantsAndSizes: Story = {
  render: () => (
    <ThemePair>
      {() =>
        variants.map((variant) => (
          <div key={variant} style={row}>
            {sizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {variant} {size}
              </Button>
            ))}
          </div>
        ))
      }
    </ThemePair>
  ),
};

export const LoadingAndDisabled: Story = {
  render: () => (
    <ThemePair>
      {() =>
        variants.map((variant) => (
          <div key={variant} style={row}>
            <Button variant={variant} loading>
              Saving
            </Button>
            <Button variant={variant} disabled>
              Disabled
            </Button>
          </div>
        ))
      }
    </ThemePair>
  ),
};

export const AsLink: Story = {
  render: () => (
    <a href="#top" className={buttonClassName({ variant: 'outline' })}>
      Link styled as a button
    </a>
  ),
};

export const CustomBursts: Story = {
  args: { children: 'Buy now', bursts: ['KA-CHING!', 'SOLD!'] },
};

export const QuietBurst: Story = {
  args: { children: 'No burst', variant: 'outline', bursts: [] },
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          display: 'flex',
          gap: '1rem',
          '--motiv-button-bg': '#2563eb',
          '--motiv-button-color': '#ffffff',
          '--motiv-button-radius': '0.25rem',
          '--motiv-button-font': 'system-ui, sans-serif',
        } as CSSProperties
      }
    >
      <Button>Re-themed</Button>
      <Button variant="outline">Outline</Button>
    </div>
  ),
};
