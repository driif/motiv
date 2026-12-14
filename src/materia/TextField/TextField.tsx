import { useId } from 'react';
import type { TextFieldProps } from '../../drawn/TextField';
import { cx } from '../../utils/cx';

/**
 * The label always sits above the channel, so `labelPosition="float"` renders like `"above"`.
 * Set `aria-invalid` and put the message in `hint` to show the error state.
 */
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
        'motiv-materia-text-field',
        labelPosition !== 'float' && `motiv-materia-text-field--${labelPosition}`,
        className,
      )}
    >
      <label
        htmlFor={inputId}
        className={
          labelPosition === 'hidden' ? 'motiv-visually-hidden' : 'motiv-materia-text-field__label'
        }
      >
        {label}
      </label>
      <div className="motiv-materia-text-field__channel">
        <input
          {...props}
          id={inputId}
          type={type}
          className="motiv-materia-text-field__input"
          aria-describedby={cx(describedBy, hint ? hintId : undefined) || undefined}
        />
      </div>
      {hint && (
        <p id={hintId} className="motiv-materia-text-field__hint">
          {hint}
        </p>
      )}
    </div>
  );
}
