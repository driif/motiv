import type { ThemeToggleProps } from '../../components/ThemeToggle';
import { cx } from '../../utils/cx';
import { useRootDark } from '../../utils/useRootDark';

export function ThemeToggle({
  dark,
  onToggle,
  label = 'Dark mode',
  className,
  ...props
}: ThemeToggleProps) {
  const resolved = useRootDark(dark);
  return (
    <button
      type="button"
      {...props}
      aria-label={label}
      aria-pressed={resolved}
      className={cx(
        'motiv-comic-theme-toggle',
        resolved && 'motiv-comic-theme-toggle--dark',
        className,
      )}
      onClick={onToggle}
    >
      <svg className="motiv-comic-theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
        <circle cx="12" cy="12" r="4.5" />
      </svg>
      <svg className="motiv-comic-theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        <path
          className="motiv-comic-theme-toggle__star"
          d="M17.5 3.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z"
        />
      </svg>
    </button>
  );
}
