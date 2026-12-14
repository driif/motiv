import { MoonPhases } from '@driif/motiv/materia';

export function MoonPhasesDemo() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <MoonPhases value={58} label="Archive upload" />
      <MoonPhases value={9} max={14} count={14} label="Nights observed this cycle" />
    </div>
  );
}
