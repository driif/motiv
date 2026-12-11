import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  IconButton,
} from '@driif/motiv/comic';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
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
          title="Issue #42"
          description="Out this Friday."
          actions={
            <IconButton size="sm" icon={<Icon d="M6 4h12v16l-6-4-6 4z" />} label="Save issue" />
          }
        />
        <CardBody>Six panels, two cliffhangers and one very loud button.</CardBody>
        <CardFooter>
          <Button variant="ghost" size="sm">
            Later
          </Button>
          <Button size="sm">Read now</Button>
        </CardFooter>
      </Card>
      <Card variant="subtle" interactive tabIndex={0} style={{ maxWidth: '16rem' }}>
        <CardHeader titleAs="h4" title="Flashback" actions={<Badge tone="warning">Rare</Badge>} />
        <CardBody>
          Subtle panels get halftone dots. Hover or focus lifts an interactive one.
        </CardBody>
      </Card>
    </>
  );
}
