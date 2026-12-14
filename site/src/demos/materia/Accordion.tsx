import { Accordion } from '@driif/motiv/materia';

const faq = [
  {
    id: 'loan',
    title: 'Can I borrow a specimen?',
    content: 'Registered researchers may borrow up to three specimens for six weeks.',
  },
  {
    id: 'visit',
    title: 'When is the reading room open?',
    content: 'Tuesday to Saturday, nine to five. Book a desk a day ahead.',
  },
  {
    id: 'export',
    title: 'Can I download the field notes?',
    content: 'Every digitised notebook exports as PDF or plain text.',
  },
];

export function AccordionDemo() {
  return <Accordion items={faq} defaultOpen={['loan']} style={{ maxWidth: '26rem' }} />;
}
