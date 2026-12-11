import { Button, Confirm } from '@driif/motiv/comic';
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
        Delete issue
      </Button>
      <Confirm
        open={open}
        title="Delete issue-42?"
        slug="issue-42"
        pending={pending}
        onCancel={() => setOpen(false)}
        onConfirm={remove}
      >
        <p>This also deletes its 6 panels and 2 cliffhangers.</p>
      </Confirm>
    </div>
  );
}
