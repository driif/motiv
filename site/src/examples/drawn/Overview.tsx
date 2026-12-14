import {
  Accordion,
  Badge,
  Button,
  buttonClassName,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  InkSplatterButton,
  Progress,
  SegmentedControl,
  Select,
  Slider,
  Switch,
  Table,
  type TableColumn,
  Tabs,
  TextField,
  ThemeToggle,
  Toaster,
  toast,
} from '@driif/motiv/drawn';
import { type MouseEvent, useState } from 'react';
import { useTheme } from '../../useTheme';

const styles = [
  {
    id: 'kinetic',
    entry: '@driif/motiv',
    pitch: 'Clean surfaces, pill buttons and springy motion.',
  },
  { id: 'drawn', entry: '@driif/motiv/drawn', pitch: 'Hand-drawn strokes, wobbly ink and paper.' },
  { id: 'matrix', entry: '@driif/motiv/matrix', pitch: 'Terminal green, monospace and scanlines.' },
  { id: 'comic', entry: '@driif/motiv/comic', pitch: 'Halftone panels, bold outlines and bursts.' },
  {
    id: 'materia',
    entry: '@driif/motiv/materia',
    pitch: 'Carved marble by day, ember-lit oak by night.',
  },
];

type Row = { name: string; what: string };

const columns: TableColumn<Row>[] = [
  { id: 'name', label: 'Name', cell: (row) => <code>{row.name}</code>, width: 300 },
  { id: 'what', label: 'What', cell: (row) => row.what, width: 380 },
];

const entries: Row[] = [
  { name: '@driif/motiv/drawn', what: 'Every drawn component, toasts and helpers' },
  { name: '@driif/motiv/drawn/action-menu', what: 'ActionMenu and SplitButton' },
  { name: '@driif/motiv/drawn/markdown', what: 'Markdown and MarkdownEditor' },
  { name: '@driif/motiv/drawn/data-table', what: 'DataTable' },
];

const stylesheets: Row[] = [
  { name: 'styles.css', what: 'Tokens, base and the kinetic components' },
  { name: 'drawn.css', what: 'Tokens, base and the drawn components' },
  { name: 'matrix.css', what: 'Tokens, base and the matrix components' },
  { name: 'comic.css', what: 'Tokens, base and the comic components' },
  { name: 'materia.css', what: 'Materia components, tokens, base and fonts' },
  { name: 'tokens.css', what: 'Only the --motiv-* tokens, light and dark' },
  { name: 'base.css', what: 'Only the base element styles' },
];

const tokens: Row[] = [
  { name: '--motiv-color-primary', what: 'Brand color; hovers and borders derive from it' },
  { name: '--motiv-radius', what: 'Corner rounding for every surface' },
  { name: '--motiv-font-body', what: 'Body font family' },
  { name: 'data-theme="dark"', what: 'Dark palette on any subtree' },
  { name: 'data-density="compact"', what: 'Tighter spacing on any subtree' },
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
  { title: 'Import the stylesheet', code: "import '@driif/motiv/drawn.css';" },
  {
    title: 'Use a component',
    code: "import { Button } from '@driif/motiv/drawn';\n\n<Button>Hello</Button>",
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
    content: 'Yes. Components are SSR safe and touch the browser only in effects and handlers.',
  },
  {
    id: 'theme',
    title: 'Can I re-theme it?',
    content: 'Yes. Override the --motiv-* tokens on :root or any subtree, in plain CSS.',
  },
  {
    id: 'shake',
    title: 'Is it tree-shakable?',
    content: 'Yes. No module side effects, so you ship only the components you import.',
  },
];

const sizes = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
];

// The preview's <base target="_parent"> would send a bare #start to the parent page.
function toStart(event: MouseEvent) {
  event.preventDefault();
  const start = document.getElementById('start');
  start?.scrollIntoView();
  start?.focus({ preventScroll: true });
}

export function Overview() {
  const { dark, toggle } = useTheme();
  const [tab, setTab] = useState('entries');
  const [name, setName] = useState('Ada');
  const [style, setStyle] = useState('drawn');
  const [compact, setCompact] = useState(false);
  const [ink, setInk] = useState(60);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [undo, setUndo] = useState(true);

  return (
    <div className="ex-drawn ex-over">
      <header className="ex-drawn__bar">
        <strong className="ex-drawn__brand">motiv</strong>
        <Badge>drawn style</Badge>
        <ThemeToggle dark={dark} onToggle={toggle} />
      </header>

      <main className="ex-drawn__main ex-over__main">
        <section className="ex-over__hero" aria-labelledby="ex-over-title">
          <h1 id="ex-over-title" className="ex-over__title">
            motiv
          </h1>
          <p className="ex-over__tagline">
            React components with plain, themeable CSS — in five styles.
          </p>
          <div className="ex-over__actions">
            {/* biome-ignore lint/a11y/useValidAnchor: a real #start link that scrolls inside the preview frame */}
            <a className={buttonClassName({ size: 'lg' })} href="#start" onClick={toStart}>
              Get started
            </a>
            <a className={buttonClassName({ variant: 'secondary', size: 'lg' })} href="./">
              Browse components
            </a>
          </div>
          <ul className="ex-over__stats">
            <Card as="li" padding="sm">
              <p className="ex-over__figure">38</p>
              <p>categories in every style</p>
            </Card>
            <Card as="li" padding="sm">
              <p className="ex-over__figure">5</p>
              <p>styles</p>
            </Card>
            <Card as="li" padding="sm">
              <p className="ex-over__figure">0</p>
              <p>runtime providers</p>
            </Card>
            <Card as="li" padding="sm">
              <p className="ex-over__figure">
                <Badge tone="success" size="md">
                  SSR safe
                </Badge>
              </p>
              <p>no browser globals at import</p>
            </Card>
          </ul>
        </section>

        <section className="ex-over__section" aria-labelledby="ex-over-styles">
          <h2 id="ex-over-styles">Five styles</h2>
          <ul className="ex-over__grid ex-over__styles">
            {styles.map((item) => (
              <Card
                key={item.id}
                as="li"
                variant={item.id === 'drawn' ? 'elevated' : 'outlined'}
                className="ex-over__style"
              >
                <CardHeader
                  title={item.id}
                  actions={item.id === 'drawn' && <Badge tone="success">You are here</Badge>}
                />
                <CardBody>
                  <p>{item.pitch}</p>
                  <pre className="ex-over__code">
                    <code>{`import { Button } from '${item.entry}';`}</code>
                  </pre>
                </CardBody>
              </Card>
            ))}
          </ul>
        </section>

        <section className="ex-over__section" aria-labelledby="ex-over-ships">
          <h2 id="ex-over-ships">What ships</h2>
          <Card>
            <CardBody>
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
                        caption="Entries of the drawn style"
                        columns={columns}
                        rows={entries}
                        getRowKey={(row) => row.name}
                      />
                    ),
                  },
                  {
                    value: 'css',
                    label: 'CSS',
                    panel: (
                      <Table
                        caption="Stylesheets"
                        columns={columns}
                        rows={stylesheets}
                        getRowKey={(row) => row.name}
                      />
                    ),
                  },
                  {
                    value: 'tokens',
                    label: 'Tokens',
                    panel: (
                      <Table
                        caption="Tokens and attributes"
                        columns={columns}
                        rows={tokens}
                        getRowKey={(row) => row.name}
                      />
                    ),
                  },
                ]}
              />
            </CardBody>
          </Card>
        </section>

        <section className="ex-over__section" aria-labelledby="ex-over-groups">
          <h2 id="ex-over-groups">Component groups</h2>
          <Accordion
            headingLevel={3}
            defaultOpen={['Actions']}
            items={groups.map((group) => ({
              id: group.name,
              title: (
                <span className="ex-over__group">
                  {group.name} <Badge>{group.items.length}</Badge>
                </span>
              ),
              content: <p>{group.items.join(', ')}</p>,
            }))}
          />
        </section>

        <section className="ex-over__section" aria-labelledby="ex-over-try">
          <h2 id="ex-over-try">Try it</h2>
          <Card data-density={compact ? 'compact' : undefined}>
            <CardBody className="ex-over__play">
              <TextField
                label="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <Select
                label="Favorite style"
                options={styles.map((item) => ({ value: item.id, label: item.id }))}
                value={style}
                onChange={setStyle}
              />
              <Switch checked={compact} onChange={setCompact} label="Compact density" />
              <Slider
                label="Ink level"
                value={ink}
                onChange={setInk}
                format={(value) => `${value}%`}
              />
              <Progress value={ink} label="Ink in the pen" />
              <SegmentedControl
                label="Button size"
                options={sizes}
                value={size}
                onChange={(next) => setSize(next as typeof size)}
              />
              <Checkbox
                label="Add an undo action"
                checked={undo}
                onChange={(event) => setUndo(event.target.checked)}
              />
              <div>
                <Button
                  size={size}
                  onClick={() => {
                    const before = ink;
                    setInk(100);
                    toast({
                      tone: 'success',
                      title: `Ink refilled, ${name || 'friend'}`,
                      description: `Your ${style} pen is full again.`,
                      action: undo ? { label: 'Undo', onClick: () => setInk(before) } : undefined,
                    });
                  }}
                >
                  Refill the ink
                </Button>
              </div>
            </CardBody>
          </Card>
        </section>

        <section
          id="start"
          tabIndex={-1}
          className="ex-over__section"
          aria-labelledby="ex-over-start"
        >
          <h2 id="ex-over-start">Getting started</h2>
          <ol className="ex-over__grid ex-over__steps">
            {steps.map((step, index) => (
              <Card key={step.title} as="li">
                <CardHeader
                  title={step.title}
                  actions={<span className="ex-over__number">{index + 1}</span>}
                />
                <CardBody>
                  <pre className="ex-over__code">
                    <code>{step.code}</code>
                  </pre>
                </CardBody>
              </Card>
            ))}
          </ol>
        </section>

        <section className="ex-over__section" aria-labelledby="ex-over-faq">
          <h2 id="ex-over-faq">FAQ</h2>
          <Accordion headingLevel={3} items={faq} />
        </section>
      </main>
      <footer className="ex-over__foot">
        <Card as="section" aria-label="Get motiv" className="ex-over__cta">
          <CardHeader
            title="Sketch your next screen"
            titleAs="h2"
            description="One install, five styles, zero providers."
          />
          <CardFooter>
            <InkSplatterButton
              onClick={() =>
                navigator.clipboard.writeText('pnpm add @driif/motiv').then(
                  () => toast({ tone: 'success', title: 'Install command copied' }),
                  () =>
                    toast({ tone: 'error', title: 'Could not copy, run: pnpm add @driif/motiv' }),
                )
              }
            >
              Copy install command
            </InkSplatterButton>
          </CardFooter>
        </Card>
      </footer>
      <Toaster />
    </div>
  );
}
