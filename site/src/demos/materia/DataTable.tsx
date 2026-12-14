import { DataTable, type DataTableColumn } from '@driif/motiv/materia/data-table';

type Row = { id: number; specimen: string; origin: string };

const minerals = ['Rose quartz', 'Malachite', 'Obsidian', 'Labradorite'];
const origins = ['Svalbard', 'Ural', 'Iceland', 'Labrador'];
const rows: Row[] = Array.from({ length: 10_000 }, (_, i) => ({
  id: i + 1,
  specimen: minerals[i % minerals.length],
  origin: origins[(i * 3) % origins.length],
}));

const columns: DataTableColumn<Row>[] = [
  { id: 'id', label: 'No.', cell: (row) => row.id, width: 90 },
  { id: 'specimen', label: 'Specimen', cell: (row) => row.specimen },
  { id: 'origin', label: 'Origin', cell: (row) => row.origin, width: 160 },
];

export function DataTableDemo() {
  return (
    <DataTable
      caption="10,000 specimens"
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      maxHeight="20rem"
    />
  );
}
