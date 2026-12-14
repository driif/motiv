import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import { type DragAnnouncement, useDragList } from '../dnd/useDragList';

export type SortableListItem = {
  id: string;
  /** Text of the tablet, also used in the handle label and announcements. */
  label: string;
  /** Secondary content under the label; keep it free of interactive elements. */
  content?: ReactNode;
};

export type SortableListAnnouncement = Omit<DragAnnouncement, 'container'>;

export type SortableListProps<T extends SortableListItem> = Omit<
  ComponentProps<'ul'>,
  'children'
> & {
  items: T[];
  onReorder: (items: T[]) => void;
  handleLabel?: (label: string) => string;
  /** Read after a handle's label: how to move it with the keyboard. */
  instructions?: string;
  /** The polite live-region text for each step of a move. */
  announce?: (announcement: SortableListAnnouncement) => string;
};

function announceMove({ phase, item, position, count }: SortableListAnnouncement) {
  const at = `position ${position} of ${count}`;
  if (phase === 'lift') return `Picked up ${item}. Position ${position} of ${count}.`;
  if (phase === 'move') return `${item} moved to ${at}.`;
  if (phase === 'drop') return `${item} dropped at ${at}.`;
  return `Reorder cancelled. ${item} returned to ${at}.`;
}

const LIST = 'list';

export function SortableList<T extends SortableListItem>({
  items,
  onReorder,
  handleLabel = (label) => `Move ${label}`,
  instructions = 'Press Space or Enter to pick up. Use the up and down arrow keys to move, Space or Enter to drop, Escape to cancel.',
  announce = announceMove,
  className,
  style,
  ref,
  ...props
}: SortableListProps<T>) {
  const dnd = useDragList({
    containers: [{ id: LIST, items: items.map((item) => item.id) }],
    onDrop: (id, _from, to) => {
      const next = items.filter((item) => item.id !== id);
      next.splice(to.index, 0, ...items.filter((item) => item.id === id));
      onReorder(next);
    },
    announce: ({ phase, item, position, count }) =>
      announce({ phase, item: items.find((i) => i.id === item)?.label ?? item, position, count }),
  });
  const list = dnd.containerProps(LIST);

  return (
    <>
      <ul
        {...props}
        {...list}
        ref={mergeRefs(ref, list.ref)}
        style={{ ...style, ...list.style }}
        data-dragging={dnd.drag ? '' : undefined}
        className={cx('motiv-materia-sortable', className)}
      >
        {items.map((item) => (
          <li key={item.id} {...dnd.itemProps(item.id)} className="motiv-materia-sortable__item">
            <button
              type="button"
              {...dnd.handleProps(item.id)}
              aria-label={handleLabel(item.label)}
              className="motiv-materia-sortable__handle"
            >
              <span className="motiv-materia-sortable__grip" aria-hidden="true" />
            </button>
            <div className="motiv-materia-sortable__body">
              <span className="motiv-materia-sortable__label">{item.label}</span>
              {item.content && (
                <div className="motiv-materia-sortable__content">{item.content}</div>
              )}
            </div>
          </li>
        ))}
      </ul>
      <span id={dnd.instructionsId} hidden>
        {instructions}
      </span>
      <div role="status" className="motiv-visually-hidden">
        {dnd.message}
      </div>
    </>
  );
}
