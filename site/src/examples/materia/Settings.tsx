import {
  Accordion,
  Button,
  Checkbox,
  Confirm,
  DatePicker,
  FileUpload,
  MultiSelect,
  OtpInput,
  RadioGroup,
  RuneScale,
  SegmentedControl,
  Select,
  Slider,
  Switch,
  Tabs,
  Textarea,
  TextField,
  Toaster,
  Tooltip,
  toast,
} from '@driif/motiv/materia';
import { SplitButton } from '@driif/motiv/materia/action-menu';
import { useState } from 'react';

const timezones = [
  { value: 'utc', label: 'UTC', code: 'UTC' },
  { value: 'zurich', label: 'Zurich', code: 'CET', hint: 'UTC+1' },
  { value: 'santiago', label: 'Santiago', code: 'CLT', hint: 'UTC−3' },
  { value: 'honolulu', label: 'Honolulu', code: 'HST', hint: 'UTC−10' },
];

const channels = [
  { value: 'email', label: 'Email' },
  { value: 'slack', label: 'Slack', hint: '#field-ops' },
  { value: 'sms', label: 'SMS', hint: 'Critical only' },
  { value: 'satellite', label: 'Satellite messenger', hint: 'In the field' },
];

const topics = [
  { id: 'weather', label: 'Weather warnings' },
  { id: 'faults', label: 'Station faults' },
  { id: 'digest', label: 'Weekly digest' },
];

const densities = [
  { value: 'compact', label: 'Compact' },
  { value: 'cozy', label: 'Cozy' },
  { value: 'roomy', label: 'Roomy' },
];

const landings = [
  { value: 'overview', label: 'Overview' },
  { value: 'stations', label: 'Stations' },
  { value: 'log', label: 'Field log' },
];

const sessions = [
  { id: 'mac', title: 'MacBook Air · Zurich', content: 'Firefox 141, active now. This device.' },
  {
    id: 'hut',
    title: 'Refuge laptop · Col de Vallon',
    content: 'Last seen 2 days ago over the relay.',
  },
  {
    id: 'pipeline',
    title: 'Ingest pipeline · archive',
    content: 'Token login, last used yesterday at 23:14.',
  },
];

function reach(sensitivity: number) {
  if (sensitivity > 14) return 'Every reading out of range';
  if (sensitivity > 6) return 'Notable changes and faults';
  return 'Emergencies only';
}

export function Settings() {
  const [tab, setTab] = useState('profile');
  const [timezone, setTimezone] = useState('zurich');
  const [away, setAway] = useState('2027-02-14');
  const [avatar, setAvatar] = useState([{ id: 'avatar', name: 'portrait.jpg', size: 48_210 }]);
  const [density, setDensity] = useState('cozy');
  const [landing, setLanding] = useState('overview');
  const [notify, setNotify] = useState(['weather', 'faults']);
  const [via, setVia] = useState(['email', 'satellite']);
  const [sensitivity, setSensitivity] = useState(12);
  const [quiet, setQuiet] = useState(true);
  const [timeout, setTimeoutMinutes] = useState(30);
  const [token, setToken] = useState('vfn_sk_7Qf2LmV9xKa31');
  const [code, setCode] = useState('');
  const [codeStatus, setCodeStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const allTopics = notify.length === topics.length;

  const remove = () => {
    setDeleting(true);
    setTimeout(() => {
      setDeleting(false);
      setConfirming(false);
      toast({
        tone: 'error',
        title: 'Project scheduled for deletion',
        description: 'You have 7 days to undo this.',
      });
    }, 1200);
  };

  const profile = (
    <div className="ma-form">
      <div className="ma-fields">
        <TextField label="Display name" defaultValue="Mira Okafor" />
        <TextField label="Handle" defaultValue="mira" hint="Shown in field log entries." />
      </div>
      <TextField label="Email" labelPosition="above" type="email" defaultValue="mira@example.com" />
      <Textarea
        label="Bio"
        rows={2}
        maxRows={5}
        defaultValue="Glaciologist. Looks after the lake gauge and the snow pillow."
      />
      <div className="ma-fields">
        <Select label="Time zone" options={timezones} value={timezone} onChange={setTimezone} />
        <DatePicker
          label="In the field until"
          value={away}
          onChange={(event) => setAway(event.target.value)}
        />
      </div>
      <FileUpload
        label="Portrait"
        accept="image/*"
        attachedFiles={avatar.map((file) => ({ ...file, onRemove: () => setAvatar([]) }))}
        onUploaded={(file) => setAvatar([{ id: file.name, name: file.name, size: file.size }])}
        upload={(_file, { onProgress }) =>
          new Promise((resolve) => {
            let progress = 0;
            const timer = setInterval(() => {
              progress += 25;
              onProgress(progress);
              if (progress === 100) {
                clearInterval(timer);
                resolve();
              }
            }, 200);
          })
        }
      />
    </div>
  );

  const preferences = (
    <div className="ma-form">
      <div className="ma-group">
        <span className="ma-group__legend" aria-hidden="true">
          Density
        </span>
        <SegmentedControl
          label="Density"
          options={densities}
          value={density}
          onChange={setDensity}
        />
      </div>
      <RadioGroup
        name="landing"
        legend="Open after sign-in"
        options={landings}
        value={landing}
        onChange={setLanding}
      />
      <fieldset className="ma-group">
        <legend className="ma-group__legend">Email me about</legend>
        <Checkbox
          label="Everything"
          checked={allTopics}
          ref={(input) => {
            if (input) input.indeterminate = notify.length > 0 && !allTopics;
          }}
          onChange={() => setNotify(allTopics ? [] : topics.map((t) => t.id))}
        />
        <div className="ma-group__nested">
          {topics.map((topic) => (
            <Checkbox
              key={topic.id}
              label={topic.label}
              checked={notify.includes(topic.id)}
              onChange={(event) =>
                setNotify(
                  event.target.checked
                    ? [...notify, topic.id]
                    : notify.filter((id) => id !== topic.id),
                )
              }
            />
          ))}
        </div>
      </fieldset>
      <MultiSelect label="Alert channels" options={channels} value={via} onChange={setVia} />
      <div className="ma-group">
        <span className="ma-group__legend" aria-hidden="true">
          Alert sensitivity
        </span>
        <RuneScale
          label="Alert sensitivity"
          value={sensitivity}
          onValueChange={setSensitivity}
          valueText={(value, max) => `${value} of ${max}: ${reach(value)}`}
        />
        <p className="ma-muted">{reach(sensitivity)}</p>
      </div>
      <Switch checked={quiet} onChange={setQuiet} label="Quiet hours, 09:00–15:00" />
      <Slider
        label="Sign out after"
        value={timeout}
        onChange={setTimeoutMinutes}
        min={5}
        max={120}
        step={5}
        format={(v) => `${v}m`}
        marks={[5, 60, 120]}
      />
    </div>
  );

  const security = (
    <div className="ma-form">
      <TextField
        label="API token"
        type="password"
        autoComplete="off"
        value={token}
        onChange={(event) => setToken(event.target.value)}
        hint="Rotate it if it ever leaks."
      />
      <OtpInput
        label="Confirm two-factor setup (try 123456)"
        value={code}
        onChange={(next) => {
          setCode(next);
          setCodeStatus('idle');
        }}
        onComplete={(full) => setCodeStatus(full === '123456' ? 'success' : 'error')}
        status={codeStatus}
      />
      <section className="ma-group" aria-labelledby="sessions-heading">
        <h2 id="sessions-heading" className="ma-group__legend">
          Active sessions
          <Tooltip
            content="Sign out a session from its device, or rotate the API token."
            label="About sessions"
          />
        </h2>
        <Accordion items={sessions} defaultOpen={['mac']} />
      </section>
      <section className="ma-danger" aria-labelledby="danger-heading">
        <h2 id="danger-heading" className="ma-group__legend">
          Danger zone
        </h2>
        <p className="ma-muted">Deletes the project, its 8 stations and every field log entry.</p>
        <Button
          variant="danger"
          onClick={() => setConfirming(true)}
          style={{ justifySelf: 'start' }}
        >
          Delete project
        </Button>
      </section>
    </div>
  );

  return (
    <div className="ma-app ma-settings">
      <header className="ma-bar">
        <h1 className="ma-brand">Settings</h1>
        <p className="ma-muted">Mira Okafor · Vallon Field Network</p>
      </header>
      <Tabs
        label="Settings"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'profile', label: 'Profile', panel: profile },
          { value: 'preferences', label: 'Preferences', panel: preferences },
          { value: 'security', label: 'Security', panel: security },
        ]}
      />
      <footer className="ma-row ma-settings__footer">
        <Button variant="ghost" onClick={() => toast({ title: 'Changes discarded' })}>
          Discard
        </Button>
        <SplitButton
          onClick={() => toast({ tone: 'success', title: 'Settings saved' })}
          items={[
            {
              label: 'Save and sign out other sessions',
              onSelect: () =>
                toast({ tone: 'success', title: 'Saved', description: '2 sessions signed out.' }),
            },
            { label: 'Reset to defaults', onSelect: () => toast({ title: 'Defaults restored' }) },
          ]}
        >
          Save changes
        </SplitButton>
      </footer>
      <Confirm
        open={confirming}
        title="Delete project vallon?"
        slug="vallon"
        pending={deleting}
        onCancel={() => setConfirming(false)}
        onConfirm={remove}
      >
        <p>8 stations, 3 tokens and four seasons of field logs go with it.</p>
      </Confirm>
      <Toaster />
    </div>
  );
}
