import { useState } from 'react';
import Switch from '../../customComponent/Switch';
import Tag from '../../customComponent/Tag';
import Alert from '../../customComponent/Alert';
import TextArea from '../../customComponent/TextArea';
import IconButton from '../../customComponent/IconButton';
import Field from '../../customComponent/Field';
import Input from '../../customComponent/Input';
import Avatar from '../../customComponent/Avatar';
import Icon from '../../customComponent/Icon';
import { PageHeader, PageContent, DemoCard, Row, Col } from '../DemoCard';

export default function PrimitivesPage() {
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [notes, setNotes] = useState('');
  const [filters, setFilters] = useState(['Cardiology', 'Pediatrics']);

  return (
    <>
      <PageHeader
        title="Primitives"
        description="Newly added foundation components: Switch, Tag, Alert, TextArea, IconButton, Avatar, Icon, and the Field wrapper."
      />
      <PageContent>
        <DemoCard title="IconButton — TP toolbar 42×42 (gray icon shell)">
          <Row>
            <IconButton icon="bell" badge={3} ariaLabel="Notifications" />
            <IconButton icon="settings" ariaLabel="Settings" />
            <IconButton icon="search" ariaLabel="Search" />
            <IconButton icon="plus" variant="primary" ariaLabel="Add" />
            <IconButton icon="trash" variant="outline" ariaLabel="Delete" />
            <IconButton icon="edit" variant="ghost" ariaLabel="Edit" />
            <IconButton icon="settings" disabled ariaLabel="Disabled" />
          </Row>
        </DemoCard>

        <DemoCard title="Avatar — initials, photo, default">
          <Row>
            <Avatar name="Shyam Sundar" size={32} />
            <Avatar name="Aanya Sharma" size={42} />
            <Avatar name="Rohan Mehta" size={56} />
            <Avatar size={42} />
            <Avatar
              size={42}
              photo="https://i.pravatar.cc/120?img=12"
              name="Photo example"
            />
          </Row>
        </DemoCard>

        <DemoCard title="Switch — toggle">
          <Col>
            <Switch
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              label="SMS notifications"
              description="Get appointment reminders via SMS"
            />
            <Switch
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              label="Email digest"
              description="Daily summary delivered at 8 AM"
            />
            <Switch checked disabled label="Locked toggle" description="Cannot be changed" />
            <Row>
              <Switch size="sm" checked={true} label="Small" onChange={() => {}} />
              <Switch size="md" checked={true} label="Medium" onChange={() => {}} />
              <Switch size="lg" checked={true} label="Large" onChange={() => {}} />
            </Row>
          </Col>
        </DemoCard>

        <DemoCard title="Tag — variants & filter chips">
          <Col>
            <Row>
              <Tag>Neutral</Tag>
              <Tag variant="blue">Blue</Tag>
              <Tag variant="violet">Violet</Tag>
              <Tag variant="success" icon="check">Active</Tag>
              <Tag variant="warning" icon="alert-circle">Pending</Tag>
              <Tag variant="error" icon="x">Failed</Tag>
              <Tag variant="ai" icon="ai">AI Suggested</Tag>
            </Row>
            <div>
              <p className="text-[10px] text-tpSlate500 mb-2">Filter chips with remove handler:</p>
              <Row>
                {filters.map((f) => (
                  <Tag
                    key={f}
                    variant="blue"
                    onRemove={() => setFilters(filters.filter((x) => x !== f))}
                  >
                    {f}
                  </Tag>
                ))}
                {filters.length === 0 && (
                  <span className="text-[11px] text-tpSlate400 italic">All filters cleared</span>
                )}
              </Row>
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="Alert — contextual banner">
          <Col>
            <Alert tone="info" title="Heads up">
              Your prescription template was auto-saved 2 minutes ago.
            </Alert>
            <Alert tone="success" title="Visit ended">
              Encounter notes synced to the patient record.
            </Alert>
            <Alert tone="warning" title="Drug interaction" onClose={() => {}}>
              Aspirin + Warfarin combination requires INR monitoring.
            </Alert>
            <Alert tone="error" title="Allergy alert">
              Patient has a documented penicillin allergy. Consider an alternative.
            </Alert>
            <Alert tone="ai" title="Dr. Agent">
              Based on the latest vitals, consider scheduling a 6-week follow-up.
            </Alert>
          </Col>
        </DemoCard>

        <DemoCard title="TextArea — multi-line input">
          <div className="max-w-md">
            <Field label="Clinical notes" mandatory helper="Visible to the patient on the printed Rx.">
              <TextArea
                placeholder="Type your notes here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                maxLength={500}
                showCounter
              />
            </Field>
          </div>
        </DemoCard>

        <DemoCard title="Field — Label + Input combo (recommended pattern)">
          <Col>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
              <Field label="Patient Name" mandatory>
                <Input placeholder="e.g. Aanya Sharma" name="patient" onChange={() => {}} />
              </Field>
              <Field label="Phone Number" helper="WhatsApp-compatible numbers preferred.">
                <Input placeholder="+91 98xxxxxxxx" name="phone" onChange={() => {}} />
              </Field>
              <Field label="Email" error="Please enter a valid email address.">
                <Input placeholder="patient@example.com" name="email" onChange={() => {}} />
              </Field>
              <Field label="Patient ID" helper="Auto-generated, read-only.">
                <Input placeholder="" value="P-2026-04421" name="pid" onChange={() => {}} disabled />
              </Field>
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="Icon — in-library SVG set">
          <div className="grid grid-cols-6 sm:grid-cols-8 gap-3">
            {[
              'home', 'dashboard', 'patients', 'calendar', 'prescription', 'lab',
              'pill', 'stethoscope', 'building', 'user', 'chart', 'ai',
              'bell', 'settings', 'search', 'grid', 'plus', 'check',
              'check-circle', 'alert-circle', 'info-circle', 'x', 'trash', 'edit',
              'chevron-down', 'chevron-right', 'sidebar-left', 'arrow-up-square', 'logout',
            ].map((name) => (
              <div
                key={name}
                className="flex flex-col items-center gap-1.5 p-2 rounded-[8px] border border-tpSlate100 hover:border-tpSlate300 transition-colors"
              >
                <Icon name={name} size={22} color="#454551" />
                <span className="text-[9px] text-tpSlate500 font-inter truncate w-full text-center">{name}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 font-inter text-[12px] text-tpSlate500">
            Pass <code className="bg-tpSlate100 px-1.5 py-0.5 rounded text-[11px] text-tpSlate800">filled</code> for the Bulk variant
            (used in selected nav items, badges, alerts).
          </p>
        </DemoCard>
      </PageContent>
    </>
  );
}
