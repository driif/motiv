import { useId } from 'react';
import type { MultiSelectProps } from '../../components/MultiSelect';
import { cx } from '../../utils/cx';
import { useMultiSelect } from '../../utils/useMultiSelect';

export function MultiSelect({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select…',
  disabled,
  name,
  searchLabel = 'Search',
  emptyText = 'No matches',
  removeLabel = (label) => `Remove ${label}`,
  moreLabel = (count) => `+${count} more`,
  selectedLabel = (count) => `${count} selected`,
  resultsLabel = (count) => `${count} results`,
  className,
  ...props
}: MultiSelectProps) {
  const id = useId();
  const {
    listRef,
    isOpen,
    filtered,
    current,
    chips,
    select,
    remove,
    field,
    trigger,
    panel,
    search,
  } = useMultiSelect({ options, value, onChange, disabled });

  return (
    <div
      {...props}
      className={cx(
        'motiv-materia-multi-select',
        isOpen && 'motiv-materia-multi-select--open',
        disabled && 'motiv-materia-multi-select--disabled',
        className,
      )}
    >
      <span id={`${id}-label`} className="motiv-materia-multi-select__label">
        {label}
      </span>
      <div {...field} className="motiv-materia-multi-select__field">
        {chips.map((chip) => (
          <span key={chip.value} className="motiv-materia-multi-select__chip">
            <span className="motiv-materia-multi-select__summary">{chip.label}</span>
            <button
              type="button"
              disabled={disabled}
              className="motiv-materia-multi-select__remove"
              aria-label={removeLabel(chip.label)}
              onClick={() => remove(chip.value)}
            >
              <svg
                className="motiv-materia-multi-select__cross"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </span>
        ))}
        {value.length > 3 && (
          <span className="motiv-materia-multi-select__more">{moreLabel(value.length - 3)}</span>
        )}
        <button
          {...trigger}
          type="button"
          aria-labelledby={`${id}-label ${id}-summary`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={`${id}-list`}
          disabled={disabled}
          className="motiv-materia-multi-select__trigger"
        >
          <span
            id={`${id}-summary`}
            className={
              value.length
                ? 'motiv-visually-hidden'
                : 'motiv-materia-multi-select__summary motiv-materia-multi-select__summary--empty'
            }
          >
            {value.length ? selectedLabel(value.length) : placeholder}
          </span>
          <span className="motiv-materia-multi-select__cap" aria-hidden="true">
            <svg
              className="motiv-materia-multi-select__arrow"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </button>
      </div>
      <div
        {...panel}
        popover="manual"
        hidden={!isOpen}
        className="motiv-materia-multi-select__panel"
      >
        <input
          {...search}
          type="text"
          role="combobox"
          aria-label={searchLabel}
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={`${id}-list`}
          aria-activedescendant={isOpen && current >= 0 ? `${id}-option-${current}` : undefined}
          className="motiv-materia-multi-select__search"
        />
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-multiselectable="true"
          className="motiv-materia-multi-select__list"
        >
          {filtered.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={value.includes(option.value)}
              className={cx(
                'motiv-materia-multi-select__option',
                index === current && 'motiv-materia-multi-select__option--active',
              )}
              onClick={() => select(index)}
            >
              <span className="motiv-materia-multi-select__box" aria-hidden="true">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19.5 6" />
                </svg>
              </span>
              <span>
                {option.label}{' '}
                {option.hint && (
                  <span className="motiv-materia-multi-select__hint">{option.hint}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        {!filtered.length && <p className="motiv-materia-multi-select__empty">{emptyText}</p>}
      </div>
      <span className="motiv-visually-hidden" aria-live="polite" aria-atomic="true">
        {isOpen ? (filtered.length ? resultsLabel(filtered.length) : emptyText) : ''}
      </span>
      {name &&
        value.map((item) => (
          <input key={item} type="hidden" name={name} value={item} disabled={disabled} />
        ))}
    </div>
  );
}
