import { Button, Dialog, TextField } from '@driif/motiv/comic';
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
      <Button onClick={() => setOpen('md')}>Edit hero</Button>
      <Button variant="outline" onClick={() => setOpen('wide')}>
        Read the script
      </Button>
      <Dialog open={open === 'md'} title="Edit hero" onClose={close}>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <TextField label="Name" defaultValue="Captain Motiv" />
          <TextField label="Catchphrase" />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" bursts={[]} onClick={close}>
              Cancel
            </Button>
            <Button onClick={close}>Save</Button>
          </div>
        </div>
      </Dialog>
      <Dialog open={open === 'wide'} size="wide" title="Issue #42 script" onClose={close}>
        <ol>
          {Array.from({ length: 24 }, (_, i) => `Panel ${i + 1}`).map((panel) => (
            <li key={panel}>{panel}: wide shot, two speech bubbles and one sound effect</li>
          ))}
        </ol>
      </Dialog>
    </div>
  );
}
