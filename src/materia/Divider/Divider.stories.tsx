import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Divider } from './Divider';

const meta = {
  title: 'Materia/Divider',
  component: Divider,
  decorators: [withMateria],
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <div>
          <p style={{ margin: 0 }}>Field notes, day one.</p>
          <Divider />
          <p style={{ margin: 0 }}>Field notes, day two.</p>
          <Divider ornament={false} />
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>Basalt</span>
            <Divider orientation="vertical" />
            <span>Granite</span>
            <Divider orientation="vertical" ornament={false} />
            <span>Quartz</span>
          </div>
        </div>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <Divider
      style={
        {
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-space': '0.5rem',
        } as CSSProperties
      }
    />
  ),
};
