import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useEffect, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Astrolabe } from './Astrolabe';

function Running() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 7)), 900);
    return () => clearInterval(timer);
  }, []);
  return <Astrolabe value={Math.min(100, value)} label="Calibrating" />;
}

const meta = {
  title: 'Materia/Astrolabe',
  component: Astrolabe,
  decorators: [withMateria],
  args: { value: 62, label: 'Survey' },
} satisfies Meta<typeof Astrolabe>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Astrolabe value={0} label="Not started" />
          <Astrolabe value={38} label="Survey" />
          <Astrolabe value={100} label="Done" />
          <Astrolabe label="Aligning" />
        </div>
      )}
    </ThemePair>
  ),
};

export const Animated: Story = { render: () => <Running /> };

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Astrolabe value={30} style={{ width: '6rem' }} />
      <Astrolabe value={60} />
      <Astrolabe value={90} style={{ width: '18rem' }} />
    </div>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <Astrolabe
      value={72}
      style={
        {
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-color-surface': '#eef2ff',
        } as CSSProperties
      }
    />
  ),
};
