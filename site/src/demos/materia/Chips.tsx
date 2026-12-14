import { Chips } from '@driif/motiv/materia';
import { useState } from 'react';

const minerals = [
  { value: 'quartz', label: 'Quartz' },
  { value: 'malachite', label: 'Malachite' },
  { value: 'jade', label: 'Jade' },
  { value: 'lapis', label: 'Lapis lazuli' },
  { value: 'garnet', label: 'Garnet' },
];

export function ChipsDemo() {
  const [picked, setPicked] = useState(['quartz', 'jade']);
  return <Chips label="Minerals" options={minerals} value={picked} onChange={setPicked} />;
}
