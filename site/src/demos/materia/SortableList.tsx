import { SortableList } from '@driif/motiv/materia';
import { useState } from 'react';

const plan = [
  { id: 'cairn', label: 'Survey the cairn field', content: 'Ridge camp · 2 days' },
  { id: 'glacier', label: 'Core samples on the glacier tongue', content: 'Ice station · 3 days' },
  { id: 'cave', label: 'Map the crystal cave', content: 'Lower gallery · 1 day' },
  { id: 'notes', label: 'File the field notes', content: 'Archive · half a day' },
];

export function SortableListDemo() {
  const [items, setItems] = useState(plan);
  return (
    <SortableList
      aria-label="Expedition plan"
      items={items}
      onReorder={setItems}
      style={{ width: '100%', maxWidth: '28rem' }}
    />
  );
}
