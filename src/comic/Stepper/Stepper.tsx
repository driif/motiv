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
    <div {...props} className={cx('motiv-comic-stepper', className)}>
      <button
        type="button"
        className="motiv-comic-stepper__button"
        aria-label={decreaseLabel}
        onClick={() => bump(-step)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5.5 12.3c4.4-.4 8.7-.5 13 .1" />
        </svg>
      </button>
      <div
        role="spinbutton"
        tabIndex={0}
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        className="motiv-comic-stepper__value"
        onKeyDown={onKeyDown}
      >
        {/* Keyed so every new value remounts and pops in. */}
        <span key={value} ref={digitsRef} className="motiv-comic-stepper__digits">
          {value.toFixed(decimals)}
        </span>
      </div>
      <button
        type="button"
        className="motiv-comic-stepper__button"
        aria-label={increaseLabel}
        onClick={() => bump(step)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5.5 12.3c4.4-.4 8.7-.5 13 .1M12.1 5.5c-.3 4.4-.2 8.7.2 13" />
        </svg>
      </button>
    </div>
  );
}
