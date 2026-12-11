/// <reference types="vite/client" />
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';
import css from './Checkbox.css?raw';

describe('Checkbox', () => {
  it('is a native checkbox named by its label', () => {
    render(<Checkbox label="Subscribe" />);
    const box = screen.getByRole('checkbox', { name: 'Subscribe' });
    expect(box).not.toBeChecked();
    fireEvent.click(screen.getByText('Subscribe'));
    expect(box).toBeChecked();
  });

  it('works controlled', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Subscribe" checked onChange={onChange} />);
    const box = screen.getByRole('checkbox');
    expect(box).toBeChecked();
    fireEvent.click(box);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('respects disabled', () => {
    render(<Checkbox label="Subscribe" disabled />);
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('puts className and style on the label and ref on the input', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <Checkbox ref={ref} label="A" className="extra" style={{ margin: 4 }} name="a" />,
    );
    expect(container.firstChild).toHaveClass('motiv-comic-checkbox', 'extra');
    expect(container.firstChild).toHaveStyle({ margin: '4px' });
    expect(ref.current).toBe(screen.getByRole('checkbox'));
    expect(ref.current).toHaveAttribute('name', 'a');
  });

  it('hides the drawn box from screen readers', () => {
    const { container } = render(<Checkbox label="A" />);
    expect(container.querySelector('.motiv-comic-checkbox__box')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('drops the stamp and spark animations for reduced motion', () => {
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toContain('animation: none;');
    expect(reduced).toContain('transition: none;');
  });
});
