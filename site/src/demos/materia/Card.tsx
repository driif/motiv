import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  IconButton,
} from '@driif/motiv/materia';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CardDemo() {
  return (
    <>
      <Card style={{ maxWidth: '22rem' }}>
        <CardHeader
          titleAs="h4"
          title="Specimen 47 · Aquamarine"
          description="Collected on the north ridge, 3,200 m."
          actions={
            <IconButton size="sm" icon={<Icon d="M6 4h12v16l-6-4-6 4z" />} label="Save specimen" />
          }
        />
        <CardBody>
          Clear blue-green crystal with a single hairline fracture along its c-axis.
        </CardBody>
        <CardFooter>
          <Button variant="ghost" size="sm">
            Later
          </Button>
          <Button size="sm">Catalogue</Button>
        </CardFooter>
      </Card>
      <Card variant="subtle" interactive tabIndex={0} style={{ maxWidth: '16rem' }}>
        <CardHeader titleAs="h4" title="Eclipse log" actions={<Badge tone="success">Rare</Badge>} />
        <CardBody>
          Subtle cards are thin polished inlays. Hover or focus wakes the fracture.
        </CardBody>
      </Card>
      <Card variant="outlined" style={{ maxWidth: '16rem' }}>
        <CardHeader titleAs="h4" title="Engraved" />
        <CardBody>Outlined cards are cut into the ground instead of resting on it.</CardBody>
      </Card>
    </>
  );
}
