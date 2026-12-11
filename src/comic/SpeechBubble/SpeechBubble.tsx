import type { ComponentProps } from 'react';
import { cx } from '../../utils/cx';

export interface SpeechBubbleProps extends ComponentProps<'div'> {
  /** Where the tail leaves the bottom edge: towards a speaker below-left, below-right or straight below. */
  tail?: 'left' | 'right' | 'bottom';
  variant?: 'speech' | 'thought';
}

export function SpeechBubble({
  tail = 'left',
  variant = 'speech',
  className,
  ...props
}: SpeechBubbleProps) {
  return (
    <div
      {...props}
      className={cx(
        'motiv-comic-bubble',
        `motiv-comic-bubble--${variant}`,
        `motiv-comic-bubble--tail-${tail}`,
        className,
      )}
    />
  );
}
