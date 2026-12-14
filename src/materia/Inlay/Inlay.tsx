import { type ComponentProps, useId } from 'react';
import { cx } from '../../utils/cx';
import { type DragAnnouncement, useDragList } from '../dnd/useDragList';

export type InlayGem = { id: string; label: string };
export type InlaySocket = { id: string; label: string };

export type InlayAnnouncement = {
  phase: DragAnnouncement['phase'];
  gem: string;
  /** The socket's label, or `trayLabel`. */
  target: string;
};

export type InlayProps = Omit<ComponentProps<'div'>, 'children' | 'onChange'> & {
  gems: InlayGem[];
  sockets: InlaySocket[];
  /** The gem set in each socket; gems in no socket wait in the tray. */
  value: Record<string, string | null>;
  onChange: (value: Record<string, string | null>) => void;
  trayLabel?: string;
  /** Read after a gem's label: how to set it with the keyboard. */
  instructions?: string;
  /** The polite live-region text for each step of a move. */
  announce?: (announcement: InlayAnnouncement) => string;
};

function announceMove({ phase, gem, target }: InlayAnnouncement) {
  if (phase === 'lift') return `Picked up ${gem} from ${target}.`;
  if (phase === 'move') return `${gem} over ${target}.`;
  if (phase === 'drop') return `${gem} placed in ${target}.`;
  return `Cancelled. ${gem} returned to ${target}.`;
}

export function Inlay({
  gems,
  sockets,
  value,
  onChange,
  trayLabel = 'Tray',
  instructions = 'Press Space or Enter to pick up a gem. Use the arrow keys to choose a socket or the tray, Space or Enter to place it, Escape to cancel.',
  announce = announceMove,
  className,
  ...props
}: InlayProps) {
  const tray = useId();
  const set = new Set(sockets.map((socket) => value[socket.id]));
  const loose = gems.filter((gem) => !set.has(gem.id));
  const dnd = useDragList({
    slots: true,
    containers: [
      { id: tray, items: loose.map((gem) => gem.id) },
      ...sockets.map((socket) => {
        const placed = value[socket.id];
        return { id: socket.id, items: placed ? [placed] : [] };
      }),
    ],
    onDrop: (gem, from, to) => {
      const next = { ...value };
      if (from.container !== tray) next[from.container] = null;
      if (to.container !== tray) {
        if (from.container !== tray) next[from.container] = value[to.container] ?? null;
        next[to.container] = gem;
      }
      onChange(next);
    },
    announce: ({ phase, item, container }) =>
      announce({
        phase,
        gem: gems.find((gem) => gem.id === item)?.label ?? item,
        target: sockets.find((socket) => socket.id === container)?.label ?? trayLabel,
      }),
  });

  const piece = (gem: InlayGem, inSocket: boolean) => (
    <span {...dnd.itemProps(gem.id)} className="motiv-materia-inlay__piece">
      <button type="button" {...dnd.handleProps(gem.id)} className="motiv-materia-inlay__gem">
        <span
          className={`motiv-materia-inlay__crystal motiv-materia-inlay__crystal--${gems.indexOf(gem) % 4}`}
          aria-hidden="true"
        />
        <span className={inSocket ? 'motiv-visually-hidden' : 'motiv-materia-inlay__name'}>
          {gem.label}
        </span>
      </button>
    </span>
  );

  return (
    <div
      {...props}
      data-dragging={dnd.drag ? '' : undefined}
      className={cx('motiv-materia-inlay', className)}
    >
      <ul
        aria-label={trayLabel}
        {...dnd.containerProps(tray)}
        className="motiv-materia-inlay__tray"
      >
        {loose.map((gem) => (
          <li key={gem.id}>{piece(gem, false)}</li>
        ))}
      </ul>
      <ul className="motiv-materia-inlay__sockets">
        {sockets.map((socket) => {
          const gem = gems.find((g) => g.id === value[socket.id]);
          return (
            <li
              key={socket.id}
              data-set={gem ? '' : undefined}
              className="motiv-materia-inlay__socket"
            >
              <span {...dnd.containerProps(socket.id)} className="motiv-materia-inlay__well">
                {gem && piece(gem, true)}
              </span>
              <span className="motiv-materia-inlay__label">{socket.label}</span>
              {gem && (
                <span className="motiv-materia-inlay__set" aria-hidden="true">
                  {gem.label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <span id={dnd.instructionsId} hidden>
        {instructions}
      </span>
      <div role="status" className="motiv-visually-hidden">
        {dnd.message}
      </div>
    </div>
  );
}
