import { Tooltip } from '@driif/motiv/comic';

export function TooltipDemo() {
  return (
    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '6rem' }}>
      Four styles, one API
      <Tooltip
        content="Kinetic, drawn, matrix and comic share the same props."
        label="About styles"
      />
    </p>
  );
}
