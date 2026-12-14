import { Textarea } from '@driif/motiv/materia';
import { useState } from 'react';

export function TextareaDemo() {
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<string[]>([]);
  return (
    <>
      <Textarea
        label="Field notes"
        hint="Enter logs the note, Shift+Enter adds a line."
        placeholder="What did the sky show tonight?"
        rows={1}
        maxRows={5}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          if (draft.trim()) setSent([...sent, draft]);
          setDraft('');
        }}
      />
      {sent.length > 0 && <p>Notes logged: {sent.length}</p>}
    </>
  );
}
