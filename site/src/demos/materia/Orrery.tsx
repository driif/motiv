import { Orrery } from '@driif/motiv/materia';

export function OrreryDemo() {
  return (
    <>
      <Orrery label="Loading star charts" style={{ width: '8rem' }} />
      <p style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', margin: 0 }}>
        <Orrery style={{ width: '2.5rem' }} label="Fetching readings" />
        Fetching readings from the observatory…
      </p>
    </>
  );
}
