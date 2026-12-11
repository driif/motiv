import { type KeyboardEvent, useId } from 'react';
import type { TabsProps } from '../../drawn/Tabs';
import { cx } from '../../utils/cx';

export function Tabs({
  items,
  value,
  onChange,
  label,
  fill = false,
  className,
  ...props
}: TabsProps) {
  const id = useId();
  const index = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = items.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowLeft':
        next = index <= 0 ? last : index - 1;
        break;
      case 'ArrowRight':
        next = index >= last ? 0 : index + 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    onChange(items[next].value);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next].focus();
  }

  return (
    <div {...props} className={cx('motiv-comic-tabs', fill && 'motiv-comic-tabs--fill', className)}>
      <div
        role="tablist"
        aria-label={label}
        className="motiv-comic-tabs__list"
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === index}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === index ? 0 : -1}
            className="motiv-comic-tabs__tab"
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.value}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          tabIndex={0}
          hidden={i !== index}
          className="motiv-comic-tabs__panel"
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
