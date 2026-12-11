import type { ConfirmProps } from '../../components/Confirm';
import { cx } from '../../utils/cx';
import { useConfirm } from '../../utils/useConfirm';
import { Button } from '../Button';
import { TextField } from '../TextField';

export function Confirm({
  open,
  title,
  onConfirm,
  onCancel,
  slug,
  pending = false,
  confirmLabel = 'Delete',
  confirmVariant = 'danger',
  cancelLabel = 'Cancel',
  slugLabel = 'Type the slug to confirm',
  children,
  className,
  ref,
  onClose,
  'aria-labelledby': labelledBy,
  ...props
}: ConfirmProps) {
  const { titleId, cancelRef, blocked, slugProps, dialogProps } = useConfirm({
    open,
    slug,
    pending,
    onCancel,
    onClose,
    ref,
    'aria-labelledby': labelledBy,
  });

  return (
    <dialog {...props} {...dialogProps} className={cx('motiv-comic-confirm', className)}>
      <div className="motiv-comic-confirm__content">
        <h2 id={titleId} className="motiv-comic-confirm__title">
          {title}
        </h2>
        {children}
        {slug !== undefined && (
          <TextField
            {...slugProps}
            label={slugLabel}
            hint={slug}
            disabled={pending}
            autoComplete="off"
            spellCheck={false}
          />
        )}
        <div className="motiv-comic-confirm__actions">
          <Button
            ref={cancelRef}
            variant="outline"
            disabled={pending}
            bursts={[]}
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={confirmVariant}
            loading={pending}
            disabled={blocked}
            bursts={['BAM!']}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
