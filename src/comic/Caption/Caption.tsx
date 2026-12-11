import type { ComponentProps } from 'react';
import { cx } from '../../utils/cx';

export interface CaptionProps extends ComponentProps<'p'> {
  tone?: 'gold' | 'orange' | 'green';
}

export function Caption({ tone = 'gold', className, ...props }: CaptionProps) {
  return (
    <p
      {...props}
      className={cx('motiv-comic-caption', `motiv-comic-caption--${tone}`, className)}
    />
  );
}
