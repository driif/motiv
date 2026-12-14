import { useId } from 'react';
import type { SelectProps } from '../../drawn/Select';
import { cx } from '../../utils/cx';
import { useAnchoredPopover } from '../../utils/useAnchoredPopover';
import { useListbox } from '../../utils/useListbox';
import { useSelectOptions } from '../../utils/useSelectOptions';

export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select…',
  clearable,
  clearLabel = 'Clear selection',
  disabled,
  name,
  className,
  ...props
}: SelectProps) {
  const id = useId();
  const items = useSelectOptions(options, clearable, clearLabel);
  const { anchorRef, listRef, isOpen, current, selectedIndex, setActive, commit, trigger } =
    useListbox(items, value, onChange, disabled);
  const selected = items !== options && value === '' ? undefined : items[selectedIndex];
  useAnchoredPopover(anchorRef, listRef, isOpen, 10, items);

  return (
    <div
      {...props}
      className={cx('motiv-materia-select', isOpen && 'motiv-materia-select--open', className)}
    >
      <span id={`${id}-label`} className="motiv-materia-select__label">
        {label}
      </span>
      <div ref={anchorRef} className="motiv-materia-select__anchor">
        <button
          type="button"
          role="combobox"
          aria-labelledby={`${id}-label`}
          aria-describedby={selected?.hint ? `${id}-hint` : undefined}
          aria-controls={`${id}-list`}
          aria-expanded={isOpen}
          aria-activedescendant={isOpen ? `${id}-option-${current}` : undefined}
          disabled={disabled}
          className="motiv-materia-select__trigger"
          {...trigger}
        >
          {selected?.code && <span className="motiv-materia-select__code">{selected.code}</span>}
          <span
            className={cx(
              'motiv-materia-select__value',
              !selected && 'motiv-materia-select__value--empty',
            )}
          >
            {selected ? selected.label : placeholder}
          </span>
          <span className="motiv-materia-select__cap" aria-hidden="true">
            <svg className="motiv-materia-select__arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </button>
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          popover="manual"
          hidden={!isOpen}
          aria-labelledby={`${id}-label`}
          inert={!isOpen}
          className="motiv-materia-select__list"
          // Keeps focus on the combobox when an option is clicked.
          onMouseDown={(event) => event.preventDefault()}
        >
          {items.map((option, i) => (
            <li
              key={option.value}
              id={`${id}-option-${i}`}
              role="option"
              aria-selected={i === selectedIndex}
              className={cx(
                'motiv-materia-select__option',
                isOpen && i === current && 'motiv-materia-select__option--active',
              )}
              onPointerMove={() => i !== current && setActive(i)}
              onClick={() => commit(i)}
            >
              {option.code && <span className="motiv-materia-select__code">{option.code}</span>}
              <span className="motiv-materia-select__option-label" data-listbox-label>
                {option.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {selected?.hint && (
        <p id={`${id}-hint`} className="motiv-materia-select__hint">
          {selected.hint}
        </p>
      )}
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
    </div>
  );
}
