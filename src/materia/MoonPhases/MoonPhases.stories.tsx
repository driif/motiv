import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useEffect, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { MoonPhases } from './MoonPhases';

function Running() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 4)), 400);
    return () => clearInterval(timer);
  }, []);
  return <MoonPhases value={value} label="Upload" />;
}

const meta = {
  title: 'Materia/MoonPhases',
  component: MoonPhases,
  decorators: [withMateria],
  args: { value: 58, label: 'Survey' },
} satisfies Meta<typeof MoonPhases>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <>
          <MoonPhases value={0} label="Not started" />
          <MoonPhases value={45} label="Under way" />
          <MoonPhases value={100} label="Done" />
          <MoonPhases value={5} max={7} count={7} label="Nights observed" />
        </>
      )}
    </ThemePair>
  ),
};

export const Animated: Story = { render: () => <Running /> };

export const TokenOverride: Story = {
  render: () => (
    <MoonPhases
      value={70}
      style={
        {
          '--motiv-materia-energy': '#3b82f6',
          '--motiv-materia-glow': '#bfdbfe',
          '--motiv-space': '0.4rem',
        } as CSSProperties
      }
    />
  ),
};
