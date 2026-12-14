import { MenuButton } from '@driif/motiv/materia';
import { useState } from 'react';

export function MenuButtonDemo() {
  const [open, setOpen] = useState(false);
  return <MenuButton open={open} onToggle={() => setOpen(!open)} />;
}
