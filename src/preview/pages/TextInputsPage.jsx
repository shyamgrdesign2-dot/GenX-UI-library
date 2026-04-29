import { useState } from 'react';
import Input from '../../customComponent/Input';
import SearchBar from '../../customComponent/SearchBar';
import InputSearch from '../../customComponent/InputSearch';
import OTPInput from '../../customComponent/OTPInput';
import Field from '../../customComponent/Field';
import { PageHeader, PageContent, DemoCard, Col } from '../DemoCard';

const FRUITS = [
  { label: 'Apple' }, { label: 'Banana' }, { label: 'Cherry' },
  { label: 'Date' }, { label: 'Elderberry' }, { label: 'Fig' }, { label: 'Grape' },
];

export default function TextInputsPage() {
  const [inputVal, setInputVal] = useState('');
  const [searchVal, setSearchVal] = useState('');
  const [otp, setOtp] = useState('');
  const [otp4, setOtp4] = useState('');
  const [selected, setSelected] = useState('');
  const [pwd, setPwd] = useState('');

  const fetchSuggestions = async (query) => {
    await new Promise((r) => setTimeout(r, 200));
    return FRUITS.filter((f) => f.label.toLowerCase().includes(query.toLowerCase()));
  };

  return (
    <>
      <PageHeader
        title="Text Inputs"
        description="Input · SearchBar · InputSearch · OTPInput — TP form-control language: h36, radius 8, slate-300 borders, blue focus + shadow ring, slate-100 disabled fill."
      />
      <PageContent>
        <DemoCard title="Input — recommended pattern: Field (Label + Input + helper)">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <Field label="Patient name" mandatory>
              <Input
                placeholder="e.g. Aanya Sharma"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                name="patientName"
              />
            </Field>
            <Field label="Phone number" helper="Used for visit reminders.">
              <Input placeholder="+91 98xxxxxxxx" name="phone" onChange={() => {}} />
            </Field>
            <Field label="Email" error="Enter a valid email address.">
              <Input placeholder="patient@example.com" name="email" onChange={() => {}} />
            </Field>
            <Field label="Patient ID" helper="Auto-generated, read-only.">
              <Input placeholder="" value="P-2026-04421" name="pid" onChange={() => {}} disabled />
            </Field>
          </div>
        </DemoCard>

        <DemoCard title="Input — sizes (sm 32 · md 36 · lg 42)">
          <Col>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Small</p>
              <Input size="sm" placeholder="Small input" name="sm" onChange={() => {}} />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Medium (default)</p>
              <Input size="md" placeholder="Medium input" name="md" onChange={() => {}} />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Large</p>
              <Input size="lg" placeholder="Large input" name="lg" onChange={() => {}} />
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="Input — every state at a glance">
          <Col>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Default</p>
              <Input placeholder="Type something..." value={inputVal} onChange={(e) => setInputVal(e.target.value)} name="default" />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">With value</p>
              <Input value="Aanya Sharma" onChange={() => {}} name="filled" />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Error</p>
              <Input placeholder="Invalid input" value="bad-email" onChange={() => {}} name="err" error />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Disabled</p>
              <Input placeholder="Cannot edit" value="Locked value" onChange={() => {}} name="disabled" disabled />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Force caps (auto-uppercase)</p>
              <Input placeholder="Will become CAPS" value={inputVal} onChange={(e) => setInputVal(e.target.value)} name="caps" forceCaps />
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="SearchBar — sizes">
          <Col>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Small</p>
              <SearchBar size="sm" placeholder="Search..." />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Medium</p>
              <SearchBar size="md" placeholder="Search..." />
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Large</p>
              <SearchBar size="lg" placeholder="Search..." />
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="SearchBar — neutral icon, TP slate borders">
          <Col>
            <div className="max-w-sm">
              <SearchBar
                placeholder="Search patients, prescriptions..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
              />
              {searchVal && (
                <p className="text-[10px] text-tpSlate500 mt-2">Query: <strong>{searchVal}</strong></p>
              )}
            </div>
            <div className="max-w-sm">
              <p className="text-[10px] text-tpSlate500 mb-1">Disabled</p>
              <SearchBar placeholder="Search disabled" disabled />
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="InputSearch — autocomplete with debounced suggestions">
          <div className="max-w-sm">
            <Field label="Type a fruit name" helper="Suggestions appear after 2 characters.">
              <InputSearch
                placeholder="apple, banana..."
                name="fruit"
                fetchSuggestions={fetchSuggestions}
                valueKey="label"
                onSelect={(item) => setSelected(item.label)}
                onChange={() => {}}
              />
            </Field>
            {selected && (
              <p className="text-[10px] text-tpSlate500 mt-2">Selected: <strong>{selected}</strong></p>
            )}
          </div>
        </DemoCard>

        <DemoCard title="OTPInput — TP boxes (42 × 42 · radius 10 · focus ring)">
          <Col>
            <div>
              <p className="text-[10px] text-tpSlate500 mb-2">6-digit OTP</p>
              <OTPInput length={6} onChangeOTP={setOtp} />
              {otp && <p className="text-[10px] text-tpSlate500 mt-2">Value: <strong>{otp}</strong></p>}
            </div>
            <div>
              <p className="text-[10px] text-tpSlate500 mb-2">4-digit PIN</p>
              <OTPInput length={4} onChangeOTP={setOtp4} />
              {otp4 && <p className="text-[10px] text-tpSlate500 mt-2">Value: <strong>{otp4}</strong></p>}
            </div>
            <div>
              <p className="text-[10px] text-tpSlate500 mb-2">Error state</p>
              <OTPInput length={4} onChangeOTP={() => {}} error />
            </div>
            <div>
              <p className="text-[10px] text-tpSlate500 mb-2">Disabled</p>
              <OTPInput length={4} onChangeOTP={() => {}} disabled />
            </div>
          </Col>
        </DemoCard>
      </PageContent>
    </>
  );
}
