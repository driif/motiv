import type { DialogProps } from '../../components/Dialog';
import { cx } from '../../utils/cx';
import { Icon } from '../../utils/Icon';
import { useDialog } from '../../utils/useDialog';
import { IconButton } from '../IconButton';

export function Dialog({
  open,
  title,
  onClose,
  closeLabel = 'Close',
  size = 'md',
  children,
  className,
  ref,
  onClick,
  onPointerDown,
  ...props
}: DialogProps) {
  const { titleId, dialogProps } = useDialog({ open, onClose, ref, onClick, onPointerDown });

  return (
    <dialog
      aria-labelledby={titleId}
      {...props}
      {...dialogProps}
      className={cx(
        'motiv-materia-dialog',
        size === 'wide' && 'motiv-materia-dialog--wide',
        className,
      )}
    >
      <div className="motiv-materia-dialog__header">
        <h2 id={titleId} className="motiv-materia-dialog__title">
          {title}
        </h2>
        <IconButton
          className="motiv-materia-dialog__close"
          label={closeLabel}
          icon={
            <Icon>
              <path d="M6 6l12 12M18 6 6 18" />
            </Icon>
          }
          size="sm"
          onClick={onClose}
        />
      </div>
      <div className="motiv-materia-dialog__body">{children}</div>
    </dialog>
  );
}
