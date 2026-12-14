import { type ComponentProps, type PointerEvent, useRef } from 'react';
import { cx } from '../../utils/cx';

export interface EclipseProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Names the illustration for screen readers; without it the eclipse is decorative. */
  label?: string;
}

// A low-discrepancy (R2) scatter: evenly spread, never on a grid, the same on server and client.
const STARS = Array.from({ length: 42 }, (_, i) => ({
  x: (((0.5 + i * 0.7548776662) % 1) * 160).toFixed(1),
  y: (((0.5 + i * 0.569840291) % 1) * 100).toFixed(1),
  r: [0.35, 0.55, 0.8][i % 3],
  o: [0.35, 0.8, 0.5, 0.65, 0.25][i % 5],
}));

export function Eclipse({ label, className, onPointerMove, ...props }: EclipseProps) {
  const angle = useRef(-40);
  return (
    <div
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...props}
      className={cx('motiv-materia-eclipse', className)}
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        const box = event.currentTarget.getBoundingClientRect();
        const toward =
          (Math.atan2(
            event.clientX - box.left - box.width / 2,
            box.top + box.height / 2 - event.clientY,
          ) *
            180) /
          Math.PI;
        // Turn the short way round, so the light never spins back across the disc.
        angle.current += ((((toward - angle.current + 180) % 360) + 360) % 360) - 180;
        event.currentTarget.style.setProperty('--_angle', `${angle.current.toFixed(1)}deg`);
      }}
    >
      <svg
        className="motiv-materia-eclipse__stars"
        viewBox="0 0 160 100"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {STARS.map((star) => (
          <circle key={`${star.x},${star.y}`} cx={star.x} cy={star.y} r={star.r} opacity={star.o} />
        ))}
      </svg>
      <span className="motiv-materia-eclipse__corona" />
      <span className="motiv-materia-eclipse__flare" />
      <span className="motiv-materia-eclipse__disc" />
    </div>
  );
}
