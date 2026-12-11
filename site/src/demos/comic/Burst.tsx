import { Burst } from '@driif/motiv/comic';
import type { CSSProperties } from 'react';

export function BurstDemo() {
  return (
    <>
      <Burst>POW!</Burst>
      <Burst tone="orange">BAM!</Burst>
      <Burst tone="green" style={{ '--motiv-burst-size': '5rem' } as CSSProperties}>
        NEW
      </Burst>
      <Burst
        tone="orange"
        aria-label="Half price"
        style={{ '--motiv-burst-size': '9rem' } as CSSProperties}
      >
        -50%
      </Burst>
    </>
  );
}
