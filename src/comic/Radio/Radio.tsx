import type { RadioGroupProps, RadioProps } from '../../drawn/Radio';
import { cx } from '../../utils/cx';

export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className={cx('motiv-comic-radio', className)}>
      <input {...props} type="radio" className="motiv-comic-radio__input motiv-visually-hidden" />
      <span className="motiv-comic-radio__dot" aria-hidden="true" />
      <span className="motiv-comic-radio__label">{label}</span>
    </label>
  );
}

export function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  className,
  ...props
}: RadioGroupProps) {
  return (
    <fieldset className={cx('motiv-comic-radio-group', className)} {...props}>
      <legend className="motiv-comic-radio-group__legend">{legend}</legend>
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
          label={option.label}
        />
      ))}
    </fieldset>
  );
}
