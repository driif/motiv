import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  IconButton,
  IconButtonGroup,
  Link,
  RuneScale,
} from '@driif/motiv/materia';
import { TokenPanel } from './TokenPanel';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MateriaPlayground() {
  return (
    <TokenPanel fallback="#007a73">
      <div className="site-tokens__row">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
      </div>
      <Card>
        <CardHeader
          title="Specimen 47"
          description="Aquamarine, north ridge."
          actions={<Badge tone="success">Catalogued</Badge>}
        />
        <CardBody>
          Carved from the same tokens as every other piece. Read the{' '}
          <Link href="#getting-started">getting started</Link> steps to use it.
        </CardBody>
        <CardFooter>
          <Button variant="outline" size="sm">
            Cancel
          </Button>
          <Button size="sm">Save</Button>
        </CardFooter>
      </Card>
      <Divider />
      <RuneScale label="Intensity" defaultValue={9} />
      <div className="site-tokens__row">
        <IconButtonGroup label="Tools">
          <IconButton icon={<Icon d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />} label="Edit" />
          <IconButton icon={<Icon d="M12 5v14M5 12h14" />} label="Add" />
        </IconButtonGroup>
        <Badge tone="warning">In review</Badge>
      </div>
    </TokenPanel>
  );
}
