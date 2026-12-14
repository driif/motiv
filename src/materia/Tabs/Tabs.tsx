import { type KeyboardEvent, useId, useLayoutEffect, useRef } from 'react';
import type { TabsProps } from '../../drawn/Tabs';
import { cx } from '../../utils/cx';
import { EASE_OUT, playOnce } from '../../utils/motion';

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
  const listRef = useRef<HTMLDivElement>(null);
  const shown = useRef(-1);
  const index = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  // The lit vein travels: the new tab's vein starts where the previous one was and slides over.
  useLayoutEffect(() => {
    const tabs = listRef.current?.children;
    const from = tabs?.[shown.current];
    const to = tabs?.[index];
    shown.current = index;
    if (!from || !to || from === to) return;
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    playOnce(
      to,
      [
        {
          transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scaleX(${a.width / b.width})`,
        },
        { transform: 'none' },
      ],
      { duration: 480, easing: EASE_OUT, pseudoElement: '::after' },
    );
  }, [index]);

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
    <div
      {...props}
      className={cx('motiv-materia-tabs', fill && 'motiv-materia-tabs--fill', className)}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className="motiv-materia-tabs__list"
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
            className="motiv-materia-tabs__tab"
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
          className="motiv-materia-tabs__panel"
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
