import { Progress } from '@driif/motiv/materia';
import type { CSSProperties } from 'react';

export function ProgressDemo() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '20rem' }}>
      <Progress value={62} label="Cataloguing samples" />
      <Progress
        value={100}
        label="Survey complete"
        style={{ '--motiv-progress-accent': 'var(--motiv-color-secondary)' } as CSSProperties}
      />
      <Progress label="Calibrating the spectrometer" />
    </div>
  );
}
