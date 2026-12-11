import type {
  ButtonProps as BaseButtonProps,
  ButtonClassNameOptions,
} from '../../components/Button';
import { cx } from '../../utils/cx';
import { POW_WORDS, usePow } from '../Burst/usePow';

export interface ButtonProps extends BaseButtonProps {
  /** Words that pop at the pointer on click, one after another; `[]` turns the burst off. */
  bursts?: readonly string[];
}

export function buttonClassName({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonClassNameOptions = {}): string {
  return cx(
    'motiv-comic-btn',
    `motiv-comic-btn--${variant}`,
    `motiv-comic-btn--${size}`,
    className,
  );
}

export function Button({
  variant,
  size,
  iconLeft,
  iconRight,
  loading = false,
  disabled,
  bursts = POW_WORDS,
  className,
  children,
  type = 'button',
  onClick,
  ...props
}: ButtonProps) {
  const pow = usePow(bursts);
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props['aria-busy'] || undefined}
      className={buttonClassName({ variant, size, className })}
      onClick={(event) => {
        onClick?.(event);
        pow.trigger(event);
      }}
    >
      {loading ? (
        <span
          className={cx(
            'motiv-comic-btn__spinner',
            !iconLeft && 'motiv-comic-btn__spinner--overlay',
          )}
          aria-hidden="true"
        />
      ) : (
        iconLeft && (
          <span className="motiv-comic-btn__icon" aria-hidden="true">
            {iconLeft}
          </span>
        )
      )}
      <span className="motiv-comic-btn__label">{children}</span>
      {iconRight && (
        <span className="motiv-comic-btn__icon" aria-hidden="true">
          {iconRight}
        </span>
      )}
      {pow.node}
    </button>
  );
}

// Internal: a Button without bursts, for the controls other components build in (menu toggles).
export function QuietButton(props: BaseButtonProps) {
  return <Button {...props} bursts={[]} />;
}
