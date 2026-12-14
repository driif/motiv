import { Checkbox } from '@driif/motiv/materia';

export function CheckboxDemo() {
  return (
    <>
      <Checkbox
        label="Select all plates"
        ref={(input) => {
          if (input) input.indeterminate = true;
        }}
      />
      <Checkbox label="Log the night readings" defaultChecked />
      <Checkbox label="Copy them to the expedition archive" />
      <Checkbox label="Sealed volume" disabled />
    </>
  );
}
