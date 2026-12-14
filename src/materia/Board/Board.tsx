import { type ComponentProps, type ReactNode, useId } from 'react';
import { cx } from '../../utils/cx';
import { type DragAnnouncement, useDragList } from '../dnd/useDragList';

export type BoardCard = {
  id: string;
  /** Text of the card, also used in the handle label and announcements. */
  label: string;
  /** Secondary content under the label; keep it free of interactive elements. */
  content?: ReactNode;
};

export type BoardColumn<T extends BoardCard = BoardCard> = {
  id: string;
  title: string;
  items: T[];
};

export type BoardAnnouncement = Omit<DragAnnouncement, 'container'> & { column: string };

export type BoardProps<T extends BoardCard> = Omit<
  ComponentProps<'div'>,
  'children' | 'onChange'
> & {
  columns: BoardColumn<T>[];
  onChange: (columns: BoardColumn<T>[]) => void;
  handleLabel?: (label: string) => string;
  /** Engraved in a column without cards. */
  emptyLabel?: string;
  /** Read after a handle's label: how to move it with the keyboard. */
  instructions?: string;
  /** The polite live-region text for each step of a move. */
  announce?: (announcement: BoardAnnouncement) => string;
};

function announceMove({ phase, item, column, position, count }: BoardAnnouncement) {
  const at = `${column}, position ${position} of ${count}`;
  if (phase === 'lift') return `Picked up ${item}. ${at}.`;
  if (phase === 'move') return `${item} moved to ${at}.`;
  if (phase === 'drop') return `${item} dropped in ${at}.`;
  return `Move cancelled. ${item} returned to ${at}.`;
}

export function Board<T extends BoardCard>({
  columns,
  onChange,
  handleLabel = (label) => `Move ${label}`,
  emptyLabel = 'Nothing here yet',
  instructions = 'Press Space or Enter to pick up. Use the up and down arrow keys to move within a column, left and right to change column, Space or Enter to drop, Escape to cancel.',
  announce = announceMove,
  className,
  ...props
}: BoardProps<T>) {
  const id = useId();
  const cards = columns.flatMap((column) => column.items);
  const dnd = useDragList({
    containers: columns.map((column) => ({
      id: column.id,
      items: column.items.map((card) => card.id),
    })),
    onDrop: (card, from, to) => {
      const moved = cards.filter((c) => c.id === card);
      onChange(
        columns.map((column) => {
          if (column.id !== from.container && column.id !== to.container) return column;
          const items = column.items.filter((c) => c.id !== card);
          if (column.id === to.container) items.splice(to.index, 0, ...moved);
          return { ...column, items };
        }),
      );
    },
    announce: ({ phase, item, container, position, count }) =>
      announce({
        phase,
        item: cards.find((c) => c.id === item)?.label ?? item,
        column: columns.find((c) => c.id === container)?.title ?? container,
        position,
        count,
      }),
  });

  return (
    <div
      {...props}
      data-dragging={dnd.drag ? '' : undefined}
      className={cx('motiv-materia-board', className)}
    >
      {columns.map((column, index) => (
        <div
          key={column.id}
          {...dnd.containerProps(column.id)}
          className="motiv-materia-board__column"
        >
          <span id={`${id}-${index}`} className="motiv-materia-board__title">
            {column.title}
          </span>
          <ul aria-labelledby={`${id}-${index}`} className="motiv-materia-board__list">
            {column.items.map((card) => (
              <li key={card.id} {...dnd.itemProps(card.id)} className="motiv-materia-board__card">
                <button
                  type="button"
                  {...dnd.handleProps(card.id)}
                  aria-label={handleLabel(card.label)}
                  className="motiv-materia-board__handle"
                >
                  <span className="motiv-materia-board__grip" aria-hidden="true" />
                </button>
                <div className="motiv-materia-board__body">
                  <span className="motiv-materia-board__label">{card.label}</span>
                  {card.content && (
                    <div className="motiv-materia-board__content">{card.content}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {column.items.length === 0 && <p className="motiv-materia-board__empty">{emptyLabel}</p>}
        </div>
      ))}
      <span id={dnd.instructionsId} hidden>
        {instructions}
      </span>
      <div role="status" className="motiv-visually-hidden">
        {dnd.message}
      </div>
    </div>
  );
}
