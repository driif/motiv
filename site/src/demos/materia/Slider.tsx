import { Slider } from '@driif/motiv/materia';
import { useState } from 'react';

export function SliderDemo() {
  const [exposure, setExposure] = useState(90);
  return (
    <Slider
      value={exposure}
      onChange={setExposure}
      label="Exposure"
      max={240}
      step={10}
      format={(v) => `${v} s`}
      marks={[0, 60, 120, 180, 240]}
    />
  );
}
