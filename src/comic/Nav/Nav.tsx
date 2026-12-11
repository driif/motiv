import type { MouseEvent } from 'react';
import type { NavProps } from '../../components/GlideNav';
import { cx } from '../../utils/cx';

export function Nav({ items, value, onChange, label, className, ...props }: NavProps) {
  return (
    <nav {...props} aria-label={label} className={cx('motiv-comic-nav', className)}>
      <ul className="motiv-comic-nav__list">
        {items.map((item) => {
          const common = {
            ...item.attributes,
            className: 'motiv-comic-nav__item',
            'aria-current': item.id === value ? ('page' as const) : undefined,
            onClick: (event: MouseEvent<HTMLElement>) => onChange?.(item.id, event),
          };
          const content = (
            <>
              {item.icon && (
                <span className="motiv-comic-nav__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className="motiv-comic-nav__label">{item.label}</span>
              {item.count != null && (
                <span className="motiv-comic-nav__count">
                  <span className="motiv-visually-hidden">, </span>
                  {item.count}
                </span>
              )}
            </>
          );
          return (
            <li key={item.id}>
              {item.href !== undefined ? (
                <a href={item.href} {...common}>
                  {content}
                </a>
              ) : (
                <button type="button" {...common}>
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
