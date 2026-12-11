import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withComic } from '../../../.storybook/withComic';
import { Slider } from './Slider';

function Demo() {
  const [value, setValue] = useState(40);
  return (
    <Slider
      value={value}
      onChange={setValue}
      label="Power level"
      max={200}
      step={5}
      format={(v) => `${v}%`}
      marks={[0, 100, 200]}
    />
  );
}

const meta = {
  title: 'Comic/Slider',
  component: Slider,
  decorators: [withComic],
  args: { value: 40, onChange: () => {}, label: 'Volume' },
  render: () => <Demo />,
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Plain: Story = { render: (args) => <Slider {...args} /> };

export const Disabled: Story = { render: (args) => <Slider {...args} disabled /> };

export const Themes: Story = { render: () => <ThemePair>{() => <Demo />}</ThemePair> };

export const TokenOverride: Story = {
  render: (args) => (
    <div
      style={
        {
          '--motiv-slider-accent': 'var(--motiv-color-secondary)',
          '--motiv-slider-bg': 'var(--motiv-color-surface)',
        } as CSSProperties
      }
    >
      <Slider {...args} />
    </div>
  ),
};
