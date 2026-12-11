import { Progress } from '@driif/motiv/comic';
import type { CSSProperties } from 'react';

export function ProgressDemo() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '20rem' }}>
      <Progress value={62} label="Uploading" />
      <Progress
        value={100}
        label="HP"
        style={{ '--motiv-progress-accent': 'var(--motiv-color-secondary)' } as CSSProperties}
      />
      <Progress label="Loading next issue" />
    </div>
  );
}
