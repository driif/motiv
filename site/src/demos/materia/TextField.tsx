import { TextField } from '@driif/motiv/materia';

export function TextFieldDemo() {
  return (
    <>
      <TextField label="Observer" defaultValue="Caroline Herschel" />
      <TextField label="Email" type="email" hint="Night reports go to this address." />
      <TextField
        label="Station code"
        defaultValue="OBS-7"
        hint="Use four letters, a dash and a number, like PALM-2."
        aria-invalid
      />
      <TextField label="Plate number" labelPosition="hidden" defaultValue="Plate 14" />
      <TextField label="Accent" type="color" defaultValue="#007a73" />
    </>
  );
}
