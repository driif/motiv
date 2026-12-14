import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Tooltip } from './Tooltip';

const line: CSSProperties = {
  marginTop: '6rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const meta = {
  title: 'Materia/Tooltip',
  component: Tooltip,
  decorators: [withMateria],
  args: { content: 'Core samples are logged by depth, then by the day they were drawn.' },
  render: (args) => (
    <p style={line}>
      Sample order <Tooltip {...args} />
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
        <p style={line}>
          Click the i <Tooltip {...args} />
        </p>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: (args) => (
    <p
      style={
        {
          ...line,
          '--motiv-tooltip-bg': 'var(--motiv-materia-deep)',
          '--motiv-tooltip-color': 'var(--motiv-color-bg)',
          '--motiv-tooltip-border-color': 'var(--motiv-materia-deep)',
          '--motiv-tooltip-radius': '0',
        } as CSSProperties
      }
    >
      Sample order <Tooltip {...args} />
    </p>
  ),
};
