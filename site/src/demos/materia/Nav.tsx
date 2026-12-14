import { Nav } from '@driif/motiv/materia';
import { useState } from 'react';

const items = [
  { id: 'specimens', label: 'Specimens', count: 12 },
  { id: 'expeditions', label: 'Expeditions', count: 4 },
  { id: 'maps', label: 'Maps' },
  { id: 'help', label: 'Help', href: '#help' },
];

export function NavDemo() {
  const [page, setPage] = useState('specimens');
  return (
    <div style={{ width: '18rem' }}>
      <Nav label="Collection" items={items} value={page} onChange={setPage} />
    </div>
  );
}
