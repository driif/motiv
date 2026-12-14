import { Astrolabe } from '@driif/motiv/materia';

export function AstrolabeDemo() {
  return (
    <>
      <Astrolabe value={64} label="Sky survey" />
      <Astrolabe value={3} max={4} label="Telescope calibration" style={{ width: '8rem' }} />
      <Astrolabe label="Aligning the mount" style={{ width: '8rem' }} />
    </>
  );
}
