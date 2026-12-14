import type { SplitterProps } from '../../components/Splitter';
import { cx } from '../../utils/cx';
import { useSplitter } from '../../utils/useSplitter';

export function Splitter({ orientation = 'vertical', className, ...props }: SplitterProps) {
  return (
    <div
      {...useSplitter({ ...props, orientation })}
      className={cx('motiv-materia-splitter', `motiv-materia-splitter--${orientation}`, className)}
    />
  );
}
