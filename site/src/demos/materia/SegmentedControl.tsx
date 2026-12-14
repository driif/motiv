import { SegmentedControl } from '@driif/motiv/materia';
import { useState } from 'react';

const options = [
  { value: 'dusk', label: 'Dusk', hint: 'Readings from sunset to midnight' },
  { value: 'night', label: 'Night', hint: 'The full observation window' },
  { value: 'dawn', label: 'Dawn', hint: 'The last hour before sunrise' },
];

export function SegmentedControlDemo() {
  const [span, setSpan] = useState('night');
  return (
    <SegmentedControl
      label="Observation window"
      options={options}
      value={span}
      onChange={setSpan}
      style={{ width: '20rem' }}
    />
  );
}
