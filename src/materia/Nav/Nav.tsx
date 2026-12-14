import type { MouseEvent } from 'react';
import type { NavProps } from '../../components/GlideNav';
import { cx } from '../../utils/cx';

export function Nav({ items, value, onChange, label, className, ...props }: NavProps) {
  return (
    <nav {...props} aria-label={label} className={cx('motiv-materia-nav', className)}>
      <ul className="motiv-materia-nav__list">
        {items.map((item) => {
          const common = {
            ...item.attributes,
            className: 'motiv-materia-nav__item',
            'aria-current': item.id === value ? ('page' as const) : undefined,
            onClick: (event: MouseEvent<HTMLElement>) => onChange?.(item.id, event),
          };
          const content = (
            <>
              <span className="motiv-materia-nav__vein" aria-hidden="true" />
              {item.icon && (
                <span className="motiv-materia-nav__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className="motiv-materia-nav__label">{item.label}</span>
              {item.count != null && (
                <span className="motiv-materia-nav__count">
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
