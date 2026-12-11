import { MenuButton } from '@driif/motiv/comic';
import { useState } from 'react';

export function MenuButtonDemo() {
  const [open, setOpen] = useState(false);
  return <MenuButton open={open} onToggle={() => setOpen(!open)} />;
}
