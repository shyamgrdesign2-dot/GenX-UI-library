import { useState } from 'react';
import Icon from '../../customComponent/Icon';
import { PageHeader, PageContent, DemoCard } from '../DemoCard';

/* ── Typography ─────────────────────────────────────────────────────────── */
const TYPE_SCALE = [
  { label: 'H1 — Mulish Bold 32', family: 'Mulish', weight: 700, size: 32, lh: 40, sample: 'Patient Overview' },
  { label: 'H2 — Mulish Bold 24', family: 'Mulish', weight: 700, size: 24, lh: 32, sample: 'Prescription Details' },
  { label: 'H3 — Mulish Bold 20', family: 'Mulish', weight: 700, size: 20, lh: 28, sample: 'Vitals & Measurements' },
  { label: 'H4 — Mulish SemiBold 18', family: 'Mulish', weight: 600, size: 18, lh: 26, sample: 'Lab Reports' },
  { label: 'H5 — Mulish SemiBold 16', family: 'Mulish', weight: 600, size: 16, lh: 24, sample: 'Visit Summary' },
  { label: 'H6 — Mulish SemiBold 14', family: 'Mulish', weight: 600, size: 14, lh: 20, sample: 'Section Heading' },
];

const BODY_SCALE = [
  { label: 'Body LG — Inter Regular 16', family: 'Inter', weight: 400, size: 16, lh: 24, sample: 'The patient reported mild discomfort.' },
  { label: 'Body Base — Inter Regular 14', family: 'Inter', weight: 400, size: 14, lh: 20, sample: 'Prescribed twice daily after meals for 7 days.' },
  { label: 'Body SM — Inter Regular 13', family: 'Inter', weight: 400, size: 13, lh: 18, sample: 'Next follow-up scheduled for Monday morning.' },
  { label: 'Body XS — Inter Regular 12', family: 'Inter', weight: 400, size: 12, lh: 16, sample: 'Auto-generated · read-only field' },
  { label: 'Label — Inter Medium 13', family: 'Inter', weight: 500, size: 13, lh: 16, sample: 'Patient Name' },
  { label: 'Caption — Inter Regular 11', family: 'Inter', weight: 400, size: 11, lh: 14, sample: 'Last updated 2 min ago' },
  { label: 'Overline — Inter SemiBold 10 uppercase', family: 'Inter', weight: 600, size: 10, lh: 14, sample: 'SECTION LABEL', uppercase: true, tracking: '0.08em' },
];

/* ── Colour palette ─────────────────────────────────────────────────────── */
const SCALES = [
  {
    name: 'Blue — Primary',
    steps: [
      { step: '50', hex: '#EEEEFF' },
      { step: '100', hex: '#D8D8FA' },
      { step: '200', hex: '#B8B7F5' },
      { step: '300', hex: '#9796EE' },
      { step: '400', hex: '#7574E5' },
      { step: '500', hex: '#4B4AD5', primary: true },
      { step: '600', hex: '#3C3BB5' },
      { step: '700', hex: '#2E2D96' },
      { step: '800', hex: '#201F70' },
      { step: '900', hex: '#141350' },
    ],
  },
  {
    name: 'Violet — Secondary',
    steps: [
      { step: '50', hex: '#FAF5FE' },
      { step: '100', hex: '#EDDFF7' },
      { step: '200', hex: '#DEC0F0' },
      { step: '300', hex: '#C99AE6' },
      { step: '400', hex: '#B374DA' },
      { step: '500', hex: '#9A4ECC', primary: true },
      { step: '600', hex: '#7B3EA9' },
      { step: '700', hex: '#5F2F85' },
      { step: '800', hex: '#45215F' },
      { step: '900', hex: '#2B1440' },
    ],
  },
  {
    name: 'Slate — Neutral',
    steps: [
      { step: '50', hex: '#FAFAFB' },
      { step: '100', hex: '#F1F1F5' },
      { step: '200', hex: '#E2E2EA' },
      { step: '300', hex: '#C5C5D0' },
      { step: '400', hex: '#92929D' },
      { step: '500', hex: '#696974', primary: true },
      { step: '600', hex: '#545460' },
      { step: '700', hex: '#3F3F4B' },
      { step: '800', hex: '#2A2A35' },
      { step: '900', hex: '#171725' },
    ],
  },
  {
    name: 'Success — Green',
    steps: [
      { step: '50', hex: '#ECFDF5' },
      { step: '100', hex: '#D1FAE5' },
      { step: '200', hex: '#A7F3D0' },
      { step: '300', hex: '#6EE7B7' },
      { step: '400', hex: '#34D399' },
      { step: '500', hex: '#10B981', primary: true },
      { step: '600', hex: '#059669' },
      { step: '700', hex: '#047857' },
      { step: '800', hex: '#065F46' },
      { step: '900', hex: '#064E3B' },
    ],
  },
  {
    name: 'Warning — Amber',
    steps: [
      { step: '50', hex: '#FFFBEB' },
      { step: '100', hex: '#FEF3C7' },
      { step: '200', hex: '#FDE68A' },
      { step: '300', hex: '#FCD34D' },
      { step: '400', hex: '#FBBF24' },
      { step: '500', hex: '#F59E0B', primary: true },
      { step: '600', hex: '#D97706' },
      { step: '700', hex: '#B45309' },
      { step: '800', hex: '#92400E' },
      { step: '900', hex: '#78350F' },
    ],
  },
  {
    name: 'Error — Red',
    steps: [
      { step: '50', hex: '#FFF1F2' },
      { step: '100', hex: '#FFE4E6' },
      { step: '200', hex: '#FECDD3' },
      { step: '300', hex: '#FDA4AF' },
      { step: '400', hex: '#FB7185' },
      { step: '500', hex: '#F43F5E', primary: true },
      { step: '600', hex: '#E11D48' },
      { step: '700', hex: '#BE123C' },
      { step: '800', hex: '#9F1239' },
      { step: '900', hex: '#881337' },
    ],
  },
];

/* ── Icons ──────────────────────────────────────────────────────────────── */
const ICON_NAMES = [
  { name: 'home', label: 'home' },
  { name: 'dashboard', label: 'dashboard' },
  { name: 'patients', label: 'patients' },
  { name: 'calendar', label: 'calendar' },
  { name: 'prescription', label: 'prescription' },
  { name: 'lab', label: 'lab' },
  { name: 'pill', label: 'pill' },
  { name: 'building', label: 'building' },
  { name: 'user', label: 'user' },
  { name: 'chart', label: 'chart' },
  { name: 'ai', label: 'ai' },
  { name: 'bell', label: 'bell' },
  { name: 'settings', label: 'settings' },
  { name: 'search', label: 'search' },
  { name: 'grid', label: 'grid' },
  { name: 'plus', label: 'plus' },
  { name: 'check', label: 'check' },
  { name: 'check-circle', label: 'check-circle' },
  { name: 'alert-circle', label: 'alert-circle' },
  { name: 'info-circle', label: 'info-circle' },
  { name: 'x', label: 'x' },
  { name: 'trash', label: 'trash' },
  { name: 'edit', label: 'edit' },
  { name: 'logout', label: 'logout' },
  { name: 'chevron-down', label: 'chevron-down' },
  { name: 'chevron-right', label: 'chevron-right' },
  { name: 'arrow-up-square', label: 'arrow-up-square' },
];

/* ── Basic Constraints ──────────────────────────────────────────────────── */
const RADIUS_TOKENS = [
  { token: 'rounded-[4px]', px: '4px', usage: 'Tags, badges, chips' },
  { token: 'rounded-[10px]', px: '10px', usage: 'Buttons (sm · md · lg), all form controls' },
  { token: 'rounded-[12px]', px: '12px', usage: 'Cards, Table, Accordion, Dialog' },
  { token: 'rounded-full', px: '9999px', usage: 'Avatar, circular pill badges' },
];

const SHADOW_TOKENS = [
  { token: 'shadow-tpXs', css: '0 1px 2px rgba(16,24,40,0.05)', usage: 'Form controls at rest' },
  { token: 'shadow-tpSm', css: '0 1px 3px rgba(16,24,40,0.10), 0 1px 2px rgba(16,24,40,0.06)', usage: 'Cards, surface lift' },
  { token: 'shadow-tpMd', css: '0 4px 8px rgba(16,24,40,0.12), 0 2px 4px rgba(16,24,40,0.08)', usage: 'Dropdowns, popovers' },
  { token: 'shadow-tpLg', css: '0 12px 16px rgba(16,24,40,0.12), 0 4px 6px rgba(16,24,40,0.08)', usage: 'Modals, dialogs' },
  { token: 'shadow-focusPrimary', css: '0 0 0 3px rgba(75,74,213,0.12)', usage: 'Focused form control ring' },
];

const CONTROL_HEIGHTS = [
  { size: 'sm', height: '32px', class: 'h-[32px]', text: '13px', radius: '10px', usage: 'Compact tables, toolbars' },
  { size: 'md', height: '36px', class: 'h-[36px]', text: '14px', radius: '10px', usage: 'Default — most forms' },
  { size: 'lg', height: '42px', class: 'h-[42px]', text: '14px', radius: '10px', usage: 'Hero inputs, OTP boxes' },
];

const SPACING = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32];

/* ── Helpers ─────────────────────────────────────────────────────────────── */
function Swatch({ hex, step, primary }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <button
      onClick={copy}
      title={`Copy ${hex}`}
      className="group flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
    >
      <div
        className="w-full h-9 rounded-[6px] transition-transform group-hover:scale-105"
        style={{ background: hex, outline: primary ? '2px solid rgba(0,0,0,0.18)' : undefined, outlineOffset: 2 }}
      />
      <span className="text-[10px] font-[600] text-tpSlate600">{step}</span>
      <span className="text-[9px] text-tpSlate400 font-mono">
        {copied ? '✓ copied' : hex}
      </span>
    </button>
  );
}

export default function FoundationPage() {
  const [iconFilled, setIconFilled] = useState(false);
  const [iconSize, setIconSize] = useState(24);

  return (
    <>
      <PageHeader
        title="Foundation"
        description="Typography · Colours · Icons · Basic Constraints — the design primitives every TP component is built on."
      />
      <PageContent>

        {/* ── Typography: Headings ── */}
        <DemoCard title="Typography — Headings (Mulish)">
          <div className="divide-y divide-tpSlate100">
            {TYPE_SCALE.map(({ label, family, weight, size, lh, sample }) => (
              <div key={label} className="flex items-baseline justify-between py-3 gap-6">
                <span className="text-[11px] text-tpSlate400 font-mono w-52 shrink-0">{label}</span>
                <span
                  className="flex-1 text-tpSlate900 truncate"
                  style={{ fontFamily: family, fontWeight: weight, fontSize: size, lineHeight: `${lh}px` }}
                >
                  {sample}
                </span>
                <span className="text-[10px] text-tpSlate400 font-mono shrink-0">{size}/{lh}</span>
              </div>
            ))}
          </div>
        </DemoCard>

        {/* ── Typography: Body ── */}
        <DemoCard title="Typography — Body & Labels (Inter)">
          <div className="divide-y divide-tpSlate100">
            {BODY_SCALE.map(({ label, family, weight, size, lh, sample, uppercase, tracking }) => (
              <div key={label} className="flex items-baseline justify-between py-3 gap-6">
                <span className="text-[11px] text-tpSlate400 font-mono w-52 shrink-0">{label}</span>
                <span
                  className="flex-1 text-tpSlate800 truncate"
                  style={{
                    fontFamily: family,
                    fontWeight: weight,
                    fontSize: size,
                    lineHeight: `${lh}px`,
                    textTransform: uppercase ? 'uppercase' : undefined,
                    letterSpacing: tracking,
                  }}
                >
                  {sample}
                </span>
                <span className="text-[10px] text-tpSlate400 font-mono shrink-0">{size}/{lh}</span>
              </div>
            ))}
          </div>
        </DemoCard>

        {/* ── Colour Scales ── */}
        {SCALES.map(({ name, steps }) => (
          <DemoCard key={name} title={`Colour — ${name}`}>
            <div className="grid grid-cols-10 gap-2">
              {steps.map((s) => (
                <Swatch key={s.step} {...s} />
              ))}
            </div>
          </DemoCard>
        ))}

        {/* ── Icons ── */}
        <DemoCard title="Icons — iconsax-reactjs (Linear · Bulk)">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIconFilled(false)}
                className={`px-3 py-1.5 rounded-[8px] text-[12px] font-[500] transition-colors ${
                  !iconFilled ? 'bg-primary text-white' : 'bg-tpSlate100 text-tpSlate600 hover:bg-tpSlate200'
                }`}
              >
                Linear
              </button>
              <button
                onClick={() => setIconFilled(true)}
                className={`px-3 py-1.5 rounded-[8px] text-[12px] font-[500] transition-colors ${
                  iconFilled ? 'bg-primary text-white' : 'bg-tpSlate100 text-tpSlate600 hover:bg-tpSlate200'
                }`}
              >
                Bulk
              </button>
            </div>
            <div className="flex items-center gap-2">
              {[16, 20, 24, 32].map((s) => (
                <button
                  key={s}
                  onClick={() => setIconSize(s)}
                  className={`px-2.5 py-1 rounded-[6px] text-[11px] font-mono font-[600] transition-colors ${
                    iconSize === s ? 'bg-tpBlue100 text-tpBlue700' : 'bg-tpSlate100 text-tpSlate500 hover:bg-tpSlate200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-3">
            {ICON_NAMES.map(({ name, label }) => (
              <div
                key={name}
                className="flex flex-col items-center gap-2 p-3 rounded-[10px] bg-tpSlate50 hover:bg-tpBlue50 transition-colors group"
              >
                <span className="text-tpSlate700 group-hover:text-tpBlue600">
                  <Icon name={name} size={iconSize} filled={iconFilled} />
                </span>
                <span className="text-[10px] font-mono text-tpSlate500 text-center leading-tight break-all">{label}</span>
              </div>
            ))}
          </div>
        </DemoCard>

        {/* ── Border Radius ── */}
        <DemoCard title="Basic Constraints — Border Radius">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {RADIUS_TOKENS.map(({ token, px, usage }) => (
              <div key={token} className="flex items-center gap-3">
                <div
                  className="w-12 h-12 bg-tpBlue100 border-2 border-tpBlue300 shrink-0"
                  style={{ borderRadius: px }}
                />
                <div>
                  <div className="text-[12px] font-mono text-tpSlate800 font-[600]">{px}</div>
                  <div className="text-[11px] text-tpSlate500 mt-0.5">{usage}</div>
                </div>
              </div>
            ))}
          </div>
        </DemoCard>

        {/* ── Shadows ── */}
        <DemoCard title="Basic Constraints — Elevation & Focus Ring">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SHADOW_TOKENS.map(({ token, css, usage }) => (
              <div key={token} className="flex items-center gap-4">
                <div
                  className="w-14 h-14 bg-white rounded-[10px] shrink-0"
                  style={{ boxShadow: css }}
                />
                <div>
                  <div className="text-[12px] font-mono text-tpSlate800 font-[600]">{token}</div>
                  <div className="text-[10px] text-tpSlate400 font-mono mt-0.5">{css}</div>
                  <div className="text-[11px] text-tpSlate500 mt-1">{usage}</div>
                </div>
              </div>
            ))}
          </div>
        </DemoCard>

        {/* ── Form Control Heights ── */}
        <DemoCard title="Basic Constraints — Form Control Sizing">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr style={{ background: '#F1F1F5' }}>
                  {['Size', 'Height', 'Class', 'Font', 'Radius', 'Usage'].map((h) => (
                    <th key={h} className="px-3 py-2 text-[11px] font-[600] text-tpSlate600 uppercase tracking-wide border-b border-tpSlate200">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CONTROL_HEIGHTS.map(({ size, height, class: cls, text, radius, usage }, i) => (
                  <tr key={size} className={i % 2 === 0 ? 'bg-white' : 'bg-tpSlate50'}>
                    <td className="px-3 py-2.5 text-[13px] font-[600] text-tpSlate700">{size}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-tpBlue700">{height}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-tpSlate500">{cls}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-tpSlate600">{text}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-tpSlate600">{radius}</td>
                    <td className="px-3 py-2.5 text-[12px] text-tpSlate500">{usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DemoCard>

        {/* ── Spacing ── */}
        <DemoCard title="Basic Constraints — Spacing Scale (Tailwind × 4px)">
          <div className="flex flex-wrap gap-3 items-end">
            {SPACING.map((n) => (
              <div key={n} className="flex flex-col items-center gap-1.5">
                <div
                  className="bg-tpBlue300 rounded-[2px]"
                  style={{ width: n * 4, height: n * 4, maxWidth: 128, maxHeight: 128 }}
                />
                <span className="text-[10px] font-mono text-tpSlate500">{n}</span>
                <span className="text-[9px] text-tpSlate400">{n * 4}px</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-tpSlate400 mt-4">
            Base unit = 4 px. Use multiples: <code className="text-tpBlue600">p-2 = 8px · p-4 = 16px · p-6 = 24px · p-8 = 32px</code>.
            Avoid arbitrary pixel values outside this scale.
          </p>
        </DemoCard>

      </PageContent>
    </>
  );
}
