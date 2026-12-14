import {
  Accordion,
  Badge,
  Button,
  buttonClassName,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  MagneticButton,
  Odometer,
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
} from '@driif/motiv';
import { type MouseEvent, useState } from 'react';

const styles = [
  {
    id: 'kinetic',
    pitch: 'Clean surfaces with springy, physical motion.',
    entry: '@driif/motiv',
    css: 'styles.css',
  },
  {
    id: 'drawn',
    pitch: 'Hand-inked outlines and sketchy paper texture.',
    entry: '@driif/motiv/drawn',
    css: 'drawn.css',
  },
  {
    id: 'matrix',
    pitch: 'Monospace terminal glow for dense consoles.',
    entry: '@driif/motiv/matrix',
    css: 'matrix.css',
  },
  {
    id: 'comic',
    pitch: 'Bold ink, halftone dots and speech bubbles.',
    entry: '@driif/motiv/comic',
    css: 'comic.css',
  },
  {
    id: 'materia',
    pitch: 'Carved marble by day, ember-lit oak by night.',
    entry: '@driif/motiv/materia',
    css: 'materia.css',
  },
];

type Style = (typeof styles)[number];

const entryColumns: TableColumn<Style>[] = [
  { id: 'style', label: 'Style', cell: (s) => <strong>{s.id}</strong>, width: 100 },
  { id: 'entry', label: 'Main entry', cell: (s) => <code>{s.entry}</code>, width: 190 },
  {
    id: 'subpaths',
    label: 'Subpaths',
    cell: () => (
      <span className="ex-ov__codes">
        {['/action-menu', '/markdown', '/data-table'].map((path) => (
          <code key={path}>{path}</code>
        ))}
      </span>
    ),
    width: 330,
  },
];

const cssFiles = [
  { file: 'styles.css', what: 'Kinetic components, tokens and base' },
  { file: 'drawn.css', what: 'Drawn components, tokens and base' },
  { file: 'matrix.css', what: 'Matrix components, tokens and base' },
  { file: 'comic.css', what: 'Comic components, tokens and base' },
  { file: 'materia.css', what: 'Materia components, tokens, base and fonts' },
  { file: 'tokens.css', what: 'Only the --motiv-* custom properties' },
  { file: 'base.css', what: 'Only the base element styles' },
];

const cssColumns: TableColumn<(typeof cssFiles)[number]>[] = [
  { id: 'file', label: 'File', cell: (f) => <code>@driif/motiv/{f.file}</code>, width: 230 },
  { id: 'what', label: 'Contains', cell: (f) => f.what, width: 300 },
];

const groups = [
  { name: 'Actions', items: 'Button, IconButton, Link, ThemeToggle, ActionMenu, SplitButton' },
  { name: 'Forms', items: 'TextField, Textarea, DatePicker, OtpInput, FileUpload, MarkdownEditor' },
  {
    name: 'Selection',
    items: 'Select, MultiSelect, Checkbox, Radio, Switch, Slider, SegmentedControl, Chips',
  },
  { name: 'Navigation', items: 'Nav, Tabs, MenuButton, Stepper, CommandMenu' },
  {
    name: 'Feedback',
    items: 'Toast, Confirm, Dialog, NotificationList, Badge, Progress, Tooltip',
  },
  { name: 'Data & layout', items: 'Table, Card, Accordion, Carousel, Splitter, Markdown' },
];

const steps = [
  { title: 'Install', code: 'pnpm add @driif/motiv' },
  { title: 'Import the stylesheet', code: "import '@driif/motiv/styles.css';" },
  {
    title: 'Use a component',
    code: "import { Button } from '@driif/motiv';\n\n<Button onClick={save}>Save</Button>",
  },
];

const faq = [
  {
    id: 'provider',
    title: 'Do I need a provider?',
    content: 'No. Every component works on its own, with a default for every prop.',
  },
  {
    id: 'astro',
    title: 'Does it work in Astro islands?',
    content: 'Yes. Components are SSR safe and need nothing mounted above them.',
  },
  {
    id: 'theme',
    title: 'Can I re-theme it?',
    content: 'Yes. Override the --motiv-* tokens on :root or on any subtree.',
  },
  {
    id: 'shake',
    title: 'Is it tree-shakable?',
    content: 'Yes. No module-level side effects; you ship only what you import.',
  },
];

const flavors = styles.map((s) => ({ value: s.id, label: s.id }));

const densities = [
  { value: 'cozy', label: 'Cozy' },
  { value: 'compact', label: 'Compact' },
];

// The preview's <base target="_parent"> would send a bare #start to the parent page.
function toStart(event: MouseEvent) {
  event.preventDefault();
  const start = document.getElementById('start');
  start?.scrollIntoView();
  start?.focus({ preventScroll: true });
}

export function Overview() {
  const [tab, setTab] = useState('entries');
  const [name, setName] = useState('my-app');
  const [flavor, setFlavor] = useState('kinetic');
  const [notify, setNotify] = useState(false);
  const [done, setDone] = useState(60);
  const [density, setDensity] = useState('cozy');
  const [typed, setTyped] = useState(true);

  return (
    <div className="ex-ov">
      <header className="ex-ov__hero">
        <Badge tone="success">React 19 · plain CSS</Badge>
        <h1 className="ex-ov__brand">motiv</h1>
        <p className="ex-ov__tagline">
          React components with plain, themeable CSS — in five styles.
        </p>
        <div className="ex-ov__actions">
          {/* biome-ignore lint/a11y/useValidAnchor: a real #start link that scrolls inside the preview frame */}
          <a className={buttonClassName({ size: 'lg' })} href="#start" onClick={toStart}>
            Get started
          </a>
          <a className={buttonClassName({ size: 'lg', variant: 'outline' })} href="./">
            Browse components
          </a>
        </div>
        <ul className="ex-ov__stats">
          {[
            { value: 38, label: 'categories in every style' },
            { value: 5, label: 'styles' },
            { value: 0, label: 'runtime providers' },
          ].map((stat) => (
            <Card as="li" padding="sm" key={stat.label} className="ex-ov__stat">
              <span className="ex-ov__stat-value">
                <Odometer value={stat.value} aria-hidden="true" />
                <span className="motiv-visually-hidden">{stat.value}</span>
              </span>
              <span className="ex-muted">{stat.label}</span>
            </Card>
          ))}
          <Card as="li" padding="sm" className="ex-ov__stat">
            <span className="ex-ov__stat-value">
              <Badge tone="success">SSR safe</Badge>
            </span>
            <span className="ex-muted">no window access in render</span>
          </Card>
        </ul>
      </header>

      <section className="ex-ov__section" aria-labelledby="ex-ov-styles">
        <h2 id="ex-ov-styles" className="ex-ov__title">
          Five styles, one API
        </h2>
        <ul className="ex-ov__grid">
          {styles.map((s) => (
            <Card
              as="li"
              key={s.id}
              variant={s.id === 'kinetic' ? 'elevated' : 'outlined'}
              className="ex-ov__style"
              data-current={s.id === 'kinetic'}
            >
              <CardHeader
                title={s.id}
                actions={s.id === 'kinetic' && <Badge tone="success">You are here</Badge>}
              />
              <CardBody className="ex-ov__style-body">
                <p className="ex-muted">{s.pitch}</p>
                <code className="ex-ov__import">{`import { Button } from '${s.entry}'`}</code>
              </CardBody>
            </Card>
          ))}
        </ul>
      </section>

      <section className="ex-ov__section" aria-labelledby="ex-ov-ships">
        <h2 id="ex-ov-ships" className="ex-ov__title">
          What ships
        </h2>
        <Tabs
          label="What ships"
          value={tab}
          onChange={setTab}
          items={[
            {
              value: 'entries',
              label: 'Entries',
              panel: (
                <div className="ex-ov__panel">
                  <Table
                    className="ex-ov__table"
                    caption="Entry points per style"
                    columns={entryColumns}
                    rows={styles}
                    getRowKey={(s) => s.id}
                  />
                </div>
              ),
            },
            {
              value: 'css',
              label: 'CSS',
              panel: (
                <div className="ex-ov__panel">
                  <Table
                    className="ex-ov__table"
                    caption="Stylesheets"
                    columns={cssColumns}
                    rows={cssFiles}
                    getRowKey={(f) => f.file}
                  />
                </div>
              ),
            },
            {
              value: 'tokens',
              label: 'Tokens',
              panel: (
                <div className="ex-ov__panel ex-ov__tokens">
                  <pre className="ex-ov__code">
                    <code>{`:root {
  --motiv-color-primary: oklch(0.55 0.15 250);
  --motiv-radius-md: 4px;
  --motiv-font-body: 'Inter', sans-serif;
}`}</code>
                  </pre>
                  <ul className="ex-ov__list">
                    <li>
                      <code>--motiv-*</code> custom properties for color, space, radius, type and
                      motion.
                    </li>
                    <li>
                      <code>data-theme="dark"</code> on <code>&lt;html&gt;</code> switches to the
                      dark palette.
                    </li>
                    <li>
                      <code>data-density="compact"</code> tightens spacing on any subtree.
                    </li>
                  </ul>
                </div>
              ),
            },
          ]}
        />
      </section>

      <section className="ex-ov__section" aria-labelledby="ex-ov-groups">
        <h2 id="ex-ov-groups" className="ex-ov__title">
          Component groups
        </h2>
        <ul className="ex-ov__grid ex-ov__grid--wide">
          {groups.map((group) => {
            const items = group.items.split(', ');
            return (
              <Card as="li" variant="subtle" key={group.name}>
                <CardHeader title={group.name} actions={<Badge>{items.length}</Badge>} />
                <CardBody>
                  <ul className="ex-ov__tags">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            );
          })}
        </ul>
      </section>

      <section className="ex-ov__section" aria-labelledby="ex-ov-try">
        <h2 id="ex-ov-try" className="ex-ov__title">
          Try it
        </h2>
        <Card className="ex-ov__try">
          <div className="ex-form__row">
            <TextField
              label="Project name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Select label="Style" options={flavors} value={flavor} onChange={setFlavor} />
          </div>
          <div className="ex-form__row">
            <Slider label="Progress" value={done} onChange={setDone} format={(v) => `${v}%`} />
            <Progress value={done} label="Shipped" />
          </div>
          <div className="ex-ov__controls">
            <SegmentedControl
              label="Density"
              options={densities}
              value={density}
              onChange={setDensity}
            />
            <Switch checked={notify} onChange={setNotify} label="Notify the team" />
            <Checkbox
              label="TypeScript"
              checked={typed}
              onChange={(event) => setTyped(event.target.checked)}
            />
            <Button
              className="ex-ov__ship"
              onClick={() =>
                toast({
                  tone: 'success',
                  title: `${name || 'Your app'} is ${done}% shipped`,
                  description: `${flavor}, ${density}${typed ? ', TypeScript' : ''}${notify ? ', team notified' : ''}.`,
                })
              }
            >
              Ship it
            </Button>
          </div>
        </Card>
      </section>

      <section id="start" tabIndex={-1} className="ex-ov__section" aria-labelledby="ex-ov-start">
        <h2 id="ex-ov-start" className="ex-ov__title">
          Getting started
        </h2>
        <ol className="ex-ov__steps">
          {steps.map((step, i) => (
            <Card as="li" key={step.title} className="ex-ov__step">
              <CardHeader
                title={step.title}
                actions={<span className="ex-ov__num">{i + 1}</span>}
              />
              <CardBody>
                <pre className="ex-ov__code">
                  <code>{step.code}</code>
                </pre>
              </CardBody>
            </Card>
          ))}
        </ol>
      </section>

      <section className="ex-ov__section" aria-labelledby="ex-ov-faq">
        <h2 id="ex-ov-faq" className="ex-ov__title">
          FAQ
        </h2>
        <Accordion items={faq} defaultOpen={['provider']} headingLevel={3} />
      </section>

      <Card as="section" variant="subtle" className="ex-ov__cta" aria-labelledby="ex-ov-cta">
        <div>
          <h2 id="ex-ov-cta" className="ex-ov__title">
            Ship your next screen with motiv
          </h2>
          <p className="ex-muted">One install, five looks, zero providers.</p>
        </div>
        <MagneticButton
          onClick={() => {
            navigator.clipboard.writeText('pnpm add @driif/motiv').then(
              () => toast({ tone: 'success', title: 'Copied pnpm add @driif/motiv' }),
              () => toast({ tone: 'error', title: 'Could not copy, run pnpm add @driif/motiv' }),
            );
          }}
        >
          Copy install command
        </MagneticButton>
      </Card>
      <Toaster />
    </div>
  );
}
