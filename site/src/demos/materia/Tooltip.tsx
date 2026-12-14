import { Tooltip } from '@driif/motiv/materia';

export function TooltipDemo() {
  return (
    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '6rem' }}>
      Sample order
      <Tooltip
        content="Core samples are logged by depth, then by the day they were drawn."
        label="About sample order"
      />
    </p>
  );
}
