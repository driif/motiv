import { flushSync } from 'react-dom';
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
        'motiv-materia-theme-toggle',
        resolved && 'motiv-materia-theme-toggle--dark',
        className,
      )}
      onClick={() => {
        // flushSync commits the new theme inside the view transition; materia.css reveals it
        // through a fracture.
        if (
          !('startViewTransition' in document) ||
          matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          return onToggle();
        // The attribute scopes the fracture to this transition, not the app's own ones.
        const root = document.documentElement;
        root.setAttribute('data-motiv-materia-fracture', '');
        document
          .startViewTransition(() => flushSync(onToggle))
          .finished.finally(() => root.removeAttribute('data-motiv-materia-fracture'));
      }}
    >
      <span className="motiv-materia-theme-toggle__dial">
        <svg className="motiv-materia-theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
          <path
            className="motiv-materia-theme-toggle__body"
            d="M12 7.2l3.6 1.6 1.2 3.4-1.4 3.5-3.4 1.3-3.5-1.4-1.3-3.6 1.5-3.3z"
          />
        </svg>
        <svg className="motiv-materia-theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="motiv-materia-theme-toggle__body"
            d="M19.5 14.6A8 8 0 1 1 9.6 4.3a6.6 6.6 0 0 0 9.9 10.3z"
          />
          <path d="M17.6 4.2l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" />
        </svg>
      </span>
    </button>
  );
}
