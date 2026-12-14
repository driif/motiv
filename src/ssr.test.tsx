// @vitest-environment node
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ActionMenu } from './action-menu';
import * as C from './comic';
import * as CA from './comic/action-menu';
import { DataTable as ComicDataTable } from './comic/data-table';
import { Markdown as ComicMarkdown, MarkdownEditor as ComicMarkdownEditor } from './comic/markdown';
import * as D from './drawn';
import {
  Checkbox,
  Button as DrawnButton,
  Card as DrawnCard,
  CardHeader as DrawnCardHeader,
  HoldToConfirmButton,
  IconButton,
  IconButtonGroup,
  InkSplatterButton,
  Link,
  MenuButton,
  Nav,
  NavItem,
  OrbitalThemeToggle,
  Progress,
  RadioGroup,
  SegmentedControl,
  Select,
  Slider,
  Switch,
  Tabs,
  Textarea,
  TextField,
  ThemeToggle,
  Tooltip,
} from './drawn';
import {
  ActionMenu as DrawnActionMenu,
  SplitButton as DrawnSplitButton,
} from './drawn/action-menu';
import { DataTable as DrawnDataTable } from './drawn/data-table';
import { Markdown as DrawnMarkdown, MarkdownEditor as DrawnMarkdownEditor } from './drawn/markdown';
import * as K from './index';
import { Button, Card, CardBody, CardHeader } from './index';
import { Markdown, MarkdownEditor } from './markdown';
import * as Mt from './materia';
import * as MtA from './materia/action-menu';
import { DataTable as MateriaDataTable } from './materia/data-table';
import {
  Markdown as MateriaMarkdown,
  MarkdownEditor as MateriaMarkdownEditor,
} from './materia/markdown';
import * as M from './matrix';
import {
  ActionMenu as MatrixActionMenu,
  SplitButton as MatrixSplitButton,
} from './matrix/action-menu';
import { DataTable as MatrixDataTable } from './matrix/data-table';
import {
  Markdown as MatrixMarkdown,
  MarkdownEditor as MatrixMarkdownEditor,
} from './matrix/markdown';

it('renders Markdown and its editor without a DOM', () => {
  const html = renderToString(
    <>
      <Markdown>{'# Safe\n\n<script>alert(1)</script>'}</Markdown>
      <MarkdownEditor defaultValue="**Draft**" />
      <MarkdownEditor value="*Controlled*" readOnly />
    </>,
  );
  expect(html).toContain('<h1>Safe</h1>');
  expect(html).not.toContain('<script>');
  expect(html).toContain('<strong>Draft</strong>');
  expect(html).toContain('<em>Controlled</em>');
  expect(html).toContain('<textarea');
  expect(html).toContain('Preview');
});

it('renders FileUpload and imports putFile without a DOM or XHR', () => {
  const html = renderToStaticMarkup(<K.FileUpload upload={async () => {}} />);
  expect(html).toContain('type="file"');
  expect(html).toContain('Choose files');
  expect(html).toContain('aria-live="polite"');
  expect(K.putFile).toBeTypeOf('function');
});

it('renders DatePicker with its native type and value and a clear button without a DOM', () => {
  const html = renderToStaticMarkup(
    <K.DatePicker label="Starts" type="datetime-local" defaultValue="2026-10-25T09:30" />,
  );
  expect(html).toContain('type="datetime-local"');
  expect(html).toContain('value="2026-10-25T09:30"');
  expect(html).toContain('type="button"');
  expect(renderToStaticMarkup(<K.DatePicker label="Due date" />)).not.toContain('<button');
});

it('renders Table and TableColumnsMenu with widths and a closed popover without a DOM', () => {
  const columns = [
    { id: 'name', label: 'Name', cell: (row: { name: string }) => row.name },
    { id: 'city', label: 'City', cell: () => 'London', width: 150 },
  ];
  const html = renderToStaticMarkup(
    <>
      <K.TableColumnsMenu columns={columns} hiddenColumns={[]} onHiddenColumnsChange={() => {}} />
      <K.Table
        caption="Documents"
        columns={columns}
        rows={[{ name: 'Ada' }]}
        getRowKey={(row) => row.name}
        columnWidths={{ name: 240 }}
      />
    </>,
  );
  expect(html).toMatch(/popovertarget="([^"]+)".*<fieldset[^>]*id="\1" popover="auto"/i);
  expect(html).toContain('role="region" aria-label="Documents" tabindex="0"');
  expect(html).toContain('<caption class="motiv-visually-hidden">Documents</caption>');
  expect(html).toContain('<col style="width:240px"/><col style="width:150px"/>');
  expect(html).toContain('style="width:390px"');
  expect(html).toContain('aria-valuenow="240"');
  expect(html).toContain('<td class="motiv-table__cell">Ada</td>');
});

describe('server rendering', () => {
  it('keeps Toaster empty and toast calls inert without a DOM', () => {
    const before = renderToStaticMarkup(<K.Toaster />);
    const id = K.toast({
      tone: 'error',
      title: 'Request-specific error',
      action: { label: 'Undo', onClick: () => {} },
    });
    K.dismissToast(id);
    const after = renderToStaticMarkup(<K.Toaster />);
    expect(after).toBe(before);
    expect(after).toContain('role="status"');
    expect(after).toContain('role="alert"');
    expect(after).toContain('aria-label="Notifications"');
    expect(after).not.toContain('<li');
    expect(after).not.toContain('Request-specific error');
    expect(after).not.toContain('Undo');
  });

  it.each([false, true])('renders Dialog without opening a non-modal dialog (open=%s)', (open) => {
    const html = renderToStaticMarkup(
      <K.Dialog open={open} title="Edit question" onClose={() => {}}>
        <p>Body</p>
      </K.Dialog>,
    );
    expect(html).toContain('<dialog');
    expect(html).not.toContain(' open=');
    expect(html).toContain('<p>Body</p>');
    expect(html).toContain('aria-label="Close"');
    expect(html).toMatch(/aria-labelledby="([^"]+)".*?<h2 id="\1"/);
  });

  it.each([false, true])('renders Confirm without opening a non-modal dialog (open=%s)', (open) => {
    const html = renderToStaticMarkup(
      <K.Confirm
        open={open}
        title="Delete project?"
        slug="my-project"
        onConfirm={() => {}}
        onCancel={() => {}}
      >
        <ul>
          <li>3 bindings</li>
        </ul>
      </K.Confirm>,
    );
    expect(html).toContain('<dialog');
    expect(html).not.toContain(' open=');
    expect(html).toContain('Delete project?');
    expect(html).toContain('<ul><li>3 bindings</li></ul>');
    expect(html).toMatch(/aria-labelledby="([^"]+)".*?<h2 id="\1"/);
  });

  it('renders Button and Card without a DOM', () => {
    const html = renderToStaticMarkup(
      <Card>
        <CardHeader title="T" />
        <CardBody>
          <Button loading>Go</Button>
        </CardBody>
      </Card>,
    );
    expect(html).toContain('class="motiv-card motiv-card--elevated motiv-card--p-md"');
    expect(html).toContain('aria-busy="true"');
  });

  it('renders the drawn components without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Link href="https://example.com" external>
          Example
        </Link>
        <TextField label="Email" hint="Hint" />
        <Checkbox label="Subscribe" defaultChecked />
        <RadioGroup
          name="drink"
          legend="Drink"
          options={[{ value: 'tea', label: 'Tea' }]}
          value="tea"
          onChange={() => {}}
        />
      </>,
    );
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toMatch(/aria-describedby="[^"]+-hint"/);
    expect(html).toContain('class="motiv-checkbox"');
    expect(html).toContain('<legend class="motiv-radio-group__legend">Drink</legend>');
  });

  it('renders the drawn round-2 components without a DOM', () => {
    const options = [{ value: 'tea', label: 'Tea' }];
    const html = renderToStaticMarkup(
      <>
        <Tabs
          label="Drinks"
          items={[{ value: 'tea', label: 'Tea', panel: 'Hot' }]}
          value="tea"
          onChange={() => {}}
        />
        <SegmentedControl label="Drink" options={options} value="tea" onChange={() => {}} />
        <Select label="Drink" options={options} value="tea" onChange={() => {}} name="drink" />
      </>,
    );
    expect(html).toContain('role="tablist"');
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('<input type="hidden" name="drink" value="tea"/>');
  });

  it('renders the drawn round-3 components without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <NavItem href="/" icon="⌂" label="Home" active />
        <IconButtonGroup label="Tools">
          <IconButton icon="✎" label="Edit" />
        </IconButtonGroup>
        <MenuButton open onToggle={() => {}} />
        <ThemeToggle dark onToggle={() => {}} />
        <Progress value={40} label="Upload" />
        <Progress label="Preparing" />
      </>,
    );
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('role="group"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('aria-valuenow="40"');
  });

  it('renders the drawn Button and Card without a DOM', () => {
    const html = renderToStaticMarkup(
      <DrawnCard interactive>
        <DrawnCardHeader title="T" />
        <DrawnButton loading>Go</DrawnButton>
      </DrawnCard>,
    );
    expect(html).toContain(
      'class="motiv-card motiv-card--elevated motiv-card--p-md motiv-card--interactive"',
    );
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain('motiv-btn__spinner');
  });

  it('renders the drawn OrbitalThemeToggle without a DOM', () => {
    const html = renderToStaticMarkup(<OrbitalThemeToggle dark onToggle={() => {}} />);
    expect(html).toContain('class="motiv-orbital-toggle motiv-orbital-toggle--dark"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toMatch(/<filter id="(motiv-ink-[^"]+)".*filter:url\(#\1\)/);
  });

  it('renders the drawn Tooltip and effect buttons without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Tooltip content="Note" />
        <InkSplatterButton successLabel="Sent">Send</InkSplatterButton>
        <HoldToConfirmButton onConfirm={() => {}} />
      </>,
    );
    expect(html).toMatch(/aria-describedby="([^"]+)".*role="tooltip" id="\1"/);
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain('aria-live="assertive"');
  });

  it('renders the drawn Switch, Slider and Textarea without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Switch label="Wi-Fi" checked onChange={() => {}} />
        <Slider label="Budget" value={40} onChange={() => {}} marks={[0, 100]} />
        <Textarea label="Message" hint="Hint" />
      </>,
    );
    expect(html).toContain('role="switch"');
    expect(html).toContain('aria-valuetext="40"');
    expect(html).toMatch(/<textarea aria-describedby="[^"]+-hint"/);
  });
  it('renders the kinetic components without a DOM', () => {
    const noop = () => {};
    const options = [
      { value: 'tea', label: 'Tea', hint: 'Hot' },
      { value: 'coffee', label: 'Coffee' },
    ];
    const html = renderToStaticMarkup(
      <>
        <K.MagneticButton>Go</K.MagneticButton>
        <K.MorphSubmitButton onAction={noop} />
        <K.BellButton count={3} />
        <K.NotificationList
          items={[{ id: 'a', title: 'Saved', time: 'now', href: '/a' }]}
          onDismiss={noop}
          onDismissAll={noop}
        />
        <K.BadgeButton count={120} label="Inbox" />
        <K.Badge tone="success" size="md">
          Live
        </K.Badge>
        <K.CopyField value="token" />
        <K.RadialMenu actions={[{ id: 'a', label: 'Add', icon: '+', onSelect: noop }]} />
        <K.IconButtonGroup label="Tools">
          <K.IconButton icon="✎" label="Edit" />
        </K.IconButtonGroup>
        <K.MenuButton open onToggle={noop} />
        <K.ThemeToggle dark onToggle={noop} />
        <K.SegmentedControl label="Drink" options={options} value="tea" onChange={noop} />
        <K.ElasticTabs
          label="Drinks"
          tabs={options}
          value="tea"
          onChange={noop}
          panels={{ tea: 'Hot', coffee: 'Strong' }}
        />
        <K.FilterChips label="Drinks" options={options} value={['tea']} onChange={noop} />
        <K.RadioGroup name="d" legend="Drink" options={options} value="tea" onChange={noop} />
        <K.Stepper label="Guests" value={2} onChange={noop} />
        <K.CommandMenu commands={[{ id: 'n', label: 'New', onSelect: noop }]} hotkey />
        <K.FloatingField label="Email" hint="Hint" />
        <K.OtpInput label="Code" value="12" onChange={noop} />
        <K.ExpandingSearch value="" onChange={noop} suggestions={['Billing']} />
        <K.FrequencySlider label="Volume" value={40} onChange={noop} />
        <K.MomentumSlider label="Budget" value={40} onChange={noop} marks={[0, 100]} />
        <K.LiquidSwitch label="Wi-Fi" checked onChange={noop} />
        <K.Switch label="Wi-Fi" checked onChange={noop} />
        <K.Slider label="Budget" value={40} onChange={noop} />
        <K.SpringCheckbox label="Subscribe" defaultChecked />
        <K.Checkbox label="Subscribe" defaultChecked />
        <K.TextField label="Name" hint="Hint" aria-describedby="err" />
        <K.Progress value={40} label="Upload" />
        <K.Progress label="Preparing" />
        <K.LikeButton liked count={12} onToggle={noop} />
        <K.MuteToggle muted onChange={noop} />
        <K.SlipCard title="T" description="D" note="N" />
        <K.Accordion items={[{ id: 'a', title: 'Q', content: 'A' }]} defaultOpen={['a']} />
        <K.Carousel label="Plans" slides={[{ id: 'a', label: 'A', content: 'Slide' }]} />
        <K.GlideNav label="Main" items={[{ id: 'a', label: 'Home' }]} value="a" onChange={noop} />
        <K.StepProgress
          steps={[
            { id: 'a', label: 'One' },
            { id: 'b', label: 'Two' },
          ]}
          current={1}
        />
        <K.DrillStack
          path={[
            { id: 'r', name: 'root' },
            { id: 'c', name: 'child' },
          ]}
          onNavigate={noop}
        />
        <K.ProgressRing label="Upload" value={40} />
        <K.Odometer value={42} />
      </>,
    );
    expect(html).toContain('role="switch"');
    expect(html).toContain('role="tablist"');
    expect(html).toContain('role="spinbutton"');
    expect(html).toContain('aria-valuenow="40"');
    expect(html).toContain('Ctrl K');
    expect(html).toContain('aria-current="step"');
    expect(html).toMatch(/aria-describedby="err [^"]+-hint"/);
    expect(html).toContain('class="motiv-bar"');
    expect(html).toMatch(/popovertarget="([^"]+)".*?<section id="\1" popover="auto"/i);
    expect(html).toContain(
      '<span class="motiv-status-badge motiv-status-badge--success motiv-status-badge--md">Live</span>',
    );
  });

  it('renders GlideNav links with the static active bar hook', () => {
    const html = renderToStaticMarkup(
      <K.GlideNav
        label="Main"
        items={[{ id: 'a', label: 'Home', href: '/' }]}
        value="a"
        onChange={() => {}}
      />,
    );
    expect(html).toContain('<a href="/" class="motiv-glide-nav__item" aria-current="page">');
    expect(html).not.toContain('data-placed');
  });

  it('exports the generic names as aliases of the flavored components', () => {
    expect(K.Checkbox).toBe(K.SpringCheckbox);
    expect(M.ThemeToggle).toBe(M.GlitchThemeToggle);
    expect(M.MenuButton).toBe(M.SignalBurger);
  });
  it('renders the matrix components without a DOM', () => {
    const noop = () => {};
    const options = [
      { value: 'oidc', label: 'OIDC', code: 'OIDC', hint: 'SSO' },
      { value: 'ldap', label: 'LDAP' },
    ];
    const html = renderToStaticMarkup(
      <>
        <M.Card interactive>
          <M.CardHeader title="T" />
          <M.CardBody>
            <M.Button loading>Go</M.Button>
          </M.CardBody>
          <M.CardFooter />
        </M.Card>
        <M.IconButtonGroup label="Tools">
          <M.IconButton icon="✎" label="Edit" />
        </M.IconButtonGroup>
        <M.TextField label="Email" hint="Hint" />
        <M.Checkbox label="Subscribe" defaultChecked />
        <M.RadioGroup name="d" legend="Drink" options={options} value="oidc" onChange={noop} />
        <M.Progress value={40} label="Upload" />
        <M.Progress label="Preparing" />
        <M.Link href="https://example.com" external>
          Example
        </M.Link>
        <M.GlitchThemeToggle dark onToggle={noop} />
        <M.ScanButton>Scan</M.ScanButton>
        <M.TerminalSelect label="Auth" options={options} value="oidc" onChange={noop} name="a" />
        <M.DecodeSecretField label="Token" value="secret" onChange={noop} />
        <M.SignalBurger open onToggle={noop} />
        <M.MenuButton open={false} onToggle={noop} />
        <M.ThemeToggle dark={false} onToggle={noop} />
        <M.HudTabs
          label="Tabs"
          tabs={options}
          value="ldap"
          onChange={noop}
          panels={{ oidc: 'A' }}
        />
        <M.Switch label="Wi-Fi" checked onChange={noop} />
        <M.Slider label="Budget" value={40} onChange={noop} marks={[0, 100]} />
        <M.Textarea label="Message" hint="Hint" />
        <M.ChevronNav
          label="Main"
          sections={[{ title: 'S', items: [{ id: 'a', label: 'A', expandable: true }] }]}
          value="a"
          onChange={noop}
        />
      </>,
    );
    expect(html).toContain('motiv-matrix-btn__spinner');
    expect(html).toContain('aria-valuenow="40"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('role="combobox"');
    expect(html).toContain('<input type="hidden" name="a" value="oidc"/>');
    expect(html).toContain('type="password"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('TARGET 02 / 02');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('role="switch"');
    expect(html).toContain('aria-valuetext="40"');
    expect(html).toContain('<textarea');
  });

  it('renders Nav and Tabs in all three styles without a DOM', () => {
    const noop = () => {};
    const items = [
      { id: 'a', label: 'Inbox', count: 4 },
      { id: 'b', label: 'Sent' },
    ];
    const tabs = [{ value: 'a', label: 'A', panel: 'Panel A' }];
    const html = renderToStaticMarkup(
      <>
        <K.Nav label="Main" items={items} value="b" onChange={noop} />
        <Nav label="Main" items={items} value="b" onChange={noop} />
        <M.Nav label="Main" items={items} value="b" onChange={noop} />
        <K.Tabs label="T" items={tabs} value="a" onChange={noop} />
        <M.Tabs label="T" items={tabs} value="a" onChange={noop} />
      </>,
    );
    expect(html.match(/aria-current="page"/g)).toHaveLength(3);
    expect(html.match(/role="tablist"/g)).toHaveLength(2);
    expect(html.match(/Panel A/g)).toHaveLength(2);
  });

  it('renders Select and Tooltip in kinetic and matrix without a DOM', () => {
    const noop = () => {};
    const options = [{ value: 'tea', label: 'Tea' }];
    const html = renderToStaticMarkup(
      <>
        <K.Select label="Drink" options={options} value="tea" onChange={noop} name="k" />
        <M.Select label="Drink" options={options} value="" onChange={noop} name="m" />
        <K.Tooltip content="Note" />
        <M.Tooltip content="Note" />
      </>,
    );
    expect(html.match(/role="combobox"/g)).toHaveLength(2);
    expect(html).toContain('<input type="hidden" name="k" value="tea"/>');
    expect(html).toContain('Select…');
    expect(html.match(/aria-describedby="([^"]+)".*?role="tooltip" id="\1"/g)).toHaveLength(2);
  });

  it('renders Accordion, Stepper and Carousel in drawn and matrix without a DOM', () => {
    const noop = () => {};
    const items = [{ id: 'a', title: 'Q', content: 'Answer' }];
    const slides = [{ id: 'a', label: 'A', content: 'Slide' }];
    const html = renderToStaticMarkup(
      <>
        <D.Accordion items={items} defaultOpen={['a']} />
        <M.Accordion items={items} defaultOpen={['a']} />
        <D.Stepper label="Guests" value={2} onChange={noop} />
        <M.Stepper label="Guests" value={2} onChange={noop} />
        <D.Carousel label="Plans" slides={slides} />
        <M.Carousel label="Plans" slides={slides} />
      </>,
    );
    expect(html.match(/aria-expanded="true"/g)).toHaveLength(2);
    expect(html.match(/role="spinbutton"/g)).toHaveLength(2);
    expect(html).toContain('>02</div>');
    expect(html.match(/aria-roledescription="carousel"/g)).toHaveLength(2);
    expect(html).toContain('[01/01]');
  });
  it('renders SegmentedControl, Link and Chips in their new styles without a DOM', () => {
    const noop = () => {};
    const options = [
      { value: 'tea', label: 'Tea', hint: 'Hot' },
      { value: 'coffee', label: 'Coffee' },
    ];
    const html = renderToStaticMarkup(
      <>
        <D.SegmentedControl label="Drink" options={options} value="tea" onChange={noop} />
        <M.SegmentedControl label="Drink" options={options} value="tea" onChange={noop} />
        <K.Link href="https://example.com" external>
          Example
        </K.Link>
        <K.Chips label="Drinks" options={options} value={['tea']} onChange={noop} />
        <D.Chips label="Drinks" options={options} value={['tea']} onChange={noop} />
        <M.Chips label="Drinks" options={options} value={['tea']} onChange={noop} />
      </>,
    );
    expect(html.match(/role="radiogroup"/g)).toHaveLength(2);
    expect(html.match(/data-active="true"/g)).toHaveLength(2);
    expect(html).toContain('class="motiv-underline-link"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(3);
    expect(html.match(/1 of 2 selected/g)).toHaveLength(3);
  });

  it('renders OtpInput and CommandMenu in their new styles without a DOM', () => {
    const noop = () => {};
    const commands = [{ id: 'n', label: 'New', onSelect: noop }];
    const html = renderToStaticMarkup(
      <>
        <D.OtpInput label="Code" value="12" onChange={noop} status="success" />
        <M.OtpInput label="Code" value="12" onChange={noop} status="error" />
        <D.CommandMenu commands={commands} hotkey />
        <M.CommandMenu commands={commands} hotkey />
      </>,
    );
    expect(html).toContain('class="motiv-sketch-otp" data-status="success"');
    expect(html).toContain('class="motiv-matrix-otp" data-status="error"');
    expect(html.match(/autoComplete="one-time-code"/g)).toHaveLength(2);
    expect(html.match(/role="menu"/g)).toHaveLength(2);
    expect(html.match(/Ctrl K/g)).toHaveLength(2);
  });
});

it('renders MultiSelect closed without a DOM and preserves all hidden form values', () => {
  const html = renderToStaticMarkup(
    <K.MultiSelect
      label="Permissions"
      options={[{ value: 'read', label: 'Read' }]}
      value={['read', 'unknown']}
      onChange={() => {}}
      name="permissions"
    />,
  );
  expect(html).toContain('aria-expanded="false"');
  expect(html).not.toContain('aria-expanded="true"');
  expect(html).not.toContain('aria-activedescendant');
  expect(html).toContain('popover="manual" hidden=""');
  expect(html).toContain('aria-multiselectable="true"');
  expect(html).toContain('<input type="hidden" name="permissions" value="read"/>');
  expect(html).toContain('<input type="hidden" name="permissions" value="unknown"/>');
});

it('renders MultiSelect, DatePicker and FileUpload in drawn and matrix without a DOM', () => {
  const noop = () => {};
  const options = [{ value: 'read', label: 'Read' }];
  const html = renderToStaticMarkup(
    <>
      <D.MultiSelect label="Roles" options={options} value={['read']} onChange={noop} name="d" />
      <M.MultiSelect label="Roles" options={options} value={['read']} onChange={noop} name="m" />
      <D.DatePicker label="Due" defaultValue="2026-11-13" />
      <M.DatePicker label="Due" type="datetime-local" defaultValue="2026-11-13T09:30" />
      <D.FileUpload upload={async () => {}} />
      <M.FileUpload upload={async () => {}} />
    </>,
  );
  expect(html.match(/popover="manual" hidden=""/g)).toHaveLength(2);
  expect(html).toContain('<input type="hidden" name="d" value="read"/>');
  expect(html).toContain('<input type="hidden" name="m" value="read"/>');
  expect(html).toContain('value="2026-11-13"');
  expect(html).toContain('type="datetime-local"');
  expect(html.match(/Clear/g)).toHaveLength(2);
  expect(html.match(/type="file"/g)).toHaveLength(2);
  expect(D.putFile).toBe(K.putFile);
  expect(M.putFile).toBe(K.putFile);
});

it('renders Confirm, Toaster, Table and TableColumnsMenu in drawn and matrix without a DOM', () => {
  const noop = () => {};
  const columns = [{ id: 'name', label: 'Name', cell: (row: { name: string }) => row.name }];
  const table = { caption: 'Documents', columns, rows: [{ name: 'Ada' }] };
  const id = D.toast({ title: 'Server-only message' });
  M.dismissToast(id);
  const html = renderToStaticMarkup(
    <>
      <D.Confirm open title="Delete?" slug="d" onConfirm={noop} onCancel={noop} />
      <M.Confirm open title="Delete?" slug="m" onConfirm={noop} onCancel={noop} />
      <D.Toaster />
      <M.Toaster />
      <D.Table {...table} getRowKey={(row) => row.name} columnWidths={{ name: 240 }} />
      <M.Table {...table} getRowKey={(row) => row.name} />
      <D.TableColumnsMenu columns={columns} hiddenColumns={[]} onHiddenColumnsChange={noop} />
      <M.TableColumnsMenu columns={columns} hiddenColumns={[]} onHiddenColumnsChange={noop} />
    </>,
  );
  expect(html.match(/<dialog/g)).toHaveLength(2);
  expect(html).not.toContain(' open=');
  expect(html.match(/<h2 id="/g)).toHaveLength(2);
  expect(html.match(/role="status"/g)).toHaveLength(2);
  expect(html.match(/role="alert"/g)).toHaveLength(2);
  expect(html).not.toContain('<li');
  expect(html).not.toContain('Server-only message');
  expect(html).toContain('<col style="width:240px"/>');
  expect(html).toContain('<col style="width:200px"/>');
  expect(html.match(/<fieldset[^>]*popover="auto"/g)).toHaveLength(2);
  expect(D.toast).toBe(K.toast);
  expect(M.dismissToast).toBe(K.dismissToast);
});

it('renders Splitter without a DOM', () => {
  const html = renderToStaticMarkup(
    <K.Splitter label="Sidebar width" value={256} min={200} max={480} onChange={() => {}} />,
  );
  expect(html).toContain('role="separator"');
  expect(html).toContain('tabindex="0"');
  expect(html).toContain('aria-label="Sidebar width"');
  expect(html).toContain('aria-orientation="vertical"');
  expect(html).toContain('aria-valuenow="256"');
  expect(html).toContain('aria-valuemin="200"');
  expect(html).toContain('aria-valuemax="480"');
  expect(html).not.toContain('data-dragging');
});

it('renders ActionMenu as a closed trigger without a DOM', () => {
  const html = renderToStaticMarkup(
    <ActionMenu label="Export" items={[{ label: 'CSV', onSelect: () => {} }]} />,
  );
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('<span class="motiv-btn__label">Export</span>');
  expect(html).not.toContain('CSV');
});

describe('drawn and matrix parity components', () => {
  const noop = () => {};

  it.each([
    ['drawn', D, 'motiv-sketch'],
    ['matrix', M, 'motiv-matrix'],
  ] as const)(
    'renders %s Badge, Dialog, Splitter and NotificationList without a DOM',
    (_, S, prefix) => {
      const html = renderToStaticMarkup(
        <>
          <S.Badge tone="success">Live</S.Badge>
          <S.Dialog open title="Edit question" onClose={noop}>
            <p>Body</p>
          </S.Dialog>
          <S.Splitter label="Sidebar width" value={256} min={200} max={480} onChange={noop} />
          <S.NotificationList
            items={[{ id: 'a', title: 'T', time: 'now' }]}
            onDismiss={noop}
            onDismissAll={noop}
          />
        </>,
      );
      expect(html).toContain(`class="${prefix}-badge ${prefix}-badge--success"`);
      expect(html).toContain(`class="${prefix}-dialog"`);
      expect(html).not.toContain(' open=');
      expect(html).toMatch(/aria-labelledby="([^"]+)".*?<h2 id="\1"/);
      expect(html).toContain(`${prefix}-splitter--vertical`);
      expect(html).toContain('aria-valuenow="256"');
      expect(html).toContain(`${prefix}-bell`);
      expect(html).toMatch(/popovertarget=/i);
      expect(html).toMatch(/<section[^>]*popover="auto"/);
    },
  );

  it('renders the drawn and matrix theme toggles without dark before hydration', () => {
    const html = renderToStaticMarkup(
      <>
        <D.ThemeToggle onToggle={noop} />
        <D.OrbitalThemeToggle onToggle={noop} />
        <M.GlitchThemeToggle onToggle={noop} />
      </>,
    );
    expect(html).not.toContain('aria-pressed');
    expect(html).not.toContain('motiv-orbital-toggle--dark');
    expect(html).not.toContain('motiv-matrix-glitch--dark');
  });

  it.each([
    ['drawn', DrawnActionMenu, DrawnSplitButton, 'motiv-sketch'],
    ['matrix', MatrixActionMenu, MatrixSplitButton, 'motiv-matrix'],
  ] as const)(
    'renders %s ActionMenu and SplitButton closed without a DOM',
    (_, Menu, Split, prefix) => {
      const items = [{ label: 'CSV', onSelect: noop }];
      const html = renderToStaticMarkup(
        <>
          <Menu label="Export" items={items} />
          <Split onClick={noop} items={items}>
            Save
          </Split>
        </>,
      );
      expect(html.match(/aria-haspopup="menu"/g)).toHaveLength(2);
      expect(html).toContain(`${prefix}-split-button`);
      expect(html).not.toContain('CSV');
    },
  );

  it.each([
    ['drawn', DrawnMarkdown, DrawnMarkdownEditor],
    ['matrix', MatrixMarkdown, MatrixMarkdownEditor],
  ] as const)('renders %s Markdown and MarkdownEditor without a DOM', (_, Md, Editor) => {
    const html = renderToString(
      <>
        <Md>{'# Safe\n\n<script>alert(1)</script>'}</Md>
        <Editor defaultValue="**Draft**" />
      </>,
    );
    expect(html).toContain('<h1>Safe</h1>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('<strong>Draft</strong>');
    expect(html).toContain('<textarea');
  });

  it.each([
    ['drawn', DrawnDataTable, 'motiv-sketch-table'],
    ['matrix', MatrixDataTable, 'motiv-matrix-table'],
  ] as const)('renders %s DataTable without a DOM', (_, Table, block) => {
    const html = renderToStaticMarkup(
      <Table
        caption="Rows"
        rows={[{ id: 1, name: 'A' }]}
        getRowKey={(row) => row.id}
        columns={[{ id: 'name', label: 'Name', cell: (row) => row.name }]}
      />,
    );
    expect(html).toContain(block);
    expect(html).toContain('motiv-data-table');
  });
});

describe('comic components', () => {
  it('renders without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <C.Card interactive>
          <C.CardHeader title="Issue #1" actions={<C.Badge tone="success">New</C.Badge>} />
          <C.CardBody>
            <C.Button loading>Go</C.Button>
          </C.CardBody>
          <C.CardFooter />
        </C.Card>
        <C.IconButtonGroup label="Tools">
          <C.IconButton icon="✎" label="Edit" />
        </C.IconButtonGroup>
        <C.Link href="https://example.com" external>
          Example
        </C.Link>
        <C.Burst aria-label="Half price">-50%</C.Burst>
      </>,
    );
    expect(html).toContain('motiv-comic-btn__spinner');
    expect(html).toContain('motiv-comic-badge--success');
    expect(html).toContain('aria-label="Edit"');
    expect(html).toContain('role="img"');
    expect(html).not.toContain('motiv-comic-pow');
  });
  it('renders comic ThemeToggle, MenuButton, Tooltip, SpeechBubble, ActionMenu and SplitButton', () => {
    const html = renderToStaticMarkup(
      <>
        <C.ThemeToggle onToggle={() => {}} />
        <C.MenuButton open={false} onToggle={() => {}} />
        <C.Tooltip content="Note" />
        <C.SpeechBubble variant="thought">Hmm</C.SpeechBubble>
        <CA.ActionMenu label="Export" items={[{ label: 'CSV', onSelect() {} }]} />
        <CA.SplitButton items={[{ label: 'Copy', onSelect() {} }]}>Save</CA.SplitButton>
      </>,
    );
    expect(html).toContain('motiv-comic-theme-toggle');
    expect(html).not.toContain('aria-pressed');
    expect(html).toContain('motiv-comic-tip__note');
    expect(html).toContain('motiv-comic-bubble--thought');
    expect(html).toContain('motiv-comic-split-button__toggle');
  });

  it('renders the comic form fields and Caption without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <C.TextField label="Name" />
        <C.Textarea label="Message" />
        <C.DatePicker label="Due" defaultValue="2026-10-25" />
        <C.OtpInput label="Code" value="12" onChange={() => {}} />
        <C.FileUpload upload={async () => {}} />
        <C.Caption>Meanwhile…</C.Caption>
      </>,
    );
    expect(html).toContain('motiv-comic-text-field__input');
    expect(html).toContain('motiv-comic-date-picker__clear');
    expect(html).toContain('motiv-comic-caption--gold');
  });

  it('renders comic selection controls without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <C.Select
          label="Delivery"
          options={[{ value: 'w', label: 'Weekly' }]}
          value="w"
          onChange={() => {}}
        />
        <C.MultiSelect
          label="Genres"
          options={[{ value: 'a', label: 'Action' }]}
          value={['a']}
          onChange={() => {}}
        />
        <C.Checkbox label="News" defaultChecked />
        <C.RadioGroup
          name="d"
          legend="Drink"
          options={[{ value: 't', label: 'Tea' }]}
          value="t"
          onChange={() => {}}
        />
        <C.Switch checked onChange={() => {}} label="Sound" />
        <C.Slider value={40} onChange={() => {}} label="Power" marks={[0, 100]} />
        <C.SegmentedControl
          label="Range"
          options={[
            { value: 'a', label: 'A', hint: 'Hint A' },
            { value: 'b', label: 'B' },
          ]}
          value="a"
          onChange={() => {}}
        />
        <C.Chips
          label="Powers"
          options={[{ value: 'f', label: 'Flight' }]}
          value={['f']}
          onChange={() => {}}
        />
        <C.Progress value={62} label="Upload" />
        <C.Stepper label="Lives" value={3} onChange={() => {}} />
      </>,
    );
    expect(html).toContain('motiv-comic-select__trigger');
    expect(html).toContain('motiv-comic-multi-select__chip');
    expect(html).toContain('role="switch"');
    expect(html).toContain('motiv-comic-slider');
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('aria-valuenow="62"');
  });

  it('renders nav, tabs, command menu, toaster and dialogs without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <C.Nav label="Library" items={[{ id: 'a', label: 'Issues', count: 3 }]} value="a" />
        <C.Tabs
          label="Chapters"
          items={[{ value: 'a', label: 'Origin', panel: 'Panel' }]}
          value="a"
          onChange={() => {}}
        />
        <C.CommandMenu commands={[{ id: 'n', label: 'New', onSelect: () => {} }]} hotkey />
        <C.Toaster />
        <C.Dialog open={false} title="Edit" onClose={() => {}} />
        <C.Confirm open={false} title="Delete?" onConfirm={() => {}} onCancel={() => {}} />
      </>,
    );
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('motiv-comic-tabs__tab');
    expect(html).toContain('motiv-comic-toast-stack');
  });

  it('renders accordion, carousel, table, notifications and splitter without a DOM', () => {
    const columns = [{ id: 'id', label: 'No.', cell: (r: { id: number }) => r.id }];
    const html = renderToStaticMarkup(
      <>
        <C.Accordion items={[{ id: 'a', title: 'Q', content: 'A' }]} defaultOpen={['a']} />
        <C.Carousel label="Plans" slides={[{ id: 'a', label: 'A', content: 'A' }]} />
        <C.Table caption="Rows" rows={[{ id: 1 }]} getRowKey={(r) => r.id} columns={columns} />
        <ComicDataTable
          caption="Rows"
          rows={[{ id: 1 }]}
          getRowKey={(r) => r.id}
          columns={columns}
        />
        <C.NotificationList
          items={[{ id: 'n', title: 'Hi', time: 'now' }]}
          onDismiss={() => {}}
          onDismissAll={() => {}}
        />
        <C.Splitter label="Width" value={200} min={100} max={400} onChange={() => {}} />
      </>,
    );
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-roledescription="carousel"');
    expect(html).toContain('motiv-comic-table');
    expect(html).toContain('motiv-data-table');
    expect(html).toContain('motiv-comic-bell');
    expect(html).toContain('role="separator"');
  });

  it('renders TradingCard and the markdown subpath without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <C.TradingCard front="Front" back="Back" />
        <ComicMarkdown>{'> Meanwhile'}</ComicMarkdown>
        <ComicMarkdownEditor defaultValue="# Hi" />
      </>,
    );
    expect(html).toContain('motiv-comic-trading-card__face--back" inert=""');
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('motiv-comic-textarea__label');
  });
});

describe('materia components', () => {
  it('renders actions without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Mt.Card interactive>
          <Mt.CardHeader title="Specimen" actions={<Mt.Badge>New</Mt.Badge>} />
          <Mt.CardBody>
            <Mt.Button loading>Go</Mt.Button>
          </Mt.CardBody>
        </Mt.Card>
        <Mt.IconButton icon="✎" label="Edit" />
        <Mt.ThemeToggle onToggle={() => {}} />
        <Mt.Tooltip content="x" />
        <MtA.SplitButton items={[{ label: 'Copy', onSelect() {} }]}>Save</MtA.SplitButton>
      </>,
    );
    expect(html).toContain('motiv-materia-btn__spinner');
    expect(html).toContain('motiv-materia-badge--neutral');
    expect(html).toContain('motiv-materia-icon-button');
    expect(html).toContain('motiv-materia-theme-toggle__dial');
    expect(html).not.toContain('aria-pressed');
    expect(html).toContain('motiv-materia-tip__note');
    expect(html).toContain('motiv-materia-split-button');
  });

  it('renders the form fields and the markdown subpath without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Mt.TextField label="Name" />
        <Mt.Textarea label="Message" />
        <Mt.DatePicker label="Due" defaultValue="2026-10-25" />
        <Mt.OtpInput label="Code" value="12" onChange={() => {}} />
        <Mt.FileUpload upload={async () => {}} />
        <MateriaMarkdown>{'> Quote'}</MateriaMarkdown>
        <MateriaMarkdownEditor defaultValue="# Hi" />
      </>,
    );
    expect(html).toContain('motiv-materia-text-field__channel');
    expect(html).toContain('motiv-materia-date-picker__clear');
    expect(html).toContain('motiv-materia-otp__box');
    expect(html).toContain('motiv-materia-file-upload__niche');
    expect(html).toContain('motiv-materia-textarea__input');
  });

  it('renders selection controls without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Mt.Select
          label="Instrument"
          options={[{ value: 'r', label: 'Refractor' }]}
          value="r"
          onChange={() => {}}
        />
        <Mt.MultiSelect
          label="Minerals"
          options={[{ value: 'q', label: 'Quartz' }]}
          value={['q']}
          onChange={() => {}}
        />
        <Mt.Checkbox label="Log" defaultChecked />
        <Mt.RadioGroup
          name="s"
          legend="Stone"
          options={[{ value: 'm', label: 'Marble' }]}
          value="m"
          onChange={() => {}}
        />
        <Mt.Switch checked onChange={() => {}} label="Tracking" />
        <Mt.Slider value={40} onChange={() => {}} label="Exposure" marks={[0, 100]} />
        <Mt.SegmentedControl
          label="Window"
          options={[
            { value: 'a', label: 'A', hint: 'Hint A' },
            { value: 'b', label: 'B' },
          ]}
          value="a"
          onChange={() => {}}
        />
        <Mt.Chips
          label="Minerals"
          options={[{ value: 'q', label: 'Quartz' }]}
          value={['q']}
          onChange={() => {}}
        />
        <Mt.RuneScale defaultValue={4} />
        <Mt.Inlay
          gems={[{ id: 'g', label: 'G' }]}
          sockets={[{ id: 's', label: 'S' }]}
          value={{ s: 'g' }}
          onChange={() => {}}
        />
      </>,
    );
    expect(html).toContain('motiv-materia-select__trigger');
    expect(html).toContain('motiv-materia-multi-select__chip');
    expect(html).toContain('motiv-materia-checkbox__box');
    expect(html).toContain('motiv-materia-radio__dot');
    expect(html).toContain('role="switch"');
    expect(html).toContain('motiv-materia-slider__bar');
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('motiv-materia-chips__chip');
    expect(html).toContain('motiv-materia-rune-scale');
    expect(html).toContain('motiv-materia-inlay__crystal--0');
  });

  it('renders navigation and feedback without a DOM', () => {
    const html = renderToStaticMarkup(
      <>
        <Mt.Nav label="Collection" items={[{ id: 'a', label: 'Specimens', count: 3 }]} value="a" />
        <Mt.Tabs
          label="Survey"
          items={[{ value: 'a', label: 'Ice', panel: 'Panel' }]}
          value="a"
          onChange={() => {}}
        />
        <Mt.Stepper label="Cores" value={2} onChange={() => {}} />
        <Mt.CommandMenu commands={[{ id: 'n', label: 'Log', onSelect: () => {} }]} hotkey />
        <Mt.Toaster />
        <Mt.Dialog open={false} title="Edit" onClose={() => {}} />
        <Mt.Confirm open={false} title="Delete?" onConfirm={() => {}} onCancel={() => {}} />
        <Mt.NotificationList
          items={[{ id: 'n', title: 'Hi', time: 'now' }]}
          onDismiss={() => {}}
          onDismissAll={() => {}}
        />
        <Mt.Astrolabe value={40} />
        <Mt.MoonPhases value={40} />
        <Mt.Orrery />
      </>,
    );
    expect(html).toContain('motiv-materia-nav__vein');
    expect(html).toContain('motiv-materia-tabs__tab');
    expect(html).toContain('motiv-materia-stepper__digits');
    expect(html).toContain('motiv-materia-command-menu__launcher');
    expect(html).toContain('motiv-materia-toast-stack');
    expect(html).toContain('motiv-materia-dialog');
    expect(html).toContain('motiv-materia-confirm');
    expect(html).toContain('motiv-materia-bell');
    expect(html).toContain('motiv-materia-astrolabe');
    expect(html).toContain('motiv-materia-moon-phases');
    expect(html).toContain('motiv-materia-orrery');
  });

  it('renders data, layout and drag and drop without a DOM', () => {
    const columns = [{ id: 'id', label: 'No.', cell: (r: { id: number }) => r.id }];
    const html = renderToStaticMarkup(
      <>
        <Mt.Accordion items={[{ id: 'a', title: 'Q', content: 'A' }]} defaultOpen={['a']} />
        <Mt.Carousel label="Plans" slides={[{ id: 'a', label: 'A', content: 'A' }]} />
        <Mt.Table caption="Rows" rows={[{ id: 1 }]} getRowKey={(r) => r.id} columns={columns} />
        <MateriaDataTable
          caption="Rows"
          rows={[{ id: 1 }]}
          getRowKey={(r) => r.id}
          columns={columns}
        />
        <Mt.Splitter label="Width" value={200} min={100} max={400} onChange={() => {}} />
        <Mt.Progress value={40} label="Upload" />
        <Mt.RelicCard beneath="b">a</Mt.RelicCard>
        <Mt.Divider />
        <Mt.Eclipse />
        <Mt.SortableList aria-label="Plan" items={[{ id: 'a', label: 'A' }]} onReorder={() => {}} />
        <Mt.Board columns={[{ id: 'c', title: 'C', items: [] }]} onChange={() => {}} />
      </>,
    );
    expect(html).toContain('motiv-materia-accordion__panel');
    expect(html).toContain('motiv-materia-carousel__dot');
    expect(html).toContain('motiv-materia-table__header');
    expect(html).toContain('motiv-data-table');
    expect(html).toContain('motiv-materia-splitter--vertical');
    expect(html).toContain('motiv-materia-progress__fill');
    expect(html).toContain('motiv-materia-relic-card');
    expect(html).toContain('motiv-materia-divider');
    expect(html).toContain('motiv-materia-eclipse');
    expect(html).toContain('motiv-materia-sortable__handle');
    expect(html).toContain('motiv-materia-board__empty');
  });
});
