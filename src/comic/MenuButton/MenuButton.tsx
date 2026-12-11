import type { MenuButtonProps } from '../../components/MenuButton';
import { cx } from '../../utils/cx';

export function MenuButton({
  open,
  onToggle,
  label = 'Menu',
  className,
  ...props
}: MenuButtonProps) {
  return (
    <button
      type="button"
      {...props}
      aria-label={label}
      aria-expanded={open}
      className={cx('motiv-comic-menu-button', className)}
      onClick={onToggle}
    >
      <span className="motiv-comic-menu-button__bar" />
      <span className="motiv-comic-menu-button__bar" />
      <span className="motiv-comic-menu-button__bar" />
    </button>
  );
}
