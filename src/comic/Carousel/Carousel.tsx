import type { CSSProperties } from 'react';
import type { CarouselProps } from '../../components/Carousel';
import { cx } from '../../utils/cx';
import { Icon } from '../../utils/Icon';
import { useCarousel } from '../../utils/useCarousel';
import { IconButton } from '../IconButton';

const WHOOSH = ['ZIP!', 'ZOOM!'];

export function Carousel({
  slides,
  label,
  index,
  defaultIndex = 0,
  onIndexChange,
  loop = true,
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  className,
  style,
  onKeyDown,
  ...props
}: CarouselProps) {
  const n = slides.length;
  const { current, goTo, keyNav, swipe } = useCarousel({
    count: n,
    index,
    defaultIndex,
    onIndexChange,
    loop,
  });

  return (
    <section
      {...props}
      aria-roledescription="carousel"
      aria-label={label}
      className={cx('motiv-comic-carousel', className)}
      style={{ ...style, '--_index': current } as CSSProperties}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        keyNav(event);
      }}
    >
      <div className="motiv-comic-carousel__view" aria-live="polite" {...swipe}>
        <div className="motiv-comic-carousel__track">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={slide.label}
              aria-hidden={i !== current}
              data-current={i === current}
              className="motiv-comic-carousel__slide"
            >
              {slide.content}
            </div>
          ))}
        </div>
      </div>
      <div className="motiv-comic-carousel__controls">
        <IconButton
          shape="round"
          bursts={WHOOSH}
          className="motiv-comic-carousel__arrow"
          label={previousLabel}
          disabled={!loop && current === 0}
          onClick={() => goTo(current - 1)}
          icon={
            <Icon>
              <path d="M15 5 8 12l7 7" />
            </Icon>
          }
        />
        <div className="motiv-comic-carousel__dots">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className="motiv-comic-carousel__dot"
              aria-label={slide.label}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <span className="motiv-comic-carousel__count" aria-hidden="true">
          {n && current + 1}/{n}
        </span>
        <IconButton
          shape="round"
          bursts={WHOOSH}
          className="motiv-comic-carousel__arrow"
          label={nextLabel}
          disabled={!loop && current === n - 1}
          onClick={() => goTo(current + 1)}
          icon={
            <Icon>
              <path d="m9 5 7 7-7 7" />
            </Icon>
          }
        />
      </div>
    </section>
  );
}
