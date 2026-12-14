import { MultiSelect } from '@driif/motiv/materia';
import { useState } from 'react';

const options = [
  { value: 'quartz', label: 'Quartz', hint: 'Clear and smoky' },
  { value: 'malachite', label: 'Malachite', hint: 'Banded green' },
  { value: 'jade', label: 'Jade' },
  { value: 'lapis', label: 'Lapis lazuli' },
  { value: 'garnet', label: 'Garnet' },
  { value: 'obsidian', label: 'Obsidian' },
  { value: 'amethyst', label: 'Amethyst' },
];

export function MultiSelectDemo() {
  const [minerals, setMinerals] = useState(['quartz', 'malachite']);
  return (
    <div style={{ width: '100%', maxWidth: '24rem', minHeight: '28rem' }}>
      <MultiSelect
        label="Minerals in the sample"
        options={options}
        value={minerals}
        onChange={setMinerals}
        name="minerals"
      />
    </div>
  );
}
