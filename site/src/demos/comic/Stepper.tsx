import { Stepper } from '@driif/motiv/comic';
import { useState } from 'react';

export function StepperDemo() {
  const [lives, setLives] = useState(3);
  return <Stepper label="Lives" value={lives} onChange={setLives} min={1} max={9} />;
}
