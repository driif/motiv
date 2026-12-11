import { Carousel } from '@driif/motiv/comic';

const slides = [
  { id: 'panels', label: 'Panels', content: <strong>Inked panels with hard shadows</strong> },
  { id: 'bursts', label: 'Bursts', content: <strong>Every click lands a POW!</strong> },
  { id: 'themes', label: 'Themes', content: <strong>Light and dark, same ink</strong> },
];

export function CarouselDemo() {
  return <Carousel label="Features" slides={slides} />;
}
