import { type CSSProperties, useId } from 'react';
import type { TextareaProps } from '../../drawn/Textarea';
import { cx } from '../../utils/cx';
import { fitHeight, useFitHeight } from '../../utils/fitHeight';

export function Textarea({
  label,
  hideLabel = false,
  hint,
  maxRows = 8,
  id,
  className,
  style,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const root = useFitHeight();

  return (
    <div
      ref={root}
      className={cx('motiv-materia-textarea', className)}
      style={{ ...style, '--_max-rows': maxRows } as CSSProperties}
      onInput={(event) => fitHeight(event.target as HTMLTextAreaElement)}
    >
      <label
        htmlFor={inputId}
        className={cx('motiv-materia-textarea__label', hideLabel && 'motiv-visually-hidden')}
      >
        {label}
      </label>
      <div className="motiv-materia-textarea__channel">
        <textarea
          aria-describedby={hint ? hintId : undefined}
          {...props}
          id={inputId}
          className="motiv-materia-textarea__input"
        />
      </div>
      {hint && (
        <p id={hintId} className="motiv-materia-textarea__hint">
          {hint}
        </p>
      )}
    </div>
  );
}
