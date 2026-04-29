import { useState } from 'react';
import Checkbox from '../../customComponent/CheckBox';
import RadioButton from '../../customComponent/RadioButton';
import Label from '../../customComponent/Label';
import { PageHeader, PageContent, DemoCard, Col, Row } from '../DemoCard';

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const BOOL_OPTIONS = [
  { value: true, label: 'Yes' },
  { value: false, label: 'No' },
];

export default function FormControlsPage() {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [gender, setGender] = useState(null);
  const [consent, setConsent] = useState(null);

  return (
    <>
      <PageHeader
        title="Form Controls"
        description="Checkbox, RadioButton groups, and Label with optional mandatory indicator."
      />
      <PageContent>
        <DemoCard title="Checkbox — States">
          <Col>
            <Row>
              <Checkbox checked={checked1} onChange={e => setChecked1(e.target.checked)} />
              <span className="text-[12px] text-[#627d98]">Unchecked → click to toggle</span>
            </Row>
            <Row>
              <Checkbox checked={checked2} onChange={e => setChecked2(e.target.checked)} />
              <span className="text-[12px] text-[#627d98]">Checked by default</span>
            </Row>
            <Row>
              <Checkbox checked={false} onChange={() => {}} disabled />
              <span className="text-[12px] text-[#627d98]">Disabled</span>
            </Row>
            <Row>
              <Checkbox checked={true} onChange={() => {}} disabled />
              <span className="text-[12px] text-[#627d98]">Disabled + Checked</span>
            </Row>
          </Col>
        </DemoCard>

        <DemoCard title="RadioButton — Single Choice">
          <Col>
            <div>
              <p className="text-[10px] text-[#627d98] mb-2">Gender</p>
              <RadioButton
                options={GENDER_OPTIONS}
                value={gender}
                name="gender"
                onChange={e => setGender(e.target.value)}
              />
              {gender && (
                <p className="text-[10px] text-[#627d98] mt-1">
                  Selected: <strong>{gender?.label ?? String(gender)}</strong>
                </p>
              )}
            </div>
            <div>
              <p className="text-[10px] text-[#627d98] mb-2">Boolean (Yes / No)</p>
              <RadioButton
                options={BOOL_OPTIONS}
                value={consent}
                name="consent"
                onChange={e => setConsent(e.target.value)}
              />
            </div>
            <div>
              <p className="text-[10px] text-[#627d98] mb-2">Disabled</p>
              <RadioButton
                options={GENDER_OPTIONS}
                value={{ value: 'male', label: 'Male' }}
                name="dis"
                onChange={() => {}}
                disabled
              />
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="Label — Text Labels">
          <Col>
            <Label value="Patient Name" />
            <Label value="Date of Birth" mandatory />
            <Label value="Notes (optional)" />
            <div className="mt-2 p-3 bg-[#F9FAFB] rounded-lg border border-dashed border-gray-200">
              <p className="text-[10px] text-[#627d98] mb-3">In context with an input:</p>
              <div className="flex flex-col gap-1 max-w-xs">
                <Label value="Full Name" mandatory />
                <input
                  type="text"
                  placeholder="Enter full name..."
                  className="w-full rounded-md py-[0.2rem] px-2 text-sm border border-[#c4c4c4] bg-white focus:border-primary focus:outline-none placeholder:text-[10px] placeholder:text-[#737791]"
                />
              </div>
            </div>
          </Col>
        </DemoCard>
      </PageContent>
    </>
  );
}
