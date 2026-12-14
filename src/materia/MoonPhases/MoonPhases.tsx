import type { ComponentProps, CSSProperties } from 'react';
import { cx } from '../../utils/cx';

export interface MoonPhasesProps extends Omit<ComponentProps<'div'>, 'children'> {
  value: number;
  max?: number;
  /** Number of moons, waxing from a thin crescent to full. */
  count?: number;
  label?: string;
}

/** The lit part of a waxing moon of radius 10 at (12, 12); lit runs from 0 (new) to 1 (full). */
function phase(lit: number) {
  const rx = (10 * Math.abs(1 - 2 * lit)).toFixed(2);
  return `M12 2A10 10 0 0 1 12 22A${rx} 10 0 0 ${lit > 0.5 ? 1 : 0} 12 2Z`;
}

export function MoonPhases({
  value,
  max = 100,
  count = 8,
  label = 'Progress',
  className,
  ...props
}: MoonPhasesProps) {
  const now = Math.min(max, Math.max(0, value));
  const reached = (now / max) * count;
  return (
    <div
      {...props}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={now}
      className={cx('motiv-materia-moon-phases', className)}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: moons are fixed positions in the row
          key={i}
          className="motiv-materia-moon-phases__moon"
          aria-hidden="true"
          data-lit={i + 1 <= reached || undefined}
          style={
            i < reached && reached < i + 1
              ? ({ '--_dawn': (reached - i).toFixed(2) } as CSSProperties)
              : undefined
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className="motiv-materia-moon-phases__light" d={phase((i + 1) / count)} />
          </svg>
        </span>
      ))}
    </div>
  );
}
