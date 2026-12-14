import { Select } from '@driif/motiv/materia';
import { useState } from 'react';

const instruments = [
  { value: 'refractor', label: 'Great refractor', code: 'GR', hint: 'North dome, 38 cm lens.' },
  { value: 'reflector', label: 'Reflector', code: 'RF', hint: 'South dome, wide field.' },
  { value: 'transit', label: 'Transit circle', hint: 'Meridian hall, timing only.' },
];

export function SelectDemo() {
  const [instrument, setInstrument] = useState('refractor');
  return (
    <div style={{ display: 'grid', alignContent: 'start', width: '20rem', minHeight: '16rem' }}>
      <Select
        label="Instrument"
        options={instruments}
        value={instrument}
        onChange={setInstrument}
        clearable
      />
    </div>
  );
}
