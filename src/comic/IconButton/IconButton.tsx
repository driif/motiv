import type {
  IconButtonProps as BaseIconButtonProps,
  IconButtonGroupProps,
} from '../../components/IconButton';
import { cx } from '../../utils/cx';
import { POW_WORDS, usePow } from '../Burst/usePow';

export interface IconButtonProps extends BaseIconButtonProps {
  /** Words that pop at the pointer on click, one after another; `[]` turns the burst off. */
  bursts?: readonly string[];
}

export function IconButton({
  icon,
  label,
  size = 'md',
  shape = 'square',
  bursts = POW_WORDS,
  className,
  onClick,
  ...props
}: IconButtonProps) {
  const pow = usePow(bursts);
  return (
    <button
      type="button"
      {...props}
      aria-label={label}
      title={label}
      data-pow={pow.node ? '' : undefined}
      className={cx(
        'motiv-comic-icon-button',
        size !== 'md' && `motiv-comic-icon-button--${size}`,
        shape === 'round' && 'motiv-comic-icon-button--round',
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        pow.trigger(event);
      }}
    >
      <span className="motiv-comic-icon-button__icon" aria-hidden="true">
        {icon}
      </span>
      {pow.node}
    </button>
  );
}

export function IconButtonGroup({ label, size = 'md', className, ...props }: IconButtonGroupProps) {
  return (
    <div
      {...props}
      role="group"
      aria-label={label}
      className={cx(
        'motiv-comic-icon-button-group',
        size === 'sm' && 'motiv-comic-icon-button-group--sm',
        className,
      )}
    />
  );
}
