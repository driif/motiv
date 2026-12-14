import type { ComponentProps, CSSProperties } from 'react';
import { cx } from '../../utils/cx';

export interface AstrolabeProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Leave out for an indeterminate dial. */
  value?: number;
  max?: number;
  label?: string;
}

const TICKS = Array.from({ length: 60 }, (_, i) => {
  const a = (i / 60) * 2 * Math.PI;
  const inner = i % 5 === 0 ? 79 : 84;
  const at = (r: number) => [
    (100 + r * Math.sin(a)).toFixed(2),
    (100 - r * Math.cos(a)).toFixed(2),
  ];
  const [x1, y1] = at(inner);
  const [x2, y2] = at(90);
  return { x1, y1, x2, y2, major: i % 5 === 0 };
});

// The rete: an eccentric ecliptic ring and star pointers ending in small stars.
const POINTERS = [
  'M100 64 Q112 58 118 46',
  'M128 76 Q142 78 150 70',
  'M134 106 Q146 116 147 128',
  'M112 125 Q112 138 104 148',
  'M78 118 Q66 128 54 128',
  'M68 86 Q56 80 52 66',
];
const STARS = [
  [118, 46],
  [150, 70],
  [147, 128],
  [104, 148],
  [54, 128],
  [52, 66],
];

export function Astrolabe({
  value,
  max = 100,
  label = 'Progress',
  className,
  style,
  ...props
}: AstrolabeProps) {
  const now = value === undefined ? undefined : Math.min(max, Math.max(0, value));
  const percent = now === undefined ? undefined : max > 0 ? Math.round((now / max) * 100) : 0;
  return (
    <div
      {...props}
      role="progressbar"
      aria-label={label}
      aria-valuemin={now === undefined ? undefined : 0}
      aria-valuemax={now === undefined ? undefined : max}
      aria-valuenow={now}
      className={cx('motiv-materia-astrolabe', className)}
      style={{ ...style, '--_p': percent } as CSSProperties}
      data-indeterminate={percent === undefined || undefined}
      data-complete={percent === 100 || undefined}
    >
      <svg className="motiv-materia-astrolabe__dial" viewBox="0 0 200 200" aria-hidden="true">
        <g className="motiv-materia-astrolabe__engraving">
          <circle cx="100" cy="100" r="94" />
          <circle cx="100" cy="100" r="76" />
          {TICKS.map((tick) => (
            <line
              key={`${tick.x1},${tick.y1}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              strokeWidth={tick.major ? 1.6 : 0.8}
            />
          ))}
        </g>
        <g className="motiv-materia-astrolabe__rete">
          <circle cx="100" cy="92" r="36" />
          <circle className="motiv-materia-astrolabe__tropic" cx="100" cy="100" r="52" />
          {POINTERS.map((d) => (
            <path key={d} d={d} />
          ))}
          {STARS.map(([cx, cy]) => (
            <circle
              key={`${cx},${cy}`}
              className="motiv-materia-astrolabe__star"
              cx={cx}
              cy={cy}
              r="1.8"
            />
          ))}
        </g>
        <circle className="motiv-materia-astrolabe__track" cx="100" cy="100" r="66" />
        <g className="motiv-materia-astrolabe__orbit">
          <circle
            className="motiv-materia-astrolabe__arc"
            cx="100"
            cy="100"
            r="66"
            transform="rotate(-90 100 100)"
          />
          <g className="motiv-materia-astrolabe__pointer">
            <path d="M100 25 L102 32 L109 34 L102 36 L100 43 L98 36 L91 34 L98 32 Z" />
          </g>
        </g>
        {percent !== undefined && (
          <text
            className="motiv-materia-astrolabe__value"
            x="100"
            y="111"
            textAnchor="middle"
            fontSize="30"
          >
            {percent}%
          </text>
        )}
      </svg>
    </div>
  );
}
