import { Button, buttonClassName } from '@driif/motiv/materia';

export function ButtonDemo() {
  return (
    <>
      <Button>Begin survey</Button>
      <Button variant="secondary">Catalogue</Button>
      <Button variant="outline">Preview</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="danger">Seal the vault</Button>
      <Button loading>Charting</Button>
      <a href="#card" className={buttonClassName({ variant: 'outline', size: 'sm' })}>
        A link, carved alike
      </a>
    </>
  );
}
