import type { CheckboxProps } from '../../drawn/Checkbox';
import { cx } from '../../utils/cx';

export function Checkbox({ label, className, style, ...props }: CheckboxProps) {
  return (
    <label className={cx('motiv-comic-checkbox', className)} style={style}>
      <input
        {...props}
        type="checkbox"
        className="motiv-comic-checkbox__input motiv-visually-hidden"
      />
      <span className="motiv-comic-checkbox__box" aria-hidden="true">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="motiv-comic-checkbox__tick" pathLength={1} d="M5 12.5l4.5 4.5L19.5 6" />
          <path className="motiv-comic-checkbox__dash" pathLength={1} d="M6 12h12" />
        </svg>
      </span>
      <span className="motiv-comic-checkbox__label">{label}</span>
    </label>
  );
}
