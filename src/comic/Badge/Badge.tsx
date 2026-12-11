import type { BadgeProps } from '../../components/Badge';
import { cx } from '../../utils/cx';

export function Badge({ tone = 'neutral', size = 'sm', className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cx(
        'motiv-comic-badge',
        `motiv-comic-badge--${tone}`,
        size === 'md' && 'motiv-comic-badge--md',
        className,
      )}
    />
  );
}
