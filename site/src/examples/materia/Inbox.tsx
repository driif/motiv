import {
  Badge,
  Button,
  Carousel,
  Dialog,
  IconButton,
  Link,
  Splitter,
  TextField,
  ThemeToggle,
  Toaster,
  toast,
} from '@driif/motiv/materia';
import { ActionMenu } from '@driif/motiv/materia/action-menu';
import { Markdown, MarkdownEditor } from '@driif/motiv/materia/markdown';
import { type CSSProperties, useState } from 'react';
import { useTheme } from '../../useTheme';

const more = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="19" cy="12" r="1.6" />
  </svg>
);

type Message = {
  id: string;
  from: string;
  subject: string;
  time: string;
  label?: { text: string; tone: 'success' | 'warning' | 'danger' };
  body: string;
  unread?: boolean;
  slides?: boolean;
};

const initial: Message[] = [
  {
    id: 'm1',
    from: 'Lena Brunner',
    subject: 'Incident: lake gauge offline',
    time: '09:42',
    label: { text: 'incident', tone: 'danger' },
    unread: true,
    body: `## Summary

The proglacial lake gauge stopped reporting at **03:10** after a cold night at −19 °C.

- Detected by the \`uplink-missing\` alert after 30 minutes
- The hut relay still sees the gauge, so the modem is the likely suspect
- No readings are lost; the logger keeps 40 days on its card

> Action item: swap the modem on Thursday's ascent and fit the insulated housing.

\`\`\`sh
vfn station reboot lake --modem-only
\`\`\``,
  },
  {
    id: 'm2',
    from: 'Archive bot',
    subject: 'Mineral catalogue v4.2 is ready to publish',
    time: '08:10',
    label: { text: 'release', tone: 'success' },
    unread: true,
    slides: true,
    body: `## What changed

Three highlights below. Full notes live in the *changelog*.

1. 312 new specimens from the 2026 season
2. Thin-section photos linked to every entry
3. Locality coordinates checked against the new survey`,
  },
  {
    id: 'm3',
    from: 'Tomas Vidal',
    subject: 'Garnet samples, one more idea',
    time: 'Yesterday',
    label: { text: 'review', tone: 'warning' },
    body: `XRF on the **almandine** batch still reads high in iron. I suspect the epoxy: we mounted all twelve in the same pour.

Could we re-polish three of them and measure again? Happy to do it with you tomorrow.`,
  },
  {
    id: 'm4',
    from: 'Ines Moreau',
    subject: 'Refuge handover',
    time: 'Mon',
    body: `Handing the refuge over to you on Friday. Two things to watch:

- the \`hut-relay\` battery drops fast below −15 °C; the spare is under the bench
- the path to the snow pillow has a new crevasse past the second cairn; rope up`,
  },
  {
    id: 'm5',
    from: 'Mira Okafor',
    subject: 'Notes from the planning call',
    time: 'Sun',
    body: `We agreed on **two** goals for the season: digitise the 1970s plate archive and add a second gauge below the lake.`,
  },
];

const highlights = [
  { id: 'specimens', label: 'New specimens', content: <strong>312 specimens from 2026</strong> },
  { id: 'sections', label: 'Thin sections', content: <strong>Thin-section photos, linked</strong> },
  {
    id: 'survey',
    label: 'Survey check',
    content: <strong>Localities match the new survey</strong>,
  },
];

export function Inbox() {
  const { dark, toggle } = useTheme();
  const [messages, setMessages] = useState(initial);
  const [openId, setOpenId] = useState('m1');
  const [listWidth, setListWidth] = useState(320);
  const [compose, setCompose] = useState<{ to: string; subject: string } | null>(null);

  const open = messages.find((m) => m.id === openId);

  const update = (id: string, patch: Partial<Message>) =>
    setMessages((current) => current.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const archive = (message: Message) => {
    const snapshot = messages;
    setMessages(messages.filter((m) => m.id !== message.id));
    toast({
      title: 'Conversation archived',
      description: message.subject,
      action: { label: 'Undo', onClick: () => setMessages(snapshot) },
    });
  };

  return (
    <div className="ma-app ma-inbox">
      <header className="ma-bar">
        <strong className="ma-brand">Field post</strong>
        <Button size="sm" onClick={() => setCompose({ to: '', subject: '' })}>
          Compose
        </Button>
        <ThemeToggle dark={dark} onToggle={toggle} />
      </header>

      <div className="ma-inbox__split" style={{ '--_list': `${listWidth}px` } as CSSProperties}>
        <ul className="ma-inbox__list" aria-label="Messages">
          {messages.map((message) => (
            <li
              key={message.id}
              className="ma-message"
              aria-current={message.id === openId}
              data-unread={message.unread === true}
            >
              <button
                type="button"
                className="ma-message__open"
                onClick={() => {
                  setOpenId(message.id);
                  update(message.id, { unread: false });
                }}
              >
                <span className="ma-message__line">
                  <span className="ma-message__from">{message.from}</span>
                  <span>{message.time}</span>
                </span>
                <span className="ma-message__subject">{message.subject}</span>
              </button>
              <ActionMenu
                trigger={
                  <IconButton size="sm" icon={more} label={`Actions for ${message.subject}`} />
                }
                items={[
                  { label: 'Archive', onSelect: () => archive(message) },
                  {
                    label: message.unread ? 'Mark as read' : 'Mark as unread',
                    onSelect: () => update(message.id, { unread: !message.unread }),
                  },
                  {
                    label: 'Label as',
                    submenu: [
                      {
                        label: 'Review',
                        onSelect: () =>
                          update(message.id, { label: { text: 'review', tone: 'warning' } }),
                      },
                      {
                        label: 'Incident',
                        onSelect: () =>
                          update(message.id, { label: { text: 'incident', tone: 'danger' } }),
                      },
                    ],
                  },
                ]}
              />
            </li>
          ))}
        </ul>
        <Splitter
          className="ma-inbox__splitter"
          label="Message list width"
          aria-valuetext={`${listWidth} pixels`}
          value={listWidth}
          min={240}
          max={520}
          onChange={setListWidth}
          onDoubleClick={() => setListWidth(320)}
        />
        <article className="ma-inbox__pane" aria-label="Reading pane">
          {open ? (
            <>
              <header className="ma-row ma-spread">
                <div>
                  <h1 className="ma-title">{open.subject}</h1>
                  <p className="ma-muted">
                    {open.from} · {open.time}
                  </p>
                </div>
                {open.label && <Badge tone={open.label.tone}>{open.label.text}</Badge>}
              </header>
              <Markdown>{open.body}</Markdown>
              {open.slides && <Carousel label="Catalogue highlights" slides={highlights} />}
              <div className="ma-row ma-spread">
                <Link href="https://github.com/driif/motiv" external>
                  Open in tracker
                </Link>
                <div className="ma-row">
                  <Button variant="outline" size="sm" onClick={() => archive(open)}>
                    Archive
                  </Button>
                  <Button
                    size="sm"
                    onClick={() =>
                      setCompose({ to: 'team@example.com', subject: `Re: ${open.subject}` })
                    }
                  >
                    Reply
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <p className="ma-muted ma-inbox__empty">Pick a conversation.</p>
          )}
        </article>
      </div>

      <Dialog
        open={compose !== null}
        title="New message"
        size="wide"
        onClose={() => setCompose(null)}
      >
        <form
          key={compose?.subject}
          className="ma-compose"
          onSubmit={(event) => {
            event.preventDefault();
            setCompose(null);
            toast({ tone: 'success', title: 'Message sent' });
          }}
        >
          <TextField label="To" type="email" defaultValue={compose?.to} required />
          <TextField label="Subject" defaultValue={compose?.subject} />
          <MarkdownEditor
            label="Message"
            name="body"
            maxRows={10}
            placeholder="Write in Markdown: **bold**, - lists, `code`"
          />
          <div className="ma-row" style={{ justifyContent: 'flex-end' }}>
            <Button type="button" variant="ghost" onClick={() => setCompose(null)}>
              Discard
            </Button>
            <Button type="submit">Send</Button>
          </div>
        </form>
      </Dialog>
      <Toaster />
    </div>
  );
}
