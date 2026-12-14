import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  useState,
} from 'react';
import { cx } from '../../utils/cx';

export interface RuneScaleProps
  extends Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  label?: string;
  valueText?: (value: number, max: number) => string;
  disabled?: boolean;
}

// One original stroke glyph per stone (24×24), cycled when max exceeds the table.
const RUNES = [
  'M12 3v18M12 8l5 4-5 4',
  'M8 3v18M8 7l8 5-8 5M16 3v4',
  'M7 4l10 16M17 4L7 20M12 4v4',
  'M12 3v18M7 8l5 4 5-4M7 15l5 4 5-4',
  'M6 20V8l6-5 6 5v12M12 3v9',
  'M8 4v16M16 4v16M8 12l8-4M8 16l8-4',
  'M12 3l6 9-6 9-6-9zM12 8v8',
  'M6 6h12M12 6v14M8 14l4 6 4-6',
  'M7 3v18M7 10h6l4-4M13 10l4 4',
  'M12 3v7l-6 10M12 10l6 10M8 16h8',
  'M5 12h14M12 5v14M8 8l8 8',
  'M9 3v18M9 9l7-3v12M9 15l7-3',
  'M6 4l6 8 6-8M12 12v8M8 20h8',
  'M12 3v18M12 12l6-6M12 12l-6 6M6 6l3 3',
  'M6 18V6l12 12V6',
  'M7 7l5-4 5 4-5 4zM12 11v10M8 17h8',
  'M8 3v18M8 3l8 5-8 5M16 13v8',
  'M5 16l7-12 7 12zM9 16v4M15 16v4',
  'M12 3v18M6 7h12M6 7v5M18 12v5',
  'M7 5l10 7-10 7M17 5v14',
];

// Silhouettes, heights and widths repeat on different cycles, so neighbours never match.
const CUTS = [
  'polygon(8% 6%, 46% 0, 92% 4%, 100% 22%, 96% 100%, 4% 100%, 0 18%)',
  'polygon(0 10%, 30% 2%, 70% 0, 100% 12%, 100% 100%, 0 96%)',
  'polygon(14% 0, 100% 8%, 94% 52%, 100% 100%, 0 100%, 4% 40%)',
  'polygon(50% 0, 100% 14%, 96% 100%, 6% 100%, 0 16%)',
  'polygon(0 4%, 82% 0, 100% 18%, 100% 92%, 90% 100%, 0 100%)',
  'polygon(6% 12%, 38% 0, 100% 6%, 92% 100%, 0 100%)',
  'polygon(0 0, 100% 10%, 100% 86%, 88% 100%, 8% 100%, 0 70%)',
];
const RISE = [0, 0.07, -0.04, 0.1, -0.06];
const WIDTHS = [1, 0.84, 1.18, 0.92, 1.08, 0.88];

const clamp = (n: number, max: number) => Math.min(max, Math.max(0, Math.round(n)));

export function RuneScale({
  value,
  defaultValue = 0,
  onValueChange,
  max = 20,
  label = 'Intensity',
  valueText = (v, m) => `${v} of ${m}`,
  disabled = false,
  className,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  ...props
}: RuneScaleProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = clamp(value ?? inner, max);
  const page = Math.max(1, Math.round(max / 10));

  const commit = (next: number) => {
    const clamped = clamp(next, max);
    if (clamped === current) return;
    if (value === undefined) setInner(clamped);
    onValueChange?.(clamped);
  };

  // The stone under x, or the last one left of it; left of the first stone is 0.
  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const stones = event.currentTarget.querySelectorAll('.motiv-materia-rune-scale__stone');
    let next = 0;
    stones.forEach((stone, i) => {
      if (event.clientX >= stone.getBoundingClientRect().left) next = i + 1;
    });
    commit(next);
  };

  const keys: Record<string, number> = {
    ArrowRight: current + 1,
    ArrowUp: current + 1,
    ArrowLeft: current - 1,
    ArrowDown: current - 1,
    PageUp: current + page,
    PageDown: current - page,
    Home: 0,
    End: max,
  };

  return (
    <div
      {...props}
      role="slider"
      tabIndex={disabled ? undefined : 0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={valueText(current, max)}
      aria-disabled={disabled || undefined}
      className={cx('motiv-materia-rune-scale', className)}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event);
        if (disabled || !(event.key in keys)) return;
        event.preventDefault();
        commit(keys[event.key]);
      }}
      onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
        onPointerDown?.(event);
        if (disabled || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        pick(event);
      }}
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        if (!disabled && event.currentTarget.hasPointerCapture(event.pointerId)) pick(event);
      }}
    >
      {Array.from({ length: max }, (_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: stones are positions on the scale
          key={i}
          className="motiv-materia-rune-scale__stone"
          data-lit={i < current || undefined}
          data-crest={i === current - 1 || undefined}
          aria-hidden="true"
          style={
            {
              '--_cut': CUTS[i % CUTS.length],
              '--_rise': (0.66 + (0.34 * i) / Math.max(1, max - 1) + RISE[i % RISE.length]).toFixed(
                3,
              ),
              '--_w': WIDTHS[i % WIDTHS.length],
              '--_i': i,
            } as CSSProperties
          }
        >
          <svg className="motiv-materia-rune-scale__rune" viewBox="0 0 24 24" aria-hidden="true">
            <path className="motiv-materia-rune-scale__groove" d={RUNES[i % RUNES.length]} />
            <path
              className="motiv-materia-rune-scale__ember"
              d={RUNES[i % RUNES.length]}
              pathLength={1}
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
