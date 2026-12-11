import { useId } from 'react';
import type { DatePickerProps } from '../../components/DatePicker';
import { cx } from '../../utils/cx';
import { useDatePicker } from '../../utils/useDatePicker';

export function DatePicker({
  type = 'date',
  label,
  hint,
  clearLabel = 'Clear',
  id,
  ref,
  className,
  value,
  defaultValue,
  disabled,
  readOnly,
  onChange,
  'aria-describedby': describedBy,
  ...props
}: DatePickerProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const labelId = `${inputId}-label`;
  const hintId = `${inputId}-hint`;
  const clearId = `${inputId}-clear`;
  const { filled, inputProps, clear } = useDatePicker({ ref, value, defaultValue, onChange });

  return (
    <div className={cx('motiv-comic-text-field motiv-comic-date-picker', className)}>
      <label id={labelId} htmlFor={inputId} className="motiv-comic-text-field__label">
        {label}
      </label>
      <div className="motiv-comic-date-picker__control">
        <input
          {...props}
          {...inputProps}
          id={inputId}
          type={type}
          className="motiv-comic-text-field__input motiv-comic-date-picker__input"
          disabled={disabled}
          readOnly={readOnly}
          aria-describedby={cx(describedBy, hint ? hintId : undefined) || undefined}
        />
        {filled && !disabled && !readOnly && (
          <button
            id={clearId}
            type="button"
            className="motiv-comic-date-picker__clear"
            aria-labelledby={`${clearId} ${labelId}`}
            onClick={clear}
          >
            <span className="motiv-visually-hidden">{clearLabel}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        )}
      </div>
      {hint && (
        <p id={hintId} className="motiv-comic-text-field__hint">
          {hint}
        </p>
      )}
    </div>
  );
}
