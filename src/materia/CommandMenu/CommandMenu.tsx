import type { CommandMenuProps } from '../../components/CommandMenu';
import { cx } from '../../utils/cx';
import { useCommandMenu } from '../../utils/useCommandMenu';

export function CommandMenu({
  commands,
  placeholder = 'Search or jump to…',
  hotkey = false,
  menuLabel = 'Commands',
  open: openProp,
  onOpenChange,
  size = 'md',
  className,
  onKeyDown: onKeyDownProp,
  onBlur: onBlurProp,
  ...props
}: CommandMenuProps) {
  const {
    open,
    hotkeyHint,
    launcherRef,
    menuRef,
    menuId,
    select,
    onKeyDown,
    onBlur,
    onLauncherClick,
  } = useCommandMenu({
    hotkey,
    open: openProp,
    onOpenChange,
    onKeyDown: onKeyDownProp,
    onBlur: onBlurProp,
  });

  return (
    <div
      {...props}
      className={cx(
        'motiv-materia-command-menu',
        size === 'sm' && 'motiv-materia-command-menu--sm',
        className,
      )}
      data-open={open}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={launcherRef}
        type="button"
        className="motiv-materia-command-menu__launcher"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={onLauncherClick}
      >
        <svg className="motiv-materia-command-menu__search" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="m15 15 5 5" />
        </svg>
        <span className="motiv-materia-command-menu__placeholder">{placeholder}</span>
        {hotkey && <kbd className="motiv-materia-command-menu__kbd">{hotkeyHint}</kbd>}
      </button>
      <div
        ref={menuRef}
        id={menuId}
        role="menu"
        aria-label={menuLabel}
        className="motiv-materia-command-menu__menu"
      >
        {commands.map((command, i) => (
          <button
            key={command.id}
            type="button"
            role="menuitem"
            tabIndex={-1}
            className="motiv-materia-command-menu__item"
            aria-disabled={command.disabled || undefined}
            aria-describedby={
              command.disabled && command.disabledReason ? `${menuId}-${i}` : undefined
            }
            onClick={() => select(command)}
          >
            <span className="motiv-materia-command-menu__label">{command.label}</span>
            {command.disabled && command.disabledReason && (
              <span id={`${menuId}-${i}`} className="motiv-materia-command-menu__reason">
                {command.disabledReason}
              </span>
            )}
            {command.shortcut && (
              <kbd className="motiv-materia-command-menu__kbd">{command.shortcut}</kbd>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
