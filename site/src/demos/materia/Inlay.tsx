import { Inlay } from '@driif/motiv/materia';
import { useState } from 'react';

const gems = [
  { id: 'aquamarine', label: 'Aquamarine' },
  { id: 'amethyst', label: 'Amethyst' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'topaz', label: 'Topaz' },
  { id: 'beryl', label: 'Beryl' },
];

const sockets = [
  { id: 'lens', label: 'Lens' },
  { id: 'dial', label: 'Dial' },
  { id: 'crown', label: 'Crown' },
];

export function InlayDemo() {
  const [value, setValue] = useState<Record<string, string | null>>({ dial: 'amethyst' });
  return (
    <Inlay
      gems={gems}
      sockets={sockets}
      value={value}
      onChange={setValue}
      trayLabel="Unset stones"
      style={{ width: '100%', maxWidth: '30rem' }}
    />
  );
}
