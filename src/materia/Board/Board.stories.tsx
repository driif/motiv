import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { Board, type BoardColumn } from './Board';

const finds: BoardColumn[] = [
  {
    id: 'logged',
    title: 'Logged',
    items: [
      { id: 'quartz', label: 'Smoky quartz cluster', content: 'North scree · 340 g' },
      { id: 'garnet', label: 'Almandine garnet', content: 'Riverbed · 12 g' },
      { id: 'mica', label: 'Mica sheets' },
    ],
  },
  {
    id: 'lab',
    title: 'In the lab',
    items: [{ id: 'malachite', label: 'Malachite nodule', content: 'Thin section pending' }],
  },
  { id: 'archive', title: 'Archived', items: [] },
];

function Demo({ style }: { style?: CSSProperties }) {
  const [columns, setColumns] = useState(finds);
  return <Board columns={columns} onChange={setColumns} style={style} />;
}

const meta = {
  title: 'Materia/Board',
  component: Board,
  decorators: [withMateria],
  args: { columns: finds, onChange: () => {} },
} satisfies Meta<typeof Board>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Demo /> };

export const Themes: Story = { render: () => <ThemePair>{() => <Demo />}</ThemePair> };

export const TokenOverride: Story = {
  render: () => (
    <Demo
      style={
        {
          '--motiv-materia-energy': '#2563eb',
          '--motiv-materia-slab': 'none',
          '--motiv-color-surface': '#eef2ff',
          '--motiv-radius': '0',
        } as CSSProperties
      }
    />
  ),
};
