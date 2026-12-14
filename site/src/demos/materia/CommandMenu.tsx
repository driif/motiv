import { CommandMenu } from '@driif/motiv/materia';
import { useState } from 'react';

export function CommandMenuDemo() {
  const [last, setLast] = useState('nothing yet');
  const [open, setOpen] = useState(false);
  const commands = [
    {
      id: 'log',
      label: 'Log a specimen',
      shortcut: 'L',
      onSelect: () => setLast('Log a specimen'),
    },
    {
      id: 'plan',
      label: 'Plan an expedition',
      shortcut: 'E',
      onSelect: () => setLast('Plan an expedition'),
    },
    { id: 'archive', label: 'Open the archive', onSelect: () => setLast('Open the archive') },
    {
      id: 'publish',
      label: 'Publish the survey',
      onSelect: () => setLast('Publish the survey'),
      disabled: true,
      disabledReason: 'Curators only',
    },
  ];
  return (
    <div
      style={{
        display: 'grid',
        alignContent: 'start',
        gap: '0.75rem',
        width: '20rem',
        minHeight: '16rem',
      }}
    >
      <CommandMenu commands={commands} hotkey open={open} onOpenChange={setOpen} />
      <span>
        Menu {open ? 'open' : 'closed'} · last command: {last}
      </span>
    </div>
  );
}
