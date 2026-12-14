import type { ComponentProps } from 'react';
import { cx } from '../../utils/cx';

export interface OrreryProps extends Omit<ComponentProps<'div'>, 'children'> {
  label?: string;
}

export function Orrery({ label = 'Loading', className, ...props }: OrreryProps) {
  return (
    <div {...props} role="status" className={cx('motiv-materia-orrery', className)}>
      <span className="motiv-materia-orrery__core" aria-hidden="true" />
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={`motiv-materia-orrery__orbit motiv-materia-orrery__orbit--${n}`}
          aria-hidden="true"
        >
          <span className="motiv-materia-orrery__sweep">
            <span className="motiv-materia-orrery__rise">
              <span className="motiv-materia-orrery__body" />
            </span>
          </span>
        </span>
      ))}
      <span className="motiv-visually-hidden">{label}</span>
    </div>
  );
}
