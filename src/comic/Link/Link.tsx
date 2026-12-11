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
      className={cx('motiv-comic-link', className)}
      rel={external ? cx(rel, 'noopener noreferrer') : rel}
      {...props}
      {...(external && { target: '_blank' })}
    >
      <span className="motiv-comic-link__label">{children}</span>
      {arrow && (
        <svg className="motiv-comic-link__arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12.5c5-.5 9-.5 15-.5M13 6l6 6-6 6" />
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
