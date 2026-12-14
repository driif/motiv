import { Checkbox, Table, type TableColumn, TableColumnsMenu } from '@driif/motiv/materia';
import { useState } from 'react';

type Specimen = { id: number; name: string; origin: string; drawer: string; logged: string };

const specimens: Specimen[] = [
  { id: 1, name: 'Rose quartz', origin: 'Svalbard', drawer: 'A-12', logged: '2026-10-02' },
  { id: 2, name: 'Malachite', origin: 'Ural', drawer: 'C-04', logged: '2026-10-09' },
  { id: 3, name: 'Obsidian', origin: 'Iceland', drawer: 'B-31', logged: '2026-10-14' },
  { id: 4, name: 'Labradorite', origin: 'Labrador', drawer: 'A-07', logged: '2026-10-21' },
];

export function TableDemo() {
  const [hidden, setHidden] = useState(['drawer']);
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState([2]);
  const toggle = (id: number) =>
    setSelected(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);

  const columns: TableColumn<Specimen>[] = [
    {
      id: 'select',
      label: 'Selected',
      width: 64,
      cell: (row) => (
        <Checkbox
          label={<span className="motiv-visually-hidden">Select {row.name}</span>}
          checked={selected.includes(row.id)}
          onChange={() => toggle(row.id)}
        />
      ),
    },
    { id: 'name', label: 'Specimen', cell: (row) => row.name },
    { id: 'origin', label: 'Origin', cell: (row) => row.origin, width: 140 },
    { id: 'drawer', label: 'Drawer', cell: (row) => row.drawer, width: 110 },
    { id: 'logged', label: 'Logged', cell: (row) => row.logged, width: 140 },
  ];

  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%', minHeight: '22rem' }}>
      <TableColumnsMenu
        columns={columns}
        hiddenColumns={hidden}
        onHiddenColumnsChange={setHidden}
        style={{ justifySelf: 'end' }}
      />
      <Table
        caption="Specimens"
        columns={columns.filter((column) => !hidden.includes(column.id))}
        rows={specimens}
        getRowKey={(row) => row.id}
        columnWidths={widths}
        onColumnWidthsChange={setWidths}
      />
    </div>
  );
}
