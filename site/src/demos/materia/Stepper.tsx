import { Stepper } from '@driif/motiv/materia';
import { useState } from 'react';

export function StepperDemo() {
  const [cores, setCores] = useState(3);
  return <Stepper label="Ice cores" value={cores} onChange={setCores} min={1} max={9} />;
}
