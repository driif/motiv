import { Button, Dialog, TextField } from '@driif/motiv/materia';
import { useState } from 'react';

export function DialogDemo() {
  const [open, setOpen] = useState<'md' | 'wide' | null>(null);
  const close = () => setOpen(null);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: '1rem',
        minHeight: '28rem',
      }}
    >
      <Button onClick={() => setOpen('md')}>Log specimen</Button>
      <Button variant="outline" onClick={() => setOpen('wide')}>
        Read the field notes
      </Button>
      <Dialog open={open === 'md'} title="Log specimen" onClose={close}>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <TextField label="Name" defaultValue="Rose quartz" />
          <TextField label="Locality" />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button onClick={close}>Save</Button>
          </div>
        </div>
      </Dialog>
      <Dialog
        open={open === 'wide'}
        size="wide"
        title="Northern glacier, field notes"
        onClose={close}
      >
        <ol>
          {Array.from({ length: 24 }, (_, i) => `Day ${i + 1}`).map((day) => (
            <li key={day}>{day}: core depth, ice temperature, samples taken and the weather</li>
          ))}
        </ol>
      </Dialog>
    </div>
  );
}
