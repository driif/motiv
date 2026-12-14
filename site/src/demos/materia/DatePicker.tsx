import { DatePicker } from '@driif/motiv/materia';
import { useState } from 'react';

export function DatePickerDemo() {
  const [night, setNight] = useState('2026-11-13');
  return (
    <>
      <DatePicker
        label="Observation night"
        value={night}
        onChange={(event) => setNight(event.target.value)}
        hint={`Value: "${night}"`}
      />
      <DatePicker
        label="Telescope slot"
        type="datetime-local"
        min="2026-11-02T21:00"
        hint="Not before 2 November 2026, 21:00."
      />
    </>
  );
}
