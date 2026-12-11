import { useId } from 'react';
import type { TextFieldProps } from '../../drawn/TextField';
import { cx } from '../../utils/cx';

/** The label always sits above the box, so `labelPosition="float"` renders like `"above"`. */
export function TextField({
  label,
  hint,
  labelPosition = 'float',
  id,
  type = 'text',
  className,
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  return (
    <div
      className={cx(
        'motiv-comic-text-field',
        labelPosition !== 'float' && `motiv-comic-text-field--${labelPosition}`,
        className,
      )}
    >
      <label
        htmlFor={inputId}
        className={
          labelPosition === 'hidden' ? 'motiv-visually-hidden' : 'motiv-comic-text-field__label'
        }
      >
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        className="motiv-comic-text-field__input"
        aria-describedby={cx(describedBy, hint ? hintId : undefined) || undefined}
      />
      {hint && (
        <p id={hintId} className="motiv-comic-text-field__hint">
          {hint}
        </p>
      )}
    </div>
  );
}
