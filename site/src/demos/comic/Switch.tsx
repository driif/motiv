import { Switch } from '@driif/motiv/comic';
import { useState } from 'react';

export function SwitchDemo() {
  const [sound, setSound] = useState(true);
  const [motion, setMotion] = useState(false);
  return (
    <>
      <Switch checked={sound} onChange={setSound} label="Sound effects" />
      <Switch checked={motion} onChange={setMotion} label="Panel animations" />
    </>
  );
}
