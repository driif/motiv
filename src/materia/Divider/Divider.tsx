import type { ComponentProps } from 'react';
import { cx } from '../../utils/cx';

export interface DividerProps extends ComponentProps<'hr'> {
  orientation?: 'horizontal' | 'vertical';
  /** The small inlaid crystal in the middle of the line. */
  ornament?: boolean;
}

export function Divider({
  orientation = 'horizontal',
  ornament = true,
  className,
  ...props
}: DividerProps) {
  return (
    <hr
      {...props}
      aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
      className={cx(
        'motiv-materia-divider',
        `motiv-materia-divider--${orientation}`,
        !ornament && 'motiv-materia-divider--plain',
        className,
      )}
    />
  );
}
