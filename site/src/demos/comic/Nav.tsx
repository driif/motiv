import { Nav } from '@driif/motiv/comic';
import { useState } from 'react';

const items = [
  { id: 'issues', label: 'Issues', count: 12 },
  { id: 'heroes', label: 'Heroes', count: 4 },
  { id: 'villains', label: 'Villains' },
  { id: 'help', label: 'Help', href: '#help' },
];

export function NavDemo() {
  const [page, setPage] = useState('issues');
  return (
    <div style={{ width: '18rem' }}>
      <Nav label="Library" items={items} value={page} onChange={setPage} />
    </div>
  );
}
