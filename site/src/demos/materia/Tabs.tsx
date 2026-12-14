import { Tabs } from '@driif/motiv/materia';
import { useState } from 'react';

const items = [
  { value: 'survey', label: 'Survey', panel: 'Ice cores from the upper basin, logged at dawn.' },
  {
    value: 'specimens',
    label: 'Specimens',
    panel: 'Quartz, feldspar and mica, catalogued. '.repeat(20),
  },
  { value: 'plates', label: 'Plates', panel: 'Engraved plates of every find, ready to print.' },
];

export function TabsDemo() {
  const [tab, setTab] = useState('survey');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '26rem', height: '15rem' }}>
      <Tabs label="Expedition" items={items} value={tab} onChange={setTab} fill />
    </div>
  );
}
