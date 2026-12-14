import type { ElementType, HTMLAttributes, ReactNode, RefAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface RelicCardProps extends HTMLAttributes<HTMLElement>, RefAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'li';
  /** What the surface breaks away to reveal; it stays in the accessibility tree. */
  beneath: ReactNode;
}

export function RelicCard({ as = 'div', beneath, className, children, ...props }: RelicCardProps) {
  // A union of intrinsic tags makes TS intersect their ref types; every option is an HTMLElement.
  const Tag = as as ElementType;
  return (
    // Focusable by default so a keyboard user can reveal what lies beneath, as hover does.
    <Tag tabIndex={0} {...props} className={cx('motiv-materia-relic-card', className)}>
      <div className="motiv-materia-relic-card__surface">{children}</div>
      <div className="motiv-materia-relic-card__beneath">{beneath}</div>
    </Tag>
  );
}
