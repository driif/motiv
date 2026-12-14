import type { BadgeProps } from '../../components/Badge';
import { cx } from '../../utils/cx';

export function Badge({ tone = 'neutral', size = 'sm', className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cx(
        'motiv-materia-badge',
        `motiv-materia-badge--${tone}`,
        size === 'md' && 'motiv-materia-badge--md',
        className,
      )}
    />
  );
}
