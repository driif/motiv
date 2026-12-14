import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { SortableList, type SortableListItem } from './SortableList';

const stops: SortableListItem[] = [
  { id: 'cairn', label: 'Survey the cairn field', content: 'Ridge camp · 2 days' },
  { id: 'glacier', label: 'Core samples on the glacier tongue', content: 'Ice station · 3 days' },
  { id: 'cave', label: 'Map the crystal cave', content: 'Lower gallery · 1 day' },
  { id: 'archive', label: 'File the field notes', content: 'Archive · half a day' },
];

function Demo({ items = stops, style }: { items?: SortableListItem[]; style?: CSSProperties }) {
  const [order, setOrder] = useState(items);
  return (
    <SortableList
      aria-label="Expedition plan"
      items={order}
      onReorder={setOrder}
      style={{ maxWidth: '26rem', ...style }}
    />
  );
}

const meta = {
  title: 'Materia/SortableList',
  component: SortableList,
  decorators: [withMateria],
  args: { items: stops, onReorder: () => {} },
} satisfies Meta<typeof SortableList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Demo /> };

export const Themes: Story = { render: () => <ThemePair>{() => <Demo />}</ThemePair> };

export const LabelsOnly: Story = {
  render: () => (
    <Demo
      items={[
        { id: 'q', label: 'Quartz' },
        { id: 'o', label: 'Obsidian' },
        { id: 'm', label: 'Malachite' },
      ]}
    />
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <Demo
      style={
        {
          '--motiv-color-surface': '#eef2ff',
          '--motiv-materia-energy': '#2563eb',
          '--motiv-materia-carve-sm': '0',
          '--motiv-materia-slab': 'none',
        } as CSSProperties
      }
    />
  ),
};
