import { TextField } from '@driif/motiv/comic';

export function TextFieldDemo() {
  return (
    <>
      <TextField label="Your name" defaultValue="Ada Lovelace" />
      <TextField label="Email" type="email" hint="We only use it to reply." />
      <TextField label="Issue title" labelPosition="hidden" defaultValue="Issue #1" />
      <TextField label="Accent" type="color" defaultValue="#ff6a1f" />
    </>
  );
}
