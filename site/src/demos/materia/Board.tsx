import { Board } from '@driif/motiv/materia';
import { useState } from 'react';

const finds = [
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

export function BoardDemo() {
  const [columns, setColumns] = useState(finds);
  return <Board columns={columns} onChange={setColumns} style={{ width: '100%' }} />;
}
