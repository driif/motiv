import { RuneScale } from '@driif/motiv/materia';
import { useState } from 'react';

export function RuneScaleDemo() {
  const [gain, setGain] = useState(13);
  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: 'min(34rem, 100%)' }}>
      <RuneScale
        value={gain}
        onValueChange={setGain}
        label="Receiver gain"
        valueText={(value, max) => `Gain ${value} of ${max}`}
      />
      <span>Receiver gain: {gain} of 20</span>
    </div>
  );
}
