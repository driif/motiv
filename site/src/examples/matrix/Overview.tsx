import {
  Accordion,
  Badge,
  Button,
  buttonClassName,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Progress,
  ScanButton,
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
} from '@driif/motiv/matrix';
import { type MouseEvent, useState } from 'react';

const style = 'matrix';

const stats = [
  { value: '38', label: 'categories', note: 'in every style' },
  { value: '5', label: 'styles', note: 'one API' },
  { value: '0', label: 'runtime providers', note: 'drop in anywhere' },
  { value: 'SSR', label: 'safe', note: 'Astro and React' },
];

const styles = [
  {
    id: 'kinetic',
    entry: '@driif/motiv',
    pitch: 'Clean surfaces, pill buttons and springy motion. The default.',
  },
  {
    id: 'drawn',
    entry: '@driif/motiv/drawn',
    pitch: 'Pencil outlines that boil and hatch, straight from a sketchbook.',
  },
  {
    id: 'matrix',
    entry: '@driif/motiv/matrix',
    pitch: 'Terminal green, scanlines and text that decodes into place.',
  },
  {
    id: 'comic',
    entry: '@driif/motiv/comic',
    pitch: 'Ink outlines, halftone dots and a POW! on every click.',
  },
  {
    id: 'materia',
    entry: '@driif/motiv/materia',
    pitch: 'Carved marble by day, ember-lit oak by night.',
  },
];

type Row = { name: string; note: string };

const columns: TableColumn<Row>[] = [
  { id: 'name', label: 'Name', cell: (row) => <code>{row.name}</code>, width: 260 },
  { id: 'note', label: 'Brings', cell: (row) => row.note, width: 420 },
];

const entries: Row[] = [
  { name: '@driif/motiv/matrix', note: 'Every matrix component, toasts, helpers' },
  { name: '/matrix/action-menu', note: 'ActionMenu and SplitButton' },
  { name: '/matrix/markdown', note: 'Markdown and MarkdownEditor' },
  { name: '/matrix/data-table', note: 'DataTable on TanStack Table' },
];

const stylesheets: Row[] = [
  { name: 'styles.css', note: 'kinetic: tokens, base and components' },
  { name: 'drawn.css', note: 'drawn: tokens, base, components and fonts' },
  { name: 'matrix.css', note: 'matrix: tokens, base and components' },
  { name: 'comic.css', note: 'comic: tokens, base, components and fonts' },
  { name: 'materia.css', note: 'Materia components, tokens, base and fonts' },
  { name: 'tokens.css', note: 'Only the --motiv-* custom properties' },
  { name: 'base.css', note: 'Only the base element styles' },
];

const tokens: Row[] = [
  { name: '--motiv-color-primary', note: 'Accent for buttons, focus and selection' },
  { name: '--motiv-radius', note: 'Corner radius every component derives from' },
  { name: '--motiv-font-body', note: 'Body and field font' },
  { name: 'data-theme="dark"', note: 'Dark palette for any subtree' },
  { name: 'data-density="compact"', note: 'Shorter rows and controls' },
];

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
  { title: 'Import the stylesheet', code: "import '@driif/motiv/matrix.css';" },
  {
    title: 'Use a component',
    code: "import { Button } from '@driif/motiv/matrix';\n\nexport function App() {\n  return <Button>Deploy</Button>;\n}",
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
    content: 'Yes. Components render on the server and hydrate alone in any island.',
  },
  {
    id: 'theme',
    title: 'Can I re-theme it?',
    content: 'Yes. Override the --motiv-* tokens on :root or any subtree, in plain CSS.',
  },
  {
    id: 'shake',
    title: 'Is it tree-shakable?',
    content: 'Yes. No side effects at import, and heavy parts live behind subpath entries.',
  },
];

const densities = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
];

const install = 'pnpm add @driif/motiv';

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
  const [pick, setPick] = useState(style);
  const [dark, setDark] = useState(true);
  const [used, setUsed] = useState(24);
  const [density, setDensity] = useState('comfortable');
  const [dataTable, setDataTable] = useState(false);

  const entry = styles.find((s) => s.id === pick)?.entry;

  const table = (caption: string, rows: Row[]) => (
    <Table caption={caption} columns={columns} rows={rows} getRowKey={(row) => row.name} />
  );

  return (
    <div className="mx-app mx-over">
      <header className="mx-over__hero">
        <p className="mx-over__prompt">~/motiv $ cat README</p>
        <h1 className="mx-over__title">motiv</h1>
        <p className="mx-over__tagline">
          React components with plain, themeable CSS — in five styles.
        </p>
        <div className="mx-row">
          {/* biome-ignore lint/a11y/useValidAnchor: a real #start link that also scrolls inside the preview frame */}
          <a className={buttonClassName({ size: 'lg' })} href="#start" onClick={toStart}>
            Get started
          </a>
          <a className={buttonClassName({ variant: 'secondary', size: 'lg' })} href="./">
            Browse components
          </a>
        </div>
        <ul className="mx-stats mx-over__stats" aria-label="At a glance">
          {stats.map((stat) => (
            <Card as="li" padding="sm" key={stat.label}>
              <div className="mx-stat">
                <p className="mx-stat__value">{stat.value}</p>
                <span>{stat.label}</span>
                <Badge>{stat.note}</Badge>
              </div>
            </Card>
          ))}
        </ul>
      </header>

      <section className="mx-over__section" aria-labelledby="styles-title">
        <h2 id="styles-title" className="mx-over__heading">
          Five styles
        </h2>
        <ul className="mx-over__grid mx-over__grid--wide">
          {styles.map((s) => (
            <Card as="li" key={s.id} variant={s.id === style ? 'elevated' : 'outlined'}>
              <CardHeader
                title={s.id}
                description={s.pitch}
                actions={s.id === style && <Badge tone="success">You are here</Badge>}
              />
              <CardBody>
                <pre className="mx-code">
                  <code>{`import { Button } from '${s.entry}'`}</code>
                </pre>
              </CardBody>
            </Card>
          ))}
        </ul>
      </section>

      <section className="mx-over__section" aria-labelledby="ships-title">
        <h2 id="ships-title" className="mx-over__heading">
          What ships
        </h2>
        <Tabs
          label="What ships"
          value={tab}
          onChange={setTab}
          items={[
            { value: 'entries', label: 'Entries', panel: table('Entry points', entries) },
            { value: 'css', label: 'CSS', panel: table('Stylesheets', stylesheets) },
            { value: 'tokens', label: 'Tokens', panel: table('Tokens and attributes', tokens) },
          ]}
        />
      </section>

      <section className="mx-over__section" aria-labelledby="groups-title">
        <h2 id="groups-title" className="mx-over__heading">
          Component groups
        </h2>
        <ul className="mx-over__grid">
          {groups.map((group) => (
            <Card as="li" key={group.name} variant="outlined">
              <CardHeader title={group.name} actions={<Badge>{group.items.length}</Badge>} />
              <CardBody>
                <p className="mx-muted">{group.items.join(' · ')}</p>
              </CardBody>
            </Card>
          ))}
        </ul>
      </section>

      <section className="mx-over__section" aria-labelledby="try-title">
        <h2 id="try-title" className="mx-over__heading">
          Try it
        </h2>
        <Card>
          <div className="mx-over__play">
            <div className="mx-over__controls">
              <TextField
                label="Project name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Select
                label="Style"
                options={styles.map((s) => ({ value: s.id, label: s.id }))}
                value={pick}
                onChange={setPick}
              />
              <SegmentedControl
                label="Density"
                options={densities}
                value={density}
                onChange={setDensity}
              />
              <Switch checked={dark} onChange={setDark} label="Dark theme" />
              <Checkbox
                label="Add the data table subpath"
                checked={dataTable}
                onChange={(e) => setDataTable(e.target.checked)}
              />
              <Slider
                label="Components used"
                value={used}
                onChange={setUsed}
                min={0}
                max={38}
                marks={[0, 19, 38]}
              />
              <Progress label="Of the catalog" value={Math.round((used / 38) * 100)} />
            </div>
            <div className="mx-over__out">
              <pre className="mx-code">
                <code>
                  {`// ${name || 'my-app'}\nimport { Button } from '${entry}';${
                    dataTable ? `\nimport { DataTable } from '${entry}/data-table';` : ''
                  }\n\n<html data-theme="${dark ? 'dark' : 'light'}"${
                    density === 'compact' ? ' data-density="compact"' : ''
                  }>`}
                </code>
              </pre>
              <Button
                onClick={() =>
                  toast({
                    tone: 'success',
                    title: `${name || 'my-app'} is ready`,
                    description: `${used} components in ${pick}, ${density}, ${dark ? 'dark' : 'light'}.`,
                  })
                }
              >
                Build it
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section id="start" tabIndex={-1} className="mx-over__section" aria-labelledby="start-title">
        <h2 id="start-title" className="mx-over__heading">
          Getting started
        </h2>
        <ol className="mx-over__steps">
          {steps.map((step, index) => (
            <Card as="li" key={step.title} variant="outlined">
              <CardHeader title={step.title} description={`Step 0${index + 1}`} />
              <CardBody>
                <pre className="mx-code">
                  <code>{step.code}</code>
                </pre>
              </CardBody>
            </Card>
          ))}
        </ol>
      </section>

      <section className="mx-over__section" aria-labelledby="faq-title">
        <h2 id="faq-title" className="mx-over__heading">
          FAQ
        </h2>
        <Accordion items={faq} headingLevel={3} />
      </section>

      <Card className="mx-over__cta">
        <CardHeader
          title="Ready to jack in?"
          titleAs="h2"
          description="One install, one stylesheet, no provider."
        />
        <CardBody className="mx-row">
          <pre className="mx-code">
            <code>{install}</code>
          </pre>
          <ScanButton
            onClick={() =>
              navigator.clipboard.writeText(install).then(
                () => toast({ tone: 'success', title: 'Copied', description: install }),
                () => toast({ tone: 'error', title: 'Copy failed', description: install }),
              )
            }
          >
            Copy install
          </ScanButton>
        </CardBody>
      </Card>
      <Toaster />
    </div>
  );
}
