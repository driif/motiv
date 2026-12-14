import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Switch } from './Switch';

function Demo({ initial = false, label = 'Night watch' }) {
  const [checked, setChecked] = useState(initial);
  return <Switch checked={checked} onChange={setChecked} label={label} />;
}

const meta = {
  title: 'Materia/Switch',
  component: Switch,
  decorators: [withMateria],
  args: { checked: false, onChange: () => {}, label: 'Night watch' },
  render: () => <Demo />,
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = { render: (args) => <Switch {...args} checked disabled /> };

export const Themes: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <>
          <Demo initial />
          <Demo label="Sync the star charts" />
          <Switch checked disabled onChange={() => {}} label="Sealed" />
        </>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-switch-accent': 'var(--motiv-color-primary)',
          '--motiv-switch-radius': '4px',
        } as CSSProperties
      }
    >
      <Demo initial />
    </div>
  ),
};
