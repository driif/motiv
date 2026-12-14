import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Board, type BoardColumn } from './Board';

const initial: BoardColumn[] = [
  {
    id: 'todo',
    title: 'To survey',
    items: [
      { id: 'a', label: 'Alpha' },
      { id: 'b', label: 'Beta' },
    ],
  },
  { id: 'doing', title: 'In the field', items: [{ id: 'c', label: 'Gamma', content: 'Ridge' }] },
  { id: 'done', title: 'Archived', items: [] },
];

// Columns are 200px wide side by side; cards are 50px tall from the top of their column.
beforeAll(() => {
  HTMLElement.prototype.setPointerCapture = vi.fn();
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    if (this.classList.contains('motiv-materia-board__column')) {
      const index = [...(this.parentElement?.children ?? [])].indexOf(this);
      return new DOMRect(index * 200, 0, 200, 300);
    }
    if (this.tagName === 'LI') {
      const column = this.closest('.motiv-materia-board__column') as HTMLElement;
      const x = [...(column.parentElement?.children ?? [])].indexOf(column) * 200;
      const index = [...(this.parentElement?.children ?? [])].indexOf(this);
      return new DOMRect(x, index * 50, 200, 50);
    }
    return new DOMRect();
  });
});

afterAll(() => {
  vi.restoreAllMocks();
  delete (HTMLElement.prototype as Partial<HTMLElement>).setPointerCapture;
});

function Controlled({ onChange }: { onChange?: (columns: BoardColumn[]) => void }) {
  const [columns, setColumns] = useState(initial);
  return (
    <Board
      columns={columns}
      onChange={(next) => {
        setColumns(next);
        onChange?.(next);
      }}
    />
  );
}

const ids = (columns: BoardColumn[]) => columns.map((c) => c.items.map((i) => i.id));
const status = () => screen.getByRole('status');

describe('materia Board', () => {
  it('renders labelled columns, cards and an engraved empty state', () => {
    render(<Board columns={initial} onChange={vi.fn()} className="mine" data-testid="board" />);
    expect(screen.getByTestId('board')).toHaveClass('motiv-materia-board', 'mine');
    const todo = screen.getByRole('list', { name: 'To survey' });
    expect(within(todo).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('list', { name: 'Archived' })).toBeEmptyDOMElement();
    expect(screen.getByText('Nothing here yet')).toHaveClass('motiv-materia-board__empty');
    expect(screen.getByRole('button', { name: 'Move Gamma' })).toHaveAccessibleDescription(
      /left and right to change column/,
    );
  });

  it('moves a card across columns with the keyboard and keeps focus', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const handle = screen.getByRole('button', { name: 'Move Beta' });
    handle.focus();
    fireEvent.keyDown(handle, { key: 'Enter' });
    expect(status()).toHaveTextContent('Picked up Beta. To survey, position 2 of 2.');
    fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(status()).toHaveTextContent('Beta moved to In the field, position 2 of 2.');
    fireEvent.keyDown(handle, { key: 'ArrowUp' });
    expect(status()).toHaveTextContent('Beta moved to In the field, position 1 of 2.');
    expect(screen.getByRole('button', { name: 'Move Gamma' }).closest('li')).toHaveStyle({
      transform: 'translateY(50px)',
    });
    fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(status()).toHaveTextContent('Beta moved to Archived, position 1 of 1.');
    fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(status()).toHaveTextContent('Beta moved to Archived, position 1 of 1.');
    fireEvent.keyDown(handle, { key: ' ' });
    expect(ids(onChange.mock.calls[0][0])).toEqual([['a'], ['c'], ['b']]);
    expect(onChange.mock.calls[0][0][1]).toBe(initial[1]);
    expect(status()).toHaveTextContent('Beta dropped in Archived, position 1 of 1.');
    expect(screen.getByRole('button', { name: 'Move Beta' })).toHaveFocus();
    expect(within(screen.getByRole('list', { name: 'Archived' })).getByText('Beta')).toBeVisible();
    expect(screen.queryByText('Nothing here yet')).toBeNull();
  });

  it('reorders within a column and cancels with Escape', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    handle.focus();
    fireEvent.keyDown(handle, { key: ' ' });
    fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    expect(status()).toHaveTextContent('Picked up Alpha. To survey, position 1 of 2.');
    fireEvent.keyDown(handle, { key: 'ArrowDown' });
    fireEvent.keyDown(handle, { key: 'Escape' });
    expect(onChange).not.toHaveBeenCalled();
    expect(status()).toHaveTextContent(
      'Move cancelled. Alpha returned to To survey, position 1 of 2.',
    );

    fireEvent.keyDown(handle, { key: ' ' });
    fireEvent.keyDown(handle, { key: 'ArrowDown' });
    fireEvent.keyDown(handle, { key: 'Enter' });
    expect(ids(onChange.mock.calls[0][0])).toEqual([['b', 'a'], ['c'], []]);
  });

  it('cancels when focus leaves the handle', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const handle = screen.getByRole('button', { name: 'Move Gamma' });
    handle.focus();
    fireEvent.keyDown(handle, { key: ' ' });
    fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    act(() => screen.getByRole('button', { name: 'Move Alpha' }).focus());
    expect(onChange).not.toHaveBeenCalled();
    expect(status()).toHaveTextContent('Move cancelled.');
  });

  it('drags a card to another column with a pointer', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const handle = screen.getByRole('button', { name: 'Move Alpha' });
    const pointer = { pointerId: 1, button: 0 };
    fireEvent.pointerDown(handle, { ...pointer, clientX: 20, clientY: 25 });
    fireEvent.pointerMove(handle, { ...pointer, clientX: 220, clientY: 20 });
    const doing = screen.getByRole('list', { name: 'In the field' }).parentElement;
    expect(doing).toHaveAttribute('data-over');
    expect(doing).toHaveStyle({ '--_room': '50px' });
    expect(status()).toHaveTextContent('Alpha moved to In the field, position 1 of 2.');
    fireEvent.pointerMove(handle, { ...pointer, clientX: 420, clientY: 30 });
    expect(status()).toHaveTextContent('Alpha moved to Archived, position 1 of 1.');
    fireEvent.pointerMove(handle, { ...pointer, clientX: 900, clientY: 30 });
    expect(status()).toHaveTextContent('Alpha moved to Archived, position 1 of 1.');
    fireEvent.pointerUp(handle, pointer);
    expect(ids(onChange.mock.calls[0][0])).toEqual([['b'], ['c'], ['a']]);
  });

  it('takes custom strings', () => {
    render(
      <Board
        columns={initial}
        onChange={vi.fn()}
        emptyLabel="Empty niche"
        handleLabel={(label) => `Drag ${label}`}
        announce={({ phase, item, column }) => `${phase} ${item} ${column}`}
      />,
    );
    expect(screen.getByText('Empty niche')).toBeInTheDocument();
    const handle = screen.getByRole('button', { name: 'Drag Gamma' });
    fireEvent.keyDown(handle, { key: ' ' });
    expect(status()).toHaveTextContent('lift Gamma In the field');
  });

  it('renders on the server', () => {
    const html = renderToStaticMarkup(<Board columns={initial} onChange={() => {}} />);
    expect(html).toContain('motiv-materia-board__column');
    expect(html).toContain('motiv-materia-board__empty');
  });
});
