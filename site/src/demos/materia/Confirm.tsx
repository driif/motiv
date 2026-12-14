import { Button, Confirm } from '@driif/motiv/materia';
import { useState } from 'react';

export function ConfirmDemo() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function remove() {
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setPending(false);
    setOpen(false);
  }

  return (
    <div style={{ minHeight: '28rem' }}>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete survey
      </Button>
      <Confirm
        open={open}
        title="Delete northern-glacier?"
        slug="northern-glacier"
        pending={pending}
        onCancel={() => setOpen(false)}
        onConfirm={remove}
      >
        <p>This also deletes its 12 specimen records and 48 engraved plates.</p>
      </Confirm>
    </div>
  );
}
