import { Chips } from '@driif/motiv/comic';
import { useState } from 'react';

const powers = [
  { value: 'flight', label: 'Flight' },
  { value: 'strength', label: 'Super strength' },
  { value: 'speed', label: 'Speed' },
  { value: 'invisibility', label: 'Invisibility' },
];

export function ChipsDemo() {
  const [picked, setPicked] = useState(['flight', 'speed']);
  return <Chips label="Powers" options={powers} value={picked} onChange={setPicked} />;
}
