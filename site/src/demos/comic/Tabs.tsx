import { Tabs } from '@driif/motiv/comic';
import { useState } from 'react';

const items = [
  { value: 'origin', label: 'Origin', panel: 'Where it all began: one button, one very loud POW.' },
  { value: 'team-up', label: 'Team-up', panel: 'Every component in one panel. '.repeat(20) },
  { value: 'epilogue', label: 'Epilogue', panel: 'Quiet, for now. To be continued…' },
];

export function TabsDemo() {
  const [tab, setTab] = useState('origin');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '26rem', height: '14rem' }}>
      <Tabs label="Chapters" items={items} value={tab} onChange={setTab} fill />
    </div>
  );
}
