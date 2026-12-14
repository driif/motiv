import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Eclipse } from './Eclipse';

function layOut(el: HTMLElement) {
  el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 }) as DOMRect;
}

describe('Eclipse', () => {
  it('is decorative and hidden from assistive tech by default', () => {
    const { container } = render(<Eclipse />);
    const eclipse = container.firstElementChild as HTMLElement;
    expect(eclipse).toHaveClass('motiv-materia-eclipse');
    expect(eclipse).toHaveAttribute('aria-hidden', 'true');
    expect(eclipse).not.toHaveAttribute('role');
    expect(eclipse.querySelectorAll('.motiv-materia-eclipse__stars circle').length).toBeGreaterThan(
      20,
    );
  });

  it('becomes an image named by label', () => {
    render(<Eclipse label="Total eclipse over the observatory" />);
    const eclipse = screen.getByRole('img', { name: 'Total eclipse over the observatory' });
    expect(eclipse).not.toHaveAttribute('aria-hidden');
  });

  it('places the same stars on every render', () => {
    const stars = () =>
      [...render(<Eclipse />).container.querySelectorAll('circle')].map(
        (c) => `${c.getAttribute('cx')},${c.getAttribute('cy')}`,
      );
    expect(stars()).toEqual(stars());
  });

  it('turns the light toward the pointer, the short way round', () => {
    const onPointerMove = vi.fn();
    const { container } = render(<Eclipse onPointerMove={onPointerMove} />);
    const eclipse = container.firstElementChild as HTMLElement;
    layOut(eclipse);
    fireEvent.pointerMove(eclipse, { clientX: 200, clientY: 50 });
    expect(eclipse.style.getPropertyValue('--_angle')).toBe('90.0deg');
    fireEvent.pointerMove(eclipse, { clientX: 100, clientY: 0 });
    expect(eclipse.style.getPropertyValue('--_angle')).toBe('0.0deg');
    fireEvent.pointerMove(eclipse, { clientX: 0, clientY: 50 });
    expect(eclipse.style.getPropertyValue('--_angle')).toBe('-90.0deg');
    fireEvent.pointerMove(eclipse, { clientX: 100, clientY: 100 });
    expect(eclipse.style.getPropertyValue('--_angle')).toBe('-180.0deg');
    fireEvent.pointerMove(eclipse, { clientX: 200, clientY: 50 });
    expect(eclipse.style.getPropertyValue('--_angle')).toBe('-270.0deg');
    expect(onPointerMove).toHaveBeenCalledTimes(5);
  });

  it('merges className and passes native props, style and ref through', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Eclipse ref={ref} className="x" data-testid="e" style={{ maxWidth: 320 }} />,
    );
    const eclipse = container.firstElementChild as HTMLElement;
    expect(eclipse).toHaveClass('motiv-materia-eclipse', 'x');
    expect(eclipse).toHaveStyle({ maxWidth: '320px' });
    expect(ref.current).toBe(eclipse);
  });
});
