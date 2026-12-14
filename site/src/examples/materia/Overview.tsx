import {
  Accordion,
  Badge,
  Button,
  buttonClassName,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Divider,
  Eclipse,
  Progress,
  SegmentedControl,
  Select,
  Slider,
  Switch,
  Table,
  type TableColumn,
  Tabs,
  TextField,
  Toaster,
  toast,
} from '@driif/motiv/materia';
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
    cell: (r) => <code className="ma-ov__code">{r.name}</code>,
    width: 320,
  },
  { id: 'detail', label: detail, cell: (r) => r.detail, width: 340 },
];

const entries: Row[] = [
  { name: '@driif/motiv/materia', detail: 'Every materia component' },
  { name: '@driif/motiv/materia/action-menu', detail: 'ActionMenu, on a primitives library' },
  { name: '@driif/motiv/materia/markdown', detail: 'Markdown and MarkdownEditor' },
  { name: '@driif/motiv/materia/data-table', detail: 'Sortable, resizable data table' },
];

const stylesheets: Row[] = [
  { name: 'styles.css', detail: 'kinetic: tokens, base and components' },
  { name: 'drawn.css', detail: 'drawn: tokens, base and components' },
  { name: 'matrix.css', detail: 'matrix: tokens, base and components' },
  { name: 'comic.css', detail: 'comic: tokens, base, fonts and components' },
  { name: 'materia.css', detail: 'materia: tokens, base, fonts and components' },
  { name: 'tokens.css', detail: 'Only the --motiv-* tokens' },
  { name: 'base.css', detail: 'Only the base element styles' },
];

const tokens = `:root {
  --motiv-color-primary: #12634f;
  --motiv-materia-energy: #21e2ce;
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
  { title: 'Import the stylesheet', code: "import '@driif/motiv/materia.css';" },
  {
    title: 'Use a component',
    code: `import { Button } from '@driif/motiv/materia';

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
        Yes. Override the <code className="ma-ov__code">--motiv-*</code> tokens on any element and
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
  { value: 'materia', label: 'Materia' },
  { value: 'kinetic', label: 'Kinetic' },
  { value: 'drawn', label: 'Drawn' },
  { value: 'matrix', label: 'Matrix' },
  { value: 'comic', label: 'Comic' },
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
  const [look, setLook] = useState('materia');
  const [undo, setUndo] = useState(true);
  const [glow, setGlow] = useState(60);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [detail, setDetail] = useState(false);

  const greeting = `Welcome, ${name.trim() || 'friend'}.`;

  return (
    <div className="ma-app ma-ov">
      <header className="ma-ov__hero">
        <div className="ma-ov__intro">
          <h1 className="ma-ov__title">motiv</h1>
          <p className="ma-ov__tagline">
            React components with plain, themeable CSS — in five styles.
          </p>
          <div className="ma-row">
            {/* biome-ignore lint/a11y/useValidAnchor: a real #start link that scrolls inside the preview frame */}
            <a href="#start" className={buttonClassName({ size: 'lg' })} onClick={toStart}>
              Get started
            </a>
            <a href="./" className={buttonClassName({ variant: 'secondary', size: 'lg' })}>
              Browse components
            </a>
          </div>
        </div>
        <Eclipse className="ma-ov__eclipse" />
        <ul className="ma-ov__stats" aria-label="At a glance">
          {stats.map((s) => (
            <Card as="li" key={s.label} padding="sm">
              <span className="ma-stat__value">{s.value}</span> <Badge>{s.label}</Badge>
              <p className="ma-muted ma-ov__note">{s.note}</p>
            </Card>
          ))}
        </ul>
      </header>

      <Divider ornament />

      <section className="ma-ov__section" aria-labelledby="ov-styles">
        <h2 id="ov-styles" className="ma-ov__heading">
          Five styles, one API
        </h2>
        <ul className="ma-ov__grid">
          {styles.map((s) => (
            <Card
              as="li"
              key={s.id}
              variant={s.id === 'materia' ? 'elevated' : 'outlined'}
              className="ma-ov__style"
            >
              <div className="ma-row ma-spread">
                <h3 className="ma-title">{s.id}</h3>
                {s.id === 'materia' && <Badge tone="success">You are here</Badge>}
              </div>
              <p className="ma-muted">{s.pitch}</p>
              <code className="ma-ov__code">{`import { Button } from '${s.from}'`}</code>
            </Card>
          ))}
        </ul>
      </section>

      <section className="ma-ov__section" aria-labelledby="ov-ships">
        <h2 id="ov-ships" className="ma-ov__heading">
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
                    className="ma-ov__table"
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
                    className="ma-ov__table"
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
                  <div className="ma-ov__stack">
                    <p className="ma-muted">
                      Override <code className="ma-ov__code">--motiv-*</code> tokens, switch themes
                      with <code className="ma-ov__code">data-theme</code> and spacing with{' '}
                      <code className="ma-ov__code">data-density</code>.
                    </p>
                    <pre className="ma-ov__pre">
                      <code>{tokens}</code>
                    </pre>
                  </div>
                ),
              },
            ]}
          />
        </Card>
      </section>

      <section className="ma-ov__section" aria-labelledby="ov-groups">
        <h2 id="ov-groups" className="ma-ov__heading">
          Component groups
        </h2>
        <ul className="ma-ov__grid">
          {groups.map((g) => (
            <Card as="li" key={g.name} padding="sm" className="ma-ov__group">
              <div className="ma-row ma-spread">
                <h3 className="ma-title">{g.name}</h3>
                <Badge tone="warning">{g.items.length}</Badge>
              </div>
              <ul className="ma-ov__tags">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </ul>
      </section>

      <section className="ma-ov__section" aria-labelledby="ov-try">
        <h2 id="ov-try" className="ma-ov__heading">
          Try it
        </h2>
        <Card className="ma-ov__play">
          <div className="ma-ov__controls">
            <TextField label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <Select label="Favourite style" options={looks} value={look} onChange={setLook} />
            <Slider label="Glow" value={glow} onChange={setGlow} />
            <Progress label="Charge" value={glow} />
            <SegmentedControl
              label="Button size"
              options={[...sizes]}
              value={size}
              onChange={(v) => setSize(v as typeof size)}
            />
            <Switch label="Offer an undo" checked={undo} onChange={setUndo} />
            <Checkbox
              label="Add a description"
              checked={detail}
              onChange={(e) => setDetail(e.target.checked)}
            />
          </div>
          <div className="ma-ov__stage">
            <p className="ma-ov__greeting">{greeting}</p>
            <Button
              size={size}
              onClick={() =>
                toast({
                  tone: 'success',
                  title: `${greeting} ${look} at ${glow}% glow.`,
                  description: detail
                    ? 'Every toast is a slab that settles into place.'
                    : undefined,
                  action: undo
                    ? {
                        label: 'Undo',
                        onClick: () => {
                          toast({ title: 'Undone' });
                        },
                      }
                    : undefined,
                })
              }
            >
              Send a toast
            </Button>
          </div>
        </Card>
      </section>

      <section id="start" tabIndex={-1} className="ma-ov__section" aria-labelledby="ov-start">
        <h2 id="ov-start" className="ma-ov__heading">
          Getting started
        </h2>
        <ol className="ma-ov__grid">
          {steps.map((s, i) => (
            <Card as="li" key={s.title} className="ma-ov__step">
              <span className="ma-ov__number" aria-hidden="true">
                {['I', 'II', 'III'][i]}
              </span>
              <h3 className="ma-title">{s.title}</h3>
              <pre className="ma-ov__pre">
                <code>{s.code}</code>
              </pre>
            </Card>
          ))}
        </ol>
      </section>

      <section className="ma-ov__section" aria-labelledby="ov-faq">
        <h2 id="ov-faq" className="ma-ov__heading">
          FAQ
        </h2>
        <div className="ma-ov__faq">
          <p className="ma-muted">What people ask before they install.</p>
          <Accordion items={faq} defaultOpen={['provider']} />
        </div>
      </section>

      <Card as="section" className="ma-ov__cta" aria-labelledby="ov-cta">
        <CardHeader
          className="ma-ov__cta-head"
          titleAs="h2"
          title={<span id="ov-cta">Ready to set your app in stone?</span>}
          description="Thirty-eight categories, five styles, one install."
        />
        <CardBody>
          <Button
            size="lg"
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
