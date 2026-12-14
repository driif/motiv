import { Switch } from '@driif/motiv/materia';
import { useState } from 'react';

export function SwitchDemo() {
  const [tracking, setTracking] = useState(true);
  const [dome, setDome] = useState(false);
  return (
    <>
      <Switch checked={tracking} onChange={setTracking} label="Sidereal tracking" />
      <Switch checked={dome} onChange={setDome} label="Dome heating" />
    </>
  );
}
