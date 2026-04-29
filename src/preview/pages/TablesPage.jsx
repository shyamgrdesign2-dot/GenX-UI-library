import { useState } from 'react';
import Table, { StatusBadge } from '../../customComponent/Table';
import { PageHeader, PageContent, DemoCard, Col } from '../DemoCard';

const COLUMNS = [
  { header: 'Name', accessor: 'name' },
  { header: 'Department', accessor: 'dept' },
  { header: 'Age', accessor: 'age' },
  {
    header: 'Status',
    accessor: 'status',
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const DATA = [
  { name: 'Dr. Anika Sharma', dept: 'Cardiology', age: 42, status: 'Active' },
  { name: 'Dr. Rohan Mehta', dept: 'Neurology', age: 38, status: 'Inactive' },
  { name: 'Dr. Priya Iyer', dept: 'Orthopedics', age: 45, status: 'Active' },
  { name: 'Dr. Vikram Nair', dept: 'Pediatrics', age: 51, status: 'Active' },
  { name: 'Dr. Neha Joshi', dept: 'Dermatology', age: 34, status: 'Inactive' },
];

export default function TablesPage() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <PageHeader
        title="Tables"
        description="Flexible Table with status badges, action dropdowns, and a loading state."
      />
      <PageContent>
        <DemoCard title="Table — With Data">
          <Table columns={COLUMNS} data={DATA} />
        </DemoCard>

        <DemoCard title="Table — Loading State">
          <div className="mb-3">
            <button
              onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 2000);
              }}
              className="text-[11px] text-primary underline cursor-pointer"
            >
              {loading ? 'Loading...' : 'Click to simulate loading'}
            </button>
          </div>
          <Table columns={COLUMNS} data={DATA} loading={loading} />
        </DemoCard>

        <DemoCard title="Table — Empty State">
          <Table columns={COLUMNS} data={[]} />
        </DemoCard>

        <DemoCard title="StatusBadge — Standalone">
          <div className="flex gap-3 flex-wrap">
            <StatusBadge status="Active" />
            <StatusBadge status="Inactive" />
            <StatusBadge status="Yes" />
            <StatusBadge status="No" />
            <StatusBadge status="True" />
          </div>
        </DemoCard>
      </PageContent>
    </>
  );
}
