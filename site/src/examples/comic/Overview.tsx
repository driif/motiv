import {
  Accordion,
  Badge,
  Burst,
  Button,
  buttonClassName,
  Caption,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Progress,
  SegmentedControl,
  Select,
  Slider,
  SpeechBubble,
  Switch,
  Table,
  type TableColumn,
  Tabs,
  TextField,
  Toaster,
  toast,
} from '@driif/motiv/comic';
import { type MouseEvent, useState } from 'react';

const stats = [
  { value: '38', label: 'categories', note: 'in every style' },
  { value: '5', label: 'styles', note: 'one API' },
  { value: '0', label: 'providers', note: 'needed at runtime' },
  { value: 'SSR', label: 'safe', note: 'Astro and React' },
];

const styles = [
  { id: 'kinetic', pitch: 'Clean surfaces, pill buttons and subtle motion.', from: '@driif/motiv' },
  { id: 'drawn', pitch: 'Hand-drawn lines and sketchy shapes.', from: '@driif/motiv/drawn' },
  {
    id: 'matrix',
    pitch: 'Green phosphor, scanlines and terminal type.',
    from: '@driif/motiv/matrix',
  },
  { id: 'comic', pitch: 'Ink outlines, halftone dots and POW!', from: '@driif/motiv/comic' },
  {
    id: 'materia',
    pitch: 'Carved marble by day, ember-lit oak by night.',
    from: '@driif/motiv/materia',
  },
];

type Row = { name: string; detail: string };

const rowColumns = (name: string, detail: string): TableColumn<Row>[] => [
  {
    id: 'name',
    label: name,
    cell: (r) => <code className="cm-ov__code">{r.name}</code>,
    width: 320,
  },
  { id: 'detail', label: detail, cell: (r) => r.detail, width: 340 },
];

const entries: Row[] = [
  { name: '@driif/motiv/comic', detail: 'Every comic component' },
  { name: '@driif/motiv/comic/action-menu', detail: 'ActionMenu, on a primitives library' },
  { name: '@driif/motiv/comic/markdown', detail: 'Markdown and MarkdownEditor' },
  { name: '@driif/motiv/comic/data-table', detail: 'Sortable, resizable data table' },
];

const stylesheets: Row[] = [
  { name: 'styles.css', detail: 'kinetic: tokens, base and components' },
  { name: 'drawn.css', detail: 'drawn: tokens, base and components' },
  { name: 'matrix.css', detail: 'matrix: tokens, base and components' },
  { name: 'comic.css', detail: 'comic: tokens, base, fonts and components' },
  { name: 'materia.css', detail: 'Materia components, tokens, base and fonts' },
  { name: 'tokens.css', detail: 'Only the --motiv-* tokens' },
  { name: 'base.css', detail: 'Only the base element styles' },
];

const tokens = `:root {
  --motiv-color-primary: #e8590c;
  --motiv-radius: 6px;
}

<html data-theme="dark" data-density="compact">`;

const groups = [
  {
    name: 'Actions',
    items: ['Button', 'IconButton', 'Link', 'ThemeToggle', 'ActionMenu', 'SplitButton'],
  },
  {
    name: 'Forms',
    items: ['TextField', 'Textarea', 'DatePicker', 'OtpInput', 'FileUpload', 'MarkdownEditor'],
  },
  {
    name: 'Selection',
    items: [
      'Select',
      'MultiSelect',
      'Checkbox',
      'Radio',
      'Switch',
      'Slider',
      'SegmentedControl',
      'Chips',
    ],
  },
  { name: 'Navigation', items: ['Nav', 'Tabs', 'MenuButton', 'Stepper', 'CommandMenu'] },
  {
    name: 'Feedback',
    items: ['Toast', 'Confirm', 'Dialog', 'NotificationList', 'Badge', 'Progress', 'Tooltip'],
  },
  {
    name: 'Data & layout',
    items: ['Table', 'Card', 'Accordion', 'Carousel', 'Splitter', 'Markdown'],
  },
];

const steps = [
  { title: 'Install', code: 'pnpm add @driif/motiv' },
  { title: 'Import the stylesheet', code: "import '@driif/motiv/comic.css';" },
  {
    title: 'Use a component',
    code: `import { Button } from '@driif/motiv/comic';

<Button onClick={save}>Save</Button>`,
  },
];

const faq = [
  {
    id: 'provider',
    title: 'Do I need a provider?',
    content: <p>No. Every component works on its own, with a default for every prop.</p>,
  },
  {
    id: 'astro',
    title: 'Does it work in Astro islands?',
    content: <p>Yes. Each component is self-contained and safe to render on the server.</p>,
  },
  {
    id: 'theme',
    title: 'Can I re-theme it?',
    content: (
      <p>
        Yes. Override the <code className="cm-ov__code">--motiv-*</code> tokens on any element and
        everything below follows.
      </p>
    ),
  },
  {
    id: 'shake',
    title: 'Is it tree-shakable?',
    content: <p>Yes. No side effects at import time, so you ship only what you use.</p>,
  },
];

const looks = [
  { value: 'comic', label: 'Comic' },
  { value: 'kinetic', label: 'Kinetic' },
  { value: 'drawn', label: 'Drawn' },
  { value: 'matrix', label: 'Matrix' },
  { value: 'materia', label: 'Materia' },
];

const sizes = [
  { value: 'sm', label: 'S' },
  { value: 'md', label: 'M' },
  { value: 'lg', label: 'L' },
] as const;

// The preview's <base target="_parent"> would send a bare #start to the parent page.
function toStart(event: MouseEvent) {
  event.preventDefault();
  const start = document.getElementById('start');
  start?.scrollIntoView();
  start?.focus({ preventScroll: true });
}

export function Overview() {
  const [tab, setTab] = useState('entries');
  const [name, setName] = useState('');
  const [look, setLook] = useState('comic');
  const [sound, setSound] = useState(true);
  const [power, setPower] = useState(60);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [shout, setShout] = useState(false);

  const greeting = `Hi, ${name.trim() || 'friend'}!`;

  return (
    <div className="cm-app cm-ov">
      <header className="cm-ov__hero">
        <Burst className="cm-ov__new" tone="gold" aria-label="New">
          NEW!
        </Burst>
        <h1 className="cm-ov__title">motiv</h1>
        <p className="cm-ov__tagline">
          React components with plain, themeable CSS — in five styles.
        </p>
        <div className="cm-row">
          {/* biome-ignore lint/a11y/useValidAnchor: a real #start link that scrolls inside the preview frame */}
          <a href="#start" className={buttonClassName({ size: 'lg' })} onClick={toStart}>
            Get started
          </a>
          <a href="./" className={buttonClassName({ variant: 'secondary', size: 'lg' })}>
            Browse components
          </a>
        </div>
        <ul className="cm-ov__stats" aria-label="At a glance">
          {stats.map((s) => (
            <Card as="li" key={s.label} padding="sm">
              <span className="cm-stat__value">{s.value}</span> <Badge>{s.label}</Badge>
              <p className="cm-muted cm-ov__note">{s.note}</p>
            </Card>
          ))}
        </ul>
      </header>

      <section className="cm-ov__section" aria-labelledby="ov-styles">
        <h2 id="ov-styles" className="cm-ov__heading">
          Five styles, one API
        </h2>
        <ul className="cm-ov__grid">
          {styles.map((s) => (
            <Card
              as="li"
              key={s.id}
              variant={s.id === 'comic' ? 'elevated' : 'outlined'}
              className="cm-ov__style"
              data-current={s.id === 'comic' || undefined}
            >
              <div className="cm-row cm-spread">
                <h3 className="cm-title">{s.id}</h3>
                {s.id === 'comic' && <Badge tone="success">You are here</Badge>}
              </div>
              <p className="cm-muted">{s.pitch}</p>
              <code className="cm-ov__code">{`import { Button } from '${s.from}'`}</code>
            </Card>
          ))}
        </ul>
      </section>

      <section className="cm-ov__section" aria-labelledby="ov-ships">
        <h2 id="ov-ships" className="cm-ov__heading">
          What ships
        </h2>
        <Card>
          <Tabs
            label="What ships"
            value={tab}
            onChange={setTab}
            items={[
              {
                value: 'entries',
                label: 'Entries',
                panel: (
                  <Table
                    className="cm-ov__table"
                    caption="Entry points"
                    columns={rowColumns('Import from', 'What you get')}
                    rows={entries}
                    getRowKey={(r) => r.name}
                  />
                ),
              },
              {
                value: 'css',
                label: 'CSS',
                panel: (
                  <Table
                    className="cm-ov__table"
                    caption="Stylesheets"
                    columns={rowColumns('@driif/motiv/…', 'Contents')}
                    rows={stylesheets}
                    getRowKey={(r) => r.name}
                  />
                ),
              },
              {
                value: 'tokens',
                label: 'Tokens',
                panel: (
                  <div className="cm-ov__stack">
                    <p className="cm-muted">
                      Override <code className="cm-ov__code">--motiv-*</code> tokens, switch themes
                      with <code className="cm-ov__code">data-theme</code> and spacing with{' '}
                      <code className="cm-ov__code">data-density</code>.
                    </p>
                    <pre className="cm-ov__pre">
                      <code>{tokens}</code>
                    </pre>
                  </div>
                ),
              },
            ]}
          />
        </Card>
      </section>

      <section className="cm-ov__section" aria-labelledby="ov-groups">
        <h2 id="ov-groups" className="cm-ov__heading">
          Component groups
        </h2>
        <ul className="cm-ov__grid">
          {groups.map((g) => (
            <Card as="li" key={g.name} padding="sm" className="cm-ov__group">
              <div className="cm-row cm-spread">
                <h3 className="cm-title">{g.name}</h3>
                <Badge tone="warning">{g.items.length}</Badge>
              </div>
              <ul className="cm-ov__tags">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </ul>
      </section>

      <section className="cm-ov__section" aria-labelledby="ov-try">
        <Caption className="cm-ov__caption" tone="orange">
          Meanwhile, in your app…
        </Caption>
        <h2 id="ov-try" className="cm-ov__heading">
          Try it
        </h2>
        <Card className="cm-ov__play">
          <div className="cm-ov__controls">
            <TextField label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <Select label="Favourite style" options={looks} value={look} onChange={setLook} />
            <Slider label="Power level" value={power} onChange={setPower} />
            <Progress label="Charge" value={power} />
            <SegmentedControl
              label="Button size"
              options={[...sizes]}
              value={size}
              onChange={(v) => setSize(v as typeof size)}
            />
            <Switch label="Sound effects" checked={sound} onChange={setSound} />
            <Checkbox
              label="Shout the toast"
              checked={shout}
              onChange={(e) => setShout(e.target.checked)}
            />
          </div>
          <div className="cm-ov__stage">
            <SpeechBubble tail="bottom">{greeting}</SpeechBubble>
            <Button
              size={size}
              bursts={sound ? undefined : []}
              onClick={() => {
                const title = `${greeting} ${look} at ${power}% power.`;
                toast({ tone: 'success', title: shout ? title.toUpperCase() : title });
              }}
            >
              Fire a toast
            </Button>
          </div>
        </Card>
      </section>

      <section id="start" tabIndex={-1} className="cm-ov__section" aria-labelledby="ov-start">
        <h2 id="ov-start" className="cm-ov__heading">
          Getting started
        </h2>
        <ol className="cm-ov__grid">
          {steps.map((s, i) => (
            <Card as="li" key={s.title} className="cm-ov__step">
              <Burst className="cm-ov__number" tone={i === 1 ? 'green' : 'orange'}>
                {i + 1}
              </Burst>
              <h3 className="cm-title">{s.title}</h3>
              <pre className="cm-ov__pre">
                <code>{s.code}</code>
              </pre>
            </Card>
          ))}
        </ol>
      </section>

      <section className="cm-ov__section" aria-labelledby="ov-faq">
        <h2 id="ov-faq" className="cm-ov__heading">
          FAQ
        </h2>
        <div className="cm-ov__faq">
          <SpeechBubble variant="thought" tail="bottom" className="cm-ov__ask">
            Hmm… what about my stack?
          </SpeechBubble>
          <Accordion items={faq} defaultOpen={['provider']} />
        </div>
      </section>

      <Card as="section" className="cm-ov__cta" aria-labelledby="ov-cta">
        <CardHeader
          className="cm-ov__cta-head"
          titleAs="h2"
          title={<span id="ov-cta">Ready to ink your app?</span>}
          description="Thirty-eight categories, five styles, one install."
        />
        <CardBody>
          <Button
            size="lg"
            bursts={['COPIED!']}
            onClick={() =>
              navigator.clipboard.writeText('pnpm add @driif/motiv').then(
                () => toast({ tone: 'success', title: 'Install command copied' }),
                () => toast({ tone: 'error', title: 'Could not copy, run: pnpm add @driif/motiv' }),
              )
            }
          >
            Copy install command
          </Button>
        </CardBody>
      </Card>
      <Toaster />
    </div>
  );
}
