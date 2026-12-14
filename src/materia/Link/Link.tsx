import type { LinkProps } from '../../drawn/Link';
import { cx } from '../../utils/cx';

export function Link({
  arrow = true,
  external = false,
  externalLabel = '(opens in a new tab)',
  className,
  rel,
  children,
  ...props
}: LinkProps) {
  return (
    <a
      className={cx('motiv-materia-link', className)}
      rel={external ? cx(rel, 'noopener noreferrer') : rel}
      {...props}
      {...(external && { target: '_blank' })}
    >
      <span className="motiv-materia-link__label">{children}</span>
      {arrow && (
        <svg className="motiv-materia-link__arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12.4c5-.6 9.5.3 15-.4M13.5 6.5l5.5 5.5-5.5 5.5" />
        </svg>
      )}
      {external && (
        <>
          {' '}
          <span className="motiv-visually-hidden">{externalLabel}</span>
        </>
      )}
    </a>
  );
}
