import { Button, buttonClassName } from '@driif/motiv/comic';

export function ButtonDemo() {
  return (
    <>
      <Button>Let's go!</Button>
      <Button variant="secondary">Level up</Button>
      <Button variant="outline">Preview</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="danger" bursts={['BOOM!', 'KABOOM!']}>
        Self-destruct
      </Button>
      <Button loading>Inking</Button>
      <Button variant="outline" bursts={[]}>
        No burst
      </Button>
      <a href="#card" className={buttonClassName({ variant: 'secondary', size: 'sm' })}>
        A link, dressed up
      </a>
    </>
  );
}
