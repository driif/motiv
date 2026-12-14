import {
  Astrolabe,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Eclipse,
  Inlay,
  MoonPhases,
  RuneScale,
  SortableList,
  ThemeToggle,
  Toaster,
  toast,
} from '@driif/motiv/materia';
import { useState } from 'react';
import { useTheme } from '../useTheme';

const initialTargets = [
  { id: 'm31', label: 'Andromeda Galaxy · M31' },
  { id: 'm42', label: 'Orion Nebula · M42' },
  { id: 'm45', label: 'Pleiades · M45' },
  { id: 'm57', label: 'Ring Nebula · M57' },
];

const filters = [
  { id: 'h-alpha', label: 'H-alpha' },
  { id: 'oiii', label: 'O III' },
  { id: 'sii', label: 'S II' },
  { id: 'lum', label: 'Luminance' },
];

const slots = [
  { id: 'red', label: 'Red channel' },
  { id: 'green', label: 'Green channel' },
  { id: 'blue', label: 'Blue channel' },
];

export function MateriaObservatory() {
  const { dark, toggle } = useTheme();
  const [targets, setTargets] = useState(initialTargets);
  const [palette, setPalette] = useState<Record<string, string | null>>({
    red: 'h-alpha',
    green: null,
    blue: 'oiii',
  });
  const [exposure, setExposure] = useState(11);
  return (
    <div className="site-observatory">
      <header className="site-observatory__bar">
        <p className="site-observatory__brand">North Ridge Observatory</p>
        <ThemeToggle dark={dark} onToggle={toggle} />
      </header>

      <section className="site-observatory__hero" aria-labelledby="tonight">
        <Eclipse className="site-observatory__eclipse" />
        <div className="site-observatory__lede">
          <Badge tone="success">Clear sky · seeing 0.8″</Badge>
          <h2 id="tonight" className="site-observatory__title">
            Tonight’s session
          </h2>
          <p className="site-observatory__text">
            Order the targets, set the filters into the colour channels and choose how long the
            shutter stays open. The dome opens at 22:40.
          </p>
          <MoonPhases value={5} max={8} label="Moon phase" />
        </div>
      </section>

      <Divider />

      <div className="site-observatory__grid">
        <Card>
          <CardHeader title="Target queue" description="Drag the grips, or use Space and arrows." />
          <CardBody>
            <SortableList aria-label="Target queue" items={targets} onReorder={setTargets} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Filter palette" description="Set a filter into each channel." />
          <CardBody>
            <Inlay gems={filters} sockets={slots} value={palette} onChange={setPalette} />
          </CardBody>
        </Card>

        <Card variant="subtle">
          <CardHeader title="Exposure" description={`${exposure * 30} s per frame`} />
          <CardBody className="site-observatory__exposure">
            <RuneScale
              label="Exposure"
              value={exposure}
              onValueChange={setExposure}
              valueText={(value) => `${value * 30} seconds`}
            />
            <Astrolabe value={64} label="Night completed" />
          </CardBody>
          <CardFooter>
            <Button variant="ghost" size="sm" onClick={() => setExposure(11)}>
              Reset
            </Button>
            <Button
              size="sm"
              onClick={() =>
                toast({
                  tone: 'success',
                  title: 'Session queued',
                  description: `${targets[0]?.label} first, ${exposure * 30} s frames.`,
                })
              }
            >
              Queue session
            </Button>
          </CardFooter>
        </Card>
      </div>
      <Toaster />
    </div>
  );
}
