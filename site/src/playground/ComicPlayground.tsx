import {
  Badge,
  Burst,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  IconButton,
  IconButtonGroup,
  Link,
} from '@driif/motiv/comic';
import { TokenPanel } from './TokenPanel';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ComicPlayground() {
  return (
    <TokenPanel fallback="#ff6a1f">
      <div className="site-tokens__row">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
      </div>
      <Card>
        <CardHeader
          title="Profile"
          description="Shown on your public page."
          actions={<Badge tone="success">Live</Badge>}
        />
        <CardBody>
          Ink, paper and a hard shadow. Read the{' '}
          <Link href="#getting-started">getting started</Link> steps to use it.
        </CardBody>
        <CardFooter>
          <Button variant="outline" size="sm">
            Cancel
          </Button>
          <Button size="sm">Save</Button>
        </CardFooter>
      </Card>
      <div className="site-tokens__row">
        <IconButtonGroup label="Tools">
          <IconButton icon={<Icon d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />} label="Edit" />
          <IconButton icon={<Icon d="M12 5v14M5 12h14" />} label="Add" />
        </IconButtonGroup>
        <Badge tone="warning">In review</Badge>
        <Burst tone="orange">BAM!</Burst>
      </div>
    </TokenPanel>
  );
}
