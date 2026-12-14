import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chips,
  CommandMenu,
  IconButton,
  MenuButton,
  MoonPhases,
  Nav,
  type NotificationItem,
  NotificationList,
  Progress,
  Table,
  type TableColumn,
  TableColumnsMenu,
  ThemeToggle,
  Toaster,
  toast,
} from '@driif/motiv/materia';
import { useState } from 'react';
import { useTheme } from '../../useTheme';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Station = {
  id: string;
  name: string;
  site: string;
  status: 'online' | 'degraded' | 'offline';
  altitude: number;
  battery: number;
  firmware: string;
};

const stations: Station[] = [
  {
    id: 'aws',
    name: 'Col weather mast',
    site: 'Col',
    status: 'online',
    altitude: 2984,
    battery: 92,
    firmware: 'v3.4.1',
  },
  {
    id: 'gps2',
    name: 'Moraine GPS 2',
    site: 'Moraine',
    status: 'online',
    altitude: 2610,
    battery: 77,
    firmware: 'v2.0.8',
  },
  {
    id: 'relay',
    name: 'Hut relay',
    site: 'Refuge',
    status: 'degraded',
    altitude: 2455,
    battery: 18,
    firmware: 'v1.9.2',
  },
  {
    id: 'cave',
    name: 'Ice cave thermistors',
    site: 'Tongue',
    status: 'online',
    altitude: 2290,
    battery: 64,
    firmware: 'v1.2.0',
  },
  {
    id: 'lake',
    name: 'Proglacial lake gauge',
    site: 'Lake',
    status: 'offline',
    altitude: 2180,
    battery: 0,
    firmware: 'v1.4.8',
  },
  {
    id: 'seis',
    name: 'Firn seismometer',
    site: 'Plateau',
    status: 'online',
    altitude: 3120,
    battery: 81,
    firmware: 'v4.1.0',
  },
  {
    id: 'cam',
    name: 'Terminus time-lapse camera',
    site: 'Tongue',
    status: 'online',
    altitude: 2305,
    battery: 55,
    firmware: 'v2.2.3',
  },
  {
    id: 'snow',
    name: 'Snow pillow',
    site: 'Plateau',
    status: 'degraded',
    altitude: 3080,
    battery: 41,
    firmware: 'v0.9.6',
  },
];

const tone = { online: 'success', degraded: 'warning', offline: 'danger' } as const;

const columns: TableColumn<Station>[] = [
  { id: 'name', label: 'Station', cell: (s) => s.name },
  {
    id: 'status',
    label: 'Status',
    cell: (s) => <Badge tone={tone[s.status]}>{s.status}</Badge>,
    width: 130,
  },
  { id: 'site', label: 'Site', cell: (s) => s.site, width: 110 },
  { id: 'altitude', label: 'Altitude', cell: (s) => `${s.altitude} m`, width: 110 },
  { id: 'battery', label: 'Battery', cell: (s) => (s.battery ? `${s.battery}%` : '—'), width: 100 },
  { id: 'firmware', label: 'Firmware', cell: (s) => s.firmware, width: 110 },
];

const statuses = [
  { value: 'online', label: 'Online' },
  { value: 'degraded', label: 'Degraded' },
  { value: 'offline', label: 'Offline' },
];

const pages = [
  {
    id: 'overview',
    label: 'Overview',
    icon: <Icon d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  },
  { id: 'stations', label: 'Stations', icon: <Icon d="M3 20l6-11 4 6 3-4 5 9z" />, count: 8 },
  {
    id: 'alerts',
    label: 'Alerts',
    icon: <Icon d="M12 3l9 17H3zM12 10v4M12 17v1" />,
    count: 2,
  },
  { id: 'log', label: 'Field log', icon: <Icon d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4" /> },
];

const alerts: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Lake gauge offline',
    text: 'No uplink since 03:10; last level 2.41 m.',
    time: '3 min ago',
    tone: 'danger',
  },
  { id: 'n2', title: 'Hut relay battery at 18%', time: '40 min ago', tone: 'warning' },
  {
    id: 'n3',
    title: 'Snow pit profile uploaded',
    text: 'Pit 7, plateau, 3,080 m.',
    time: '2 h ago',
    tone: 'success',
  },
];

const pageSize = 5;

export function Dashboard() {
  const { dark, toggle } = useTheme();
  const [menu, setMenu] = useState(false);
  const [page, setPage] = useState('overview');
  const [notifications, setNotifications] = useState(alerts);
  const [filter, setFilter] = useState(['online', 'degraded', 'offline']);
  const [hidden, setHidden] = useState(['firmware']);
  const [offset, setOffset] = useState(0);
  const [syncing, setSyncing] = useState(false);

  const visible = stations.filter((s) => filter.includes(s.status));
  const rows = visible.slice(offset, offset + pageSize);

  const sync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      toast({
        tone: 'success',
        title: 'Sync requested',
        description: '8 stations upload at the next satellite pass, 14:20.',
      });
    }, 1200);
  };

  const commands = [
    { id: 'sync', label: 'Sync all stations', shortcut: 'S', onSelect: sync },
    { id: 'stations', label: 'Go to stations', onSelect: () => setPage('stations') },
    { id: 'alerts', label: 'Go to alerts', onSelect: () => setPage('alerts') },
    { id: 'theme', label: dark ? 'Light theme' : 'Dark theme', onSelect: toggle },
    {
      id: 'reboot',
      label: 'Reboot hut relay',
      onSelect: () => toast({ title: 'Reboot sent' }),
      disabled: true,
      disabledReason: 'Field lead only',
    },
  ];

  return (
    <div className="ma-app ma-dash" data-menu={menu}>
      <header className="ma-bar">
        <MenuButton
          className="ma-dash__menu"
          open={menu}
          onToggle={() => setMenu(!menu)}
          aria-controls="dash-nav"
        />
        <strong className="ma-brand">Vallon Field Network</strong>
        <CommandMenu className="ma-dash__search" commands={commands} hotkey size="sm" />
        <NotificationList
          items={notifications}
          onDismiss={(id) => setNotifications(notifications.filter((n) => n.id !== id))}
          onDismissAll={() => setNotifications([])}
        />
        <ThemeToggle dark={dark} onToggle={toggle} />
      </header>

      <Nav
        id="dash-nav"
        className="ma-dash__nav"
        label="Field network"
        items={pages}
        value={page}
        onChange={(id) => {
          setPage(id);
          setMenu(false);
        }}
      />

      <div className="ma-dash__main">
        <div className="ma-row ma-spread">
          <div>
            <h1 className="ma-title">{pages.find((p) => p.id === page)?.label}</h1>
            <p className="ma-muted">Last 24 hours · all sites</p>
          </div>
          <div className="ma-row">
            <span className="ma-muted" aria-hidden="true">
              Night survey 5/8
            </span>
            <MoonPhases value={5} max={8} label="Night survey, 5 of 8 transects" />
            <Button loading={syncing} onClick={sync}>
              Sync stations
            </Button>
          </div>
        </div>

        <section className="ma-stats" aria-label="Key readings">
          <Card padding="sm">
            <div className="ma-stat">
              <span className="ma-muted">Ice velocity</span>
              <p className="ma-stat__value">41 cm/d</p>
              <Badge tone="warning">+6% this week</Badge>
            </div>
          </Card>
          <Card padding="sm">
            <div className="ma-stat">
              <span className="ma-muted">Snow depth, plateau</span>
              <p className="ma-stat__value">1.84 m</p>
              <Badge tone="success">−3 cm</Badge>
            </div>
          </Card>
          <Card padding="sm">
            <div className="ma-stat">
              <span className="ma-muted">Season data</span>
              <p className="ma-stat__value">71%</p>
              <Progress className="ma-stat__meter" value={71} label="Collected" />
            </div>
          </Card>
          <Card padding="sm">
            <div className="ma-stat">
              <span className="ma-muted">Open alerts</span>
              <p className="ma-stat__value">2</p>
              <Badge tone="danger">1 station offline</Badge>
            </div>
          </Card>
        </section>

        <Card as="section" aria-label="Stations">
          <CardHeader
            title="Stations"
            titleAs="h2"
            description={`${visible.length} of ${stations.length} shown`}
            actions={
              <TableColumnsMenu
                columns={columns}
                hiddenColumns={hidden}
                onHiddenColumnsChange={setHidden}
              />
            }
          />
          <CardBody className="ma-dash__table">
            <Chips
              label="Status"
              options={statuses}
              value={filter}
              onChange={(next) => {
                setFilter(next);
                setOffset(0);
              }}
            />
            <Table
              caption="Stations"
              columns={columns.filter((c) => !hidden.includes(c.id))}
              rows={rows}
              getRowKey={(s) => s.id}
            />
            <div className="ma-row ma-spread">
              <span className="ma-muted">
                {visible.length
                  ? `${offset + 1}–${offset + rows.length} of ${visible.length}`
                  : 'No stations match'}
              </span>
              <div className="ma-row">
                <IconButton
                  size="sm"
                  icon={<Icon d="M15 5l-7 7 7 7" />}
                  label="Previous page"
                  disabled={offset === 0}
                  onClick={() => setOffset(offset - pageSize)}
                />
                <IconButton
                  size="sm"
                  icon={<Icon d="M9 5l7 7-7 7" />}
                  label="Next page"
                  disabled={offset + pageSize >= visible.length}
                  onClick={() => setOffset(offset + pageSize)}
                />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <Toaster />
    </div>
  );
}
