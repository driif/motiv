import { useRef } from 'react';
import type { StepperProps } from '../../components/Stepper';
import { cx } from '../../utils/cx';
import { playOnce, SHAKE } from '../../utils/motion';
import { useStepper } from '../../utils/useStepper';

export function Stepper({
  value,
  onChange,
  label,
  min = 0,
  max = 99,
  step = 1,
  decreaseLabel = `Decrease ${label}`,
  increaseLabel = `Increase ${label}`,
  className,
  ...props
}: StepperProps) {
  const digitsRef = useRef<HTMLSpanElement>(null);
  const { decimals, bump, onKeyDown } = useStepper({
    value,
    onChange,
    min,
    max,
    step,
    onOutOfRange: () => playOnce(digitsRef.current, SHAKE, { duration: 400 }),
  });

  return (
    <div {...props} className={cx('motiv-materia-stepper', className)}>
      <button
        type="button"
        className="motiv-materia-stepper__button"
        aria-label={decreaseLabel}
        onClick={() => bump(-step)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12" />
        </svg>
      </button>
      <div
        role="spinbutton"
        tabIndex={0}
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        className="motiv-materia-stepper__value"
        onKeyDown={onKeyDown}
      >
        {/* Keyed so every new value remounts and its glow passes once. */}
        <span key={value} ref={digitsRef} className="motiv-materia-stepper__digits">
          {value.toFixed(decimals)}
        </span>
      </div>
      <button
        type="button"
        className="motiv-materia-stepper__button"
        aria-label={increaseLabel}
        onClick={() => bump(step)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12M12 6v12" />
        </svg>
      </button>
    </div>
  );
}
