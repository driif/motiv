import type { FilterChipsProps } from '../../components/FilterChips';
import { cx } from '../../utils/cx';
import { useChips } from '../../utils/useChips';

export function Chips({
  options,
  value,
  onChange,
  label,
  showSummary = true,
  summary,
  clearLabel = 'Clear',
  className,
  ...props
}: FilterChipsProps) {
  const { selected, count, toggle, clear, summarize } = useChips({
    options,
    value,
    onChange,
    summary,
  });

  return (
    <div {...props} className={cx('motiv-materia-chips', className)}>
      <div role="group" aria-label={label} className="motiv-materia-chips__list">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected.has(option.value)}
            className="motiv-materia-chips__chip"
            onClick={() => toggle(option.value)}
          >
            <span className="motiv-materia-chips__box">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 8.6l3 2.9 6-7" />
              </svg>
            </span>
            {option.label}
          </button>
        ))}
      </div>
      {showSummary && (
        <div className="motiv-materia-chips__summary">
          <span aria-live="polite">{summarize()}</span>
          <button
            type="button"
            className="motiv-materia-chips__clear"
            disabled={!count}
            onClick={clear}
          >
            {clearLabel}
          </button>
        </div>
      )}
    </div>
  );
}
