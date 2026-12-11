import { Slider } from '@driif/motiv/comic';
import { useState } from 'react';

export function SliderDemo() {
  const [power, setPower] = useState(70);
  return (
    <Slider
      value={power}
      onChange={setPower}
      label="Power level"
      max={150}
      step={5}
      format={(v) => `${v}%`}
      marks={[0, 50, 100, 150]}
    />
  );
}
