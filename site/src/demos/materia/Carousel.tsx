import { Carousel } from '@driif/motiv/materia';

const slides = [
  { id: 'quartz', label: 'Quartz', content: <strong>Rose quartz from the northern adit</strong> },
  {
    id: 'malachite',
    label: 'Malachite',
    content: <strong>Banded malachite, polished face</strong>,
  },
  { id: 'obsidian', label: 'Obsidian', content: <strong>Obsidian flake, field find 1932</strong> },
];

export function CarouselDemo() {
  return <Carousel label="Specimens" slides={slides} />;
}
