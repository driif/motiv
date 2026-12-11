import type { ComponentProps } from 'react';
import { cx } from '../../utils/cx';

export interface BurstProps extends ComponentProps<'span'> {
  tone?: 'gold' | 'orange' | 'green';
}

export function Burst({ tone = 'gold', className, children, ...props }: BurstProps) {
  const named = Boolean(props['aria-label'] || props['aria-labelledby']);
  return (
    <span
      role={named ? 'img' : undefined}
      aria-hidden={named ? undefined : true}
      {...props}
      className={cx('motiv-comic-burst', `motiv-comic-burst--${tone}`, className)}
    >
      <span className="motiv-comic-burst__shape">{children}</span>
    </span>
  );
}
