import { Badge } from '@driif/motiv/materia';

export function BadgeDemo() {
  return (
    <>
      <Badge>Unsorted</Badge>
      <Badge tone="success">Catalogued</Badge>
      <Badge tone="warning">Awaiting assay</Badge>
      <Badge tone="danger">Fractured</Badge>
      <Badge size="md">Unsorted</Badge>
      <Badge size="md" tone="success">
        Catalogued
      </Badge>
      <Badge size="md" tone="warning">
        Awaiting assay
      </Badge>
      <Badge size="md" tone="danger">
        Fractured
      </Badge>
    </>
  );
}
