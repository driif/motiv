import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Inlay, type InlayProps } from './Inlay';

const gems = [
  { id: 'aquamarine', label: 'Aquamarine' },
  { id: 'amethyst', label: 'Amethyst' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'topaz', label: 'Topaz' },
  { id: 'beryl', label: 'Beryl' },
];
const sockets = [
  { id: 'lens', label: 'Lens' },
  { id: 'dial', label: 'Dial' },
  { id: 'crown', label: 'Crown' },
];

function Demo({
  initial = { dial: 'amethyst' },
  style,
}: {
  initial?: InlayProps['value'];
  style?: CSSProperties;
}) {
  const [value, setValue] = useState(initial);
  return (
    <Inlay
      gems={gems}
      sockets={sockets}
      value={value}
      onChange={setValue}
      trayLabel="Unset stones"
      style={{ maxWidth: '30rem', ...style }}
    />
  );
}

const meta = {
  title: 'Materia/Inlay',
  component: Inlay,
  decorators: [withMateria],
  args: { gems, sockets, value: {}, onChange: () => {} },
} satisfies Meta<typeof Inlay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Demo /> };

export const Themes: Story = { render: () => <ThemePair>{() => <Demo />}</ThemePair> };

export const Empty: Story = { render: () => <Demo initial={{}} /> };

export const TokenOverride: Story = {
  render: () => (
    <Demo
      style={
        {
          '--motiv-materia-energy': '#2563eb',
          '--motiv-materia-rare': '#db2777',
          '--motiv-materia-carve': '0',
        } as CSSProperties
      }
    />
  ),
};
