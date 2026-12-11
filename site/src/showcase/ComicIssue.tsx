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
import { useState } from 'react';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const panels = [
  {
    title: 'Ink',
    tag: 'Tokens',
    text: 'Three-pixel outlines and hand-cut corners on every surface, from one set of --motiv-comic-* tokens.',
  },
  {
    title: 'Shadows',
    tag: 'Motion',
    text: 'Hard offset shadows that lift on hover and sink when pressed, with a springy snap.',
  },
  {
    title: 'Bursts',
    tag: 'Effects',
    text: 'Every click on a button pops a POW!, BAM! or BOOM!. Reduced motion keeps it quiet.',
  },
];

export function ComicIssue() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="site-issue">
      <Card variant="subtle" padding="lg" className="site-issue__cover">
        <Burst tone="orange" className="site-issue__burst">
          NEW!
        </Burst>
        <Badge tone="warning" className="site-issue__tag">
          Issue #4 · comic
        </Badge>
        <CardHeader
          titleAs="h1"
          title="motiv gets inked"
          description="A fourth style for @driif/motiv: ink outlines, hand-cut corners, hard shadows and a burst on every click."
        />
        <CardFooter className="site-issue__actions">
          <Button size="lg">Start reading</Button>
          <Button size="lg" variant="outline" bursts={['ZOOM!']}>
            See every panel
          </Button>
        </CardFooter>
      </Card>
      <ul className="site-issue__strip">
        {panels.map((panel, index) => (
          <Card as="li" key={panel.title}>
            <CardHeader
              titleAs="h2"
              title={`${index + 1}. ${panel.title}`}
              actions={<Badge tone={index === 2 ? 'success' : 'neutral'}>{panel.tag}</Badge>}
            />
            <CardBody>{panel.text}</CardBody>
          </Card>
        ))}
      </ul>
      <Card variant="outlined" padding="sm" className="site-issue__bar">
        <IconButtonGroup label="Issue actions">
          <IconButton
            icon={<Icon d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />}
            label="Like"
            bursts={['LOVE!']}
          />
          <IconButton
            icon={<Icon d={saved ? 'M6 4h12v16l-6-4-6 4z M9 9l2 2 4-4' : 'M6 4h12v16l-6-4-6 4z'} />}
            label="Save for later"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          />
          <IconButton
            icon={<Icon d="M7 12h10M13 6l6 6-6 6" />}
            label="Share"
            bursts={['WHOOSH!']}
          />
        </IconButtonGroup>
        <Link href="https://github.com/driif/motiv" external>
          Read the source
        </Link>
      </Card>
    </div>
  );
}
