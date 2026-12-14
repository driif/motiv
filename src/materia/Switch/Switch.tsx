import { useId } from 'react';
import type { SwitchProps } from '../../drawn/Switch';
import { cx } from '../../utils/cx';

export function Switch({
  checked,
  onChange,
  label,
  id,
  className,
  style,
  onClick,
  ...props
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  return (
    <span className={cx('motiv-materia-switch', className)} style={style}>
      <button
        type="button"
        {...props}
        id={switchId}
        role="switch"
        aria-checked={checked}
        className="motiv-materia-switch__track"
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          onChange(!checked);
        }}
      >
        <span className="motiv-materia-switch__knob" aria-hidden="true" />
      </button>
      <label htmlFor={switchId} className="motiv-materia-switch__label">
        {label}
      </label>
    </span>
  );
}
