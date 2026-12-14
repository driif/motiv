import { fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Inlay, type InlayProps } from './Inlay';

const gems = [
  { id: 'q', label: 'Quartz' },
  { id: 'a', label: 'Amethyst' },
  { id: 'm', label: 'Malachite' },
];
const sockets = [
  { id: 'north', label: 'North' },
  { id: 'south', label: 'South' },
];

// The tray spans the top 100px; sockets sit below it, 100px wide each.
beforeAll(() => {
  HTMLElement.prototype.setPointerCapture = vi.fn();
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    if (this.classList.contains('motiv-materia-inlay__tray')) return new DOMRect(0, 0, 400, 100);
    if (this.classList.contains('motiv-materia-inlay__well')) {
      const socket = this.parentElement as HTMLElement;
      const index = [...(socket.parentElement?.children ?? [])].indexOf(socket);
      return new DOMRect(index * 100, 120, 100, 100);
    }
    return new DOMRect(10, 10, 40, 40);
  });
});

afterAll(() => {
  vi.restoreAllMocks();
  delete (HTMLElement.prototype as Partial<HTMLElement>).setPointerCapture;
});

function Controlled({
  initial = {},
  onChange,
}: {
  initial?: InlayProps['value'];
  onChange?: InlayProps['onChange'];
}) {
  const [value, setValue] = useState(initial);
  return (
    <Inlay
      gems={gems}
      sockets={sockets}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

const status = () => screen.getByRole('status');
const socket = (label: string) => screen.getByText(label).closest('li') as HTMLElement;

describe('materia Inlay', () => {
  it('renders loose gems in a labelled tray and the set ones in their sockets', () => {
    render(
      <Inlay
        gems={gems}
        sockets={sockets}
        value={{ south: 'a' }}
        onChange={vi.fn()}
        className="mine"
        data-testid="inlay"
      />,
    );
    expect(screen.getByTestId('inlay')).toHaveClass('motiv-materia-inlay', 'mine');
    const tray = screen.getByRole('list', { name: 'Tray' });
    expect(
      within(tray)
        .getAllByRole('button')
        .map((b) => b.textContent),
    ).toEqual(['Quartz', 'Malachite']);
    expect(socket('South')).toHaveAttribute('data-set');
    expect(within(socket('South')).getByRole('button', { name: 'Amethyst' })).toBeInTheDocument();
    expect(socket('North')).not.toHaveAttribute('data-set');
    expect(screen.getByRole('button', { name: 'Quartz' })).toHaveAccessibleDescription(
      /arrow keys to choose a socket/,
    );
    expect(
      screen
        .getByRole('button', { name: 'Malachite' })
        .querySelector('.motiv-materia-inlay__crystal'),
    ).toHaveClass('motiv-materia-inlay__crystal--2');
  });

  it('sets a gem with the keyboard, cycling through the targets', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const quartz = screen.getByRole('button', { name: 'Quartz' });
    quartz.focus();
    fireEvent.keyDown(quartz, { key: ' ' });
    expect(status()).toHaveTextContent('Picked up Quartz from Tray.');
    fireEvent.keyDown(quartz, { key: 'ArrowRight' });
    expect(status()).toHaveTextContent('Quartz over North.');
    expect(socket('North').firstElementChild).toHaveAttribute('data-over');
    fireEvent.keyDown(quartz, { key: 'ArrowDown' });
    expect(status()).toHaveTextContent('Quartz over South.');
    fireEvent.keyDown(quartz, { key: 'ArrowRight' });
    expect(status()).toHaveTextContent('Quartz over Tray.');
    fireEvent.keyDown(quartz, { key: 'ArrowLeft' });
    expect(status()).toHaveTextContent('Quartz over South.');
    fireEvent.keyDown(quartz, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith({ south: 'q' });
    expect(status()).toHaveTextContent('Quartz placed in South.');
    expect(socket('South')).toHaveAttribute('data-set');
    expect(within(socket('South')).getByRole('button', { name: 'Quartz' })).toHaveFocus();
  });

  it('swaps gems between sockets and sends a displaced gem back to the tray', () => {
    const onChange = vi.fn();
    render(<Controlled initial={{ north: 'q', south: 'a' }} onChange={onChange} />);
    const quartz = screen.getByRole('button', { name: 'Quartz' });
    quartz.focus();
    fireEvent.keyDown(quartz, { key: ' ' });
    fireEvent.keyDown(quartz, { key: 'ArrowRight' });
    fireEvent.keyDown(quartz, { key: ' ' });
    expect(onChange).toHaveBeenLastCalledWith({ north: 'a', south: 'q' });

    const malachite = screen.getByRole('button', { name: 'Malachite' });
    malachite.focus();
    fireEvent.keyDown(malachite, { key: ' ' });
    fireEvent.keyDown(malachite, { key: 'ArrowRight' });
    fireEvent.keyDown(malachite, { key: ' ' });
    expect(onChange).toHaveBeenLastCalledWith({ north: 'm', south: 'q' });
    expect(
      within(screen.getByRole('list', { name: 'Tray' })).getByRole('button', { name: 'Amethyst' }),
    ).toBeInTheDocument();
  });

  it('Escape cancels without a change', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const quartz = screen.getByRole('button', { name: 'Quartz' });
    quartz.focus();
    fireEvent.keyDown(quartz, { key: ' ' });
    fireEvent.keyDown(quartz, { key: 'ArrowRight' });
    fireEvent.keyDown(quartz, { key: 'Escape' });
    expect(onChange).not.toHaveBeenCalled();
    expect(status()).toHaveTextContent('Cancelled. Quartz returned to Tray.');
    expect(socket('North').firstElementChild).not.toHaveAttribute('data-over');
  });

  it('drags a gem onto a socket and back to the tray with a pointer', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const pointer = { pointerId: 1, button: 0 };
    const quartz = screen.getByRole('button', { name: 'Quartz' });
    fireEvent.pointerDown(quartz, { ...pointer, clientX: 30, clientY: 30 });
    fireEvent.pointerMove(quartz, { ...pointer, clientX: 150, clientY: 170 });
    expect(status()).toHaveTextContent('Quartz over South.');
    expect(quartz.closest('[data-lifted]')).toHaveStyle({ transform: 'translate(120px, 140px)' });
    fireEvent.pointerUp(quartz, pointer);
    expect(onChange).toHaveBeenLastCalledWith({ south: 'q' });

    const set = within(socket('South')).getByRole('button', { name: 'Quartz' });
    fireEvent.pointerDown(set, { ...pointer, clientX: 150, clientY: 170 });
    fireEvent.pointerMove(set, { ...pointer, clientX: 50, clientY: 50 });
    expect(status()).toHaveTextContent('Quartz over Tray.');
    fireEvent.pointerUp(set, pointer);
    expect(onChange).toHaveBeenLastCalledWith({ south: null });
  });

  it('returning a gem to the place it came from is no change', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const amethyst = screen.getByRole('button', { name: 'Amethyst' });
    amethyst.focus();
    fireEvent.keyDown(amethyst, { key: ' ' });
    fireEvent.keyDown(amethyst, { key: 'ArrowRight' });
    fireEvent.keyDown(amethyst, { key: 'ArrowLeft' });
    expect(status()).toHaveTextContent('Amethyst over Tray.');
    fireEvent.keyDown(amethyst, { key: 'Enter' });

    const pointer = { pointerId: 1, button: 0 };
    fireEvent.pointerDown(amethyst, { ...pointer, clientX: 30, clientY: 30 });
    fireEvent.pointerMove(amethyst, { ...pointer, clientX: 60, clientY: 40 });
    fireEvent.pointerUp(amethyst, pointer);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('dropping outside every target returns the gem', () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const pointer = { pointerId: 1, button: 0 };
    const quartz = screen.getByRole('button', { name: 'Quartz' });
    fireEvent.pointerDown(quartz, { ...pointer, clientX: 30, clientY: 30 });
    fireEvent.pointerMove(quartz, { ...pointer, clientX: 50, clientY: 170 });
    fireEvent.pointerMove(quartz, { ...pointer, clientX: 900, clientY: 900 });
    expect(status()).toHaveTextContent('Quartz over Tray.');
    fireEvent.pointerUp(quartz, pointer);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('takes custom strings', () => {
    render(
      <Inlay
        gems={gems}
        sockets={sockets}
        value={{}}
        onChange={vi.fn()}
        trayLabel="Loose stones"
        instructions="Lift with Space."
        announce={({ phase, gem, target }) => `${phase}/${gem}/${target}`}
      />,
    );
    const quartz = screen.getByRole('button', { name: 'Quartz' });
    expect(quartz).toHaveAccessibleDescription('Lift with Space.');
    expect(screen.getByRole('list', { name: 'Loose stones' })).toBeInTheDocument();
    fireEvent.keyDown(quartz, { key: 'Enter' });
    expect(status()).toHaveTextContent('lift/Quartz/Loose stones');
  });

  it('renders on the server', () => {
    const html = renderToStaticMarkup(
      <Inlay gems={gems} sockets={sockets} value={{ north: 'm' }} onChange={() => {}} />,
    );
    expect(html).toContain('motiv-materia-inlay__crystal--2');
    expect(html).toContain('data-set=""');
  });
});
