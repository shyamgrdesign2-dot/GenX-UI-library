import { useState } from 'react';
import Select from '../../customComponent/Select';
import MultiSelect from '../../customComponent/MultiSelect';
import NestedSelect from '../../customComponent/NestedSelect';
import { PageHeader, PageContent, DemoCard, Col } from '../DemoCard';

const SPECIALTIES = [
  { value: 'cardio', label: 'Cardiology' },
  { value: 'neuro', label: 'Neurology' },
  { value: 'ortho', label: 'Orthopedics' },
  { value: 'peds', label: 'Pediatrics' },
  { value: 'derm', label: 'Dermatology' },
  { value: 'onco', label: 'Oncology' },
];

const NESTED_OPTIONS = [
  { id: 1, name: 'Dr. Smith', department: { id: 'a', title: 'Cardiology' } },
  { id: 2, name: 'Dr. Jones', department: { id: 'b', title: 'Neurology' } },
  { id: 3, name: 'Dr. Patel', department: { id: 'c', title: 'Orthopedics' } },
];

export default function SelectorsPage() {
  const [selected, setSelected] = useState(null);
  const [multiSelected, setMultiSelected] = useState([]);
  const [multiOpen, setMultiOpen] = useState(false);
  const [nested, setNested] = useState(null);

  return (
    <>
      <PageHeader
        title="Selectors"
        description="Select, MultiSelect with search, and NestedSelect for complex object paths."
      />
      <PageContent>
        <DemoCard title="Select — Basic Dropdown">
          <Col>
            <div className="max-w-xs">
              <p className="text-[10px] text-[#627d98] mb-1">Default</p>
              <Select
                options={SPECIALTIES}
                value={selected}
                onChange={e => setSelected(e.target.value)}
                placeholder="Select specialty..."
                name="specialty"
              />
              {selected && (
                <p className="text-[10px] text-[#627d98] mt-1">
                  Selected: <strong>{selected?.label ?? selected}</strong>
                </p>
              )}
            </div>
            <div className="max-w-xs">
              <p className="text-[10px] text-[#627d98] mb-1">Disabled</p>
              <Select
                options={SPECIALTIES}
                value={null}
                onChange={() => {}}
                placeholder="Disabled..."
                name="dis"
                disabled
              />
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="MultiSelect — Searchable Multi-choice">
          <div className="max-w-xs">
            <MultiSelect
              title="Specialties"
              options={SPECIALTIES}
              value={multiSelected}
              valueKey="value"
              labelKey="label"
              placeholder="Select specialties..."
              name="multi"
              open={multiOpen}
              onToggle={() => setMultiOpen(p => !p)}
              onChange={e => setMultiSelected(e.target.value)}
              onReset={() => setMultiSelected([])}
            />
            {multiSelected.length > 0 && (
              <p className="text-[10px] text-[#627d98] mt-2">
                Selected: <strong>{multiSelected.map(i => i.label ?? i).join(', ')}</strong>
              </p>
            )}
          </div>
        </DemoCard>

        <DemoCard title="NestedSelect — Object Path Lookup">
          <div className="max-w-xs">
            <NestedSelect
              options={NESTED_OPTIONS}
              value={nested}
              onChange={e => setNested(e.target.value)}
              placeholder="Select doctor..."
              name="nested"
              valueKey="id"
              labelKey="name"
            />
            {nested && (
              <p className="text-[10px] text-[#627d98] mt-2">
                Selected: <strong>{JSON.stringify(nested)}</strong>
              </p>
            )}
          </div>
        </DemoCard>
      </PageContent>
    </>
  );
}
