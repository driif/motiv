import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { SortableList, type SortableListItem } from './SortableList';

const initial: SortableListItem[] = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta', content: 'Second' },
  { id: 'c', label: 'Gamma' },
];

// Each tablet is 50px tall, stacked from the top of a 150px list; `scrolled` moves them all up.
let scrolled = 0;
beforeAll(() => {
  HTMLElement.prototype.setPointerCapture = vi.fn();
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    if (this.tagName === 'LI') {
      const index = [...(this.parentElement?.children ?? [])].indexOf(this);
      return new DOMRect(0, index * 50 - scrolled, 200, 50);
    }
    return new DOMRect(0, -scrolled, 200, 150);
  });
});

afterAll(() => {
  vi.restoreAllMocks();
  delete (HTMLElement.prototype as Partial<HTMLElement>).setPointerCapture;
});

function Controlled({ onReorder }: { onReorder?: (items: SortableListItem[]) => void }) {
  const [items, setItems] = useState(initial);
  return (
    <SortableList
      aria-label="Expedition stops"
      items={items}
      onReorder={(next) => {
        setItems(next);
        onReorder?.(next);
      }}
    />
  );
}

const labels = () => screen.getAllByRole('listitem').map((li) => li.textContent);
const status = () => screen.getByRole('status');

describe('materia SortableList', () => {
  it('renders tablets with labelled, described handles and passes native props through', () => {
    const ref = createRef<HTMLUListElement>();
    render(
      <SortableList
        ref={ref}
        aria-label="Stops"
        className="mine"
        items={initial}
        onReorder={vi.fn()}
      />,
    );
    const list = screen.getByRole('list', { name: 'Stops' });
    expect(list).toBe(ref.current);
    expect(list).toHaveClass('motiv-materia-sortable', 'mine');
    expect(labels()).toEqual(['Alpha', 'BetaSecond', 'Gamma']);
    const handle = screen.getByRole('button', { name: 'Move Beta' });
    expect(handle).toHaveAccessibleDescription(
      'Press Space or Enter to pick up. Use the up and down arrow keys to move, Space or Enter to drop, Escape to cancel.',
    );
  });

  it('lifts, moves and drops with the keyboard, announcing each step and keeping focus', () => {
    const onReorder = vi.fn();
    render(<Controlled onReorder={onReorder} />);
    const handle = screen.getByRole('button', { name: 'Move Beta' });
    handle.focus();

    fireEvent.keyDown(handle, { key: ' ' });
    expect(status()).toHaveTextContent('Picked up Beta. Position 2 of 3.');
    expect(handle.closest('li')).toHaveAttribute('data-lifted', 'keyboard');

    fireEvent.keyDown(handle, { key: 'ArrowDown' });
    expect(status()).toHaveTextContent('Beta moved to position 3 of 3.');
    expect(handle.closest('li')).toHaveStyle({ transform: 'translate(0px, 50px)' });
    expect(screen.getByRole('button', { name: 'Move Gamma' }).closest('li')).toHaveStyle({
      transform: 'translateY(-50px)',
    });

    fireEvent.keyDown(handle, { key: 'ArrowDown' });
    expect(status()).toHaveTextContent('Beta moved to position 3 of 3.');

    fireEvent.keyDown(handle, { key: 'Enter' });
    expect(onReorder).toHaveBeenCalledTimes(1);
    expect(onReorder.mock.calls[0][0].map((i: SortableListItem) => i.id)).toEqual(['a', 'c', 'b']);
    expect(labels()).toEqual(['Alpha', 'Gamma', 'BetaSecond']);
    expect(status()).toHaveTextContent('Beta dropped at position 3 of 3.');
    expect(screen.getByRole('button', { name: 'Move Beta' })).toHaveFocus();
    expect(handle.closest('li')).not.toHaveAttribute('data-lifted');
  });

  it('Escape cancels and restores the order', () => {
    const onReorder = vi.fn();
    render(<Controlled onReorder={onReorder} />);
    const handle = screen.getByRole('button', { name: 'Move Beta' });
    handle.focus();
    fireEvent.keyDown(handle, { key: 'Enter' });
    fireEvent.keyDown(handle, { key: 'ArrowUp' });
    expect(status()).toHaveTextContent('Beta moved to position 1 of 3.');
    fireEvent.keyDown(handle, { key: 'Escape' });
    expect(onReorder).not.toHaveBeenCalled();
    expect(labels()).toEqual(['Alpha', 'BetaSecond', 'Gamma']);
    expect(status()).toHaveTextContent('Reorder cancelled. Beta returned to position 2 of 3.');
    expect(handle.closest('li')?.style.transform).toBe('');
    expect(handle.closest('li')).toHaveAttribute('data-settling');
  });

  it('cancels a keyboard move when the handle loses focus', () => {
    const onReorder = vi.fn();
    render(<Controlled onReorder={onReorder} />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    handle.focus();
    fireEvent.keyDown(handle, { key: ' ' });
    fireEvent.keyDown(handle, { key: 'ArrowDown' });
    act(() => handle.blur());
    expect(onReorder).not.toHaveBeenCalled();
    expect(status()).toHaveTextContent('Reorder cancelled. Alpha returned to position 1 of 3.');
    expect(handle).not.toHaveFocus();
  });

  it('drags with a pointer past a 4px threshold and commits on release', () => {
    const onReorder = vi.fn();
    render(<Controlled onReorder={onReorder} />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    const pointer = { pointerId: 1, button: 0, clientX: 10 };

    fireEvent.pointerDown(handle, { ...pointer, clientY: 25 });
    expect(handle.setPointerCapture).toHaveBeenCalledWith(1);
    fireEvent.pointerMove(handle, { ...pointer, clientY: 27 });
    expect(handle.closest('li')).not.toHaveAttribute('data-lifted');

    fireEvent.pointerMove(handle, { ...pointer, clientY: 130 });
    expect(handle.closest('li')).toHaveAttribute('data-lifted', 'pointer');
    expect(handle.closest('li')).toHaveStyle({ transform: 'translate(0px, 105px)' });
    expect(status()).toHaveTextContent('Alpha moved to position 3 of 3.');

    fireEvent.pointerUp(handle, { ...pointer, clientY: 130 });
    expect(onReorder.mock.calls[0][0].map((i: SortableListItem) => i.id)).toEqual(['b', 'c', 'a']);
    expect(status()).toHaveTextContent('Alpha dropped at position 3 of 3.');
  });

  it('a click without movement does not reorder, and pointercancel restores', () => {
    const onReorder = vi.fn();
    render(<Controlled onReorder={onReorder} />);
    const handle = screen.getByRole('button', { name: 'Move Gamma' });
    const pointer = { pointerId: 2, button: 0, clientX: 10 };
    fireEvent.pointerDown(handle, { ...pointer, clientY: 125 });
    fireEvent.pointerUp(handle, { ...pointer, clientY: 125 });
    expect(handle.closest('li')).not.toHaveAttribute('data-lifted');

    fireEvent.pointerDown(handle, { ...pointer, clientY: 125 });
    fireEvent.pointerMove(handle, { ...pointer, clientY: 20 });
    expect(status()).toHaveTextContent('Gamma moved to position 1 of 3.');
    fireEvent.pointerCancel(handle, pointer);
    expect(onReorder).not.toHaveBeenCalled();
    expect(status()).toHaveTextContent('Reorder cancelled. Gamma returned to position 3 of 3.');
  });

  it('a pointercancel before the drag threshold leaves later drags working', () => {
    render(<Controlled />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    const pointer = { pointerId: 4, button: 0, clientX: 10 };
    fireEvent.pointerDown(handle, { ...pointer, clientY: 25 });
    fireEvent.pointerCancel(handle, pointer);
    fireEvent.pointerMove(handle, { ...pointer, clientY: 130 });
    expect(handle.closest('li')).not.toHaveAttribute('data-lifted');

    const next = { ...pointer, pointerId: 5 };
    fireEvent.pointerDown(handle, { ...next, clientY: 25 });
    fireEvent.pointerMove(handle, { ...next, clientY: 130 });
    expect(handle.closest('li')).toHaveAttribute('data-lifted', 'pointer');
    fireEvent.pointerUp(handle, { ...next, clientY: 130 });
    expect(labels()).toEqual(['BetaSecond', 'Gamma', 'Alpha']);
  });

  it('follows the targets when the list scrolls under a held pointer', () => {
    render(<Controlled />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    const pointer = { pointerId: 6, button: 0, clientX: 10 };
    fireEvent.pointerDown(handle, { ...pointer, clientY: 25 });
    fireEvent.pointerMove(handle, { ...pointer, clientY: 30 });
    expect(status()).toHaveTextContent('Picked up Alpha');
    scrolled = 50;
    act(() => {
      document.dispatchEvent(new Event('scroll'));
    });
    expect(handle.closest('li')).toHaveStyle({ transform: 'translate(0px, 55px)' });
    expect(status()).toHaveTextContent('Alpha moved to position 2 of 3.');
    fireEvent.pointerUp(handle, { ...pointer, clientY: 30 });
    scrolled = 0;
    expect(labels()).toEqual(['BetaSecond', 'Alpha', 'Gamma']);
  });

  it('follows the rows when the list scrolls itself under a held pointer', () => {
    render(<Controlled />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    const list = screen.getByRole('list');
    const pointer = { pointerId: 7, button: 0, clientX: 10 };
    fireEvent.pointerDown(handle, { ...pointer, clientY: 25 });
    fireEvent.pointerMove(handle, { ...pointer, clientY: 30 });
    list.scrollTop = 50;
    act(() => {
      list.dispatchEvent(new Event('scroll'));
    });
    expect(handle.closest('li')).toHaveStyle({ transform: 'translate(0px, 55px)' });
    expect(status()).toHaveTextContent('Alpha moved to position 2 of 3.');
    fireEvent.pointerUp(handle, { ...pointer, clientY: 30 });
    expect(labels()).toEqual(['BetaSecond', 'Alpha', 'Gamma']);
  });

  it('draws the landing slot in the scrolled content of a list scrolled before the lift', () => {
    render(<Controlled />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    const list = screen.getByRole('list');
    list.scrollTop = 40;
    handle.focus();
    fireEvent.keyDown(handle, { key: ' ' });
    fireEvent.keyDown(handle, { key: 'ArrowDown' });
    expect(list.style.getPropertyValue('--_slot-y')).toBe('90px');
    fireEvent.keyDown(handle, { key: 'Escape' });
    list.scrollTop = 0;
  });

  it('ignores secondary buttons', () => {
    render(<Controlled />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    fireEvent.pointerDown(handle, { pointerId: 3, button: 2, clientX: 0, clientY: 25 });
    fireEvent.pointerMove(handle, { pointerId: 3, clientX: 0, clientY: 125 });
    expect(handle.closest('li')).not.toHaveAttribute('data-lifted');
  });

  it('takes custom strings', () => {
    render(
      <SortableList
        items={initial}
        onReorder={vi.fn()}
        handleLabel={(label) => `Reorder ${label}`}
        instructions="Space lifts."
        announce={({ phase, item, position, count }) => `${phase}:${item}:${position}/${count}`}
      />,
    );
    const handle = screen.getByRole('button', { name: 'Reorder Gamma' });
    expect(handle).toHaveAccessibleDescription('Space lifts.');
    fireEvent.keyDown(handle, { key: ' ' });
    expect(status()).toHaveTextContent('lift:Gamma:3/3');
  });

  it('renders on the server', () => {
    const html = renderToStaticMarkup(
      <SortableList aria-label="Stops" items={initial} onReorder={() => {}} />,
    );
    expect(html).toContain('motiv-materia-sortable__handle');
    expect(html).toContain('role="status"');
  });
});
