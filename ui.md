# TP UI Library — Engineering Reference

> Foundation components and design tokens for TatvaPractice products.
> This library is **drop-in compatible** with the existing engineering code-base — every original prop, default, and import path from the legacy `customComponent/*` files has been preserved. New props are additive (with safe defaults) and new components are net-new files.

---

## Table of contents

1. [How to consume this library](#how-to-consume-this-library)
2. [Design tokens (CSS variables)](#design-tokens-css-variables)
3. [Typography](#typography)
4. [Form-control sizing constraints](#form-control-sizing-constraints)
5. [Components — Form](#components--form)
   - [Button](#button)
   - [IconButton](#iconbutton)
   - [Input](#input)
   - [SearchBar](#searchbar)
   - [InputSearch](#inputsearch)
   - [OTPInput](#otpinput)
   - [TextArea](#textarea-new)
   - [DateInput](#dateinput)
   - [TimePicker](#timepicker)
   - [Select](#select)
   - [MultiSelect](#multiselect)
   - [NestedSelect](#nestedselect)
   - [Checkbox](#checkbox)
   - [RadioButton](#radiobutton)
   - [Switch](#switch-new)
   - [Label](#label)
   - [Field](#field-new)
6. [Components — Layout](#components--layout)
   - [Tab](#tab)
   - [AccordionOpen](#accordionopen)
   - [Dialog](#dialog)
   - [Pagination](#pagination)
7. [Components — Data](#components--data)
   - [Table · StatusBadge · ActionDropdown](#table)
   - [SelectableTable](#selectabletable)
   - [EditableCell](#editablecell)
8. [Components — Feedback](#components--feedback)
   - [LoadingSpinner](#loadingspinner)
   - [SkeletonLoader](#skeletonloader)
9. [Components — Primitives (NEW)](#components--primitives-new)
    - [Icon](#icon)
    - [Avatar](#avatar)
    - [IconButton](#iconbutton)
    - [Tag](#tag)
    - [Alert](#alert)
10. [Patterns & dos / don'ts](#patterns--dos--donts)
11. [Migrating legacy code](#migrating-legacy-code)
12. [Component compatibility (downstream consumers)](#component-compatibility-downstream-consumers)

---

## How to consume this library

```jsx
// Imports stay exactly as in the legacy code-base — no path changes:
import Button from 'src/customComponent/Button';
import Input  from 'src/customComponent/Input';
import Select from 'src/customComponent/Select';

// New components live alongside the existing ones:
import IconButton from 'src/customComponent/IconButton';
import Icon       from 'src/customComponent/Icon';
import Avatar     from 'src/customComponent/Avatar';
import Tag        from 'src/customComponent/Tag';
import Alert      from 'src/customComponent/Alert';
import Switch     from 'src/customComponent/Switch';
import TextArea   from 'src/customComponent/TextArea';
import Field      from 'src/customComponent/Field';
```

**Required CSS imports** (`src/main.jsx`):
```jsx
import './styles/common.css';   // <— TP design tokens + utility classes
import './index.css';           // <— Mulish + Inter font @imports, body resets
```

**Required peer deps** (already present):
- `react ^19`, `react-dom ^19`, `react-router-dom ^6` (only if you use the preview shell or `NotFound` redirect)
- `tailwindcss ^4`, `@tailwindcss/vite ^4`
- `classnames`, `prop-types`
- `react-day-picker`, `date-fns` (only if you use `DateInput`)

The library uses Tailwind v4's `@theme` directive — every `bg-tpBlue500`, `text-tpSlate900`, `border-tpSlate200`, etc. utility class is generated automatically from `src/styles/common.css`.

---

## Design tokens (CSS variables)

All tokens live in `src/styles/common.css` inside the `@theme { … }` block. Tailwind v4 turns each `--color-*` into a utility class automatically (`--color-tpBlue500` → `bg-tpBlue500`, `text-tpBlue500`, `border-tpBlue500`, `ring-tpBlue500`, etc.).

### Color — TP Blue (Primary brand)

| Token | Hex | Use |
| --- | --- | --- |
| `tpBlue50`  | `#EEEEFF` | Surface (selected nav, active tab, soft fills) |
| `tpBlue100` | `#D8D8FA` | Surface hover, focus ring fill |
| `tpBlue200` | `#B5B4F2` | Focus ring outer (`shadow-focusPrimary`) |
| `tpBlue300` | `#8E8DE8` | Subtle borders |
| `tpBlue400` | `#6C6BDE` | Decorative accents |
| `tpBlue500` | `#4B4AD5` | **Brand · primary CTA · selected icon chip** |
| `tpBlue600` | `#3C3BB5` | Primary hover |
| `tpBlue700` | `#2E2D96` | Primary pressed · selected text |
| `tpBlue800` | `#212077` | Dark accents, gradient stops |
| `tpBlue900` | `#161558` | Hero gradient deep stop |

### Color — TP Violet (Secondary / informative)

| Token | Hex | Use |
| --- | --- | --- |
| `tpViolet50`  | `#FAF5FE` | Informative surfaces (accordion header) |
| `tpViolet100` | `#EDDFF7` | Hover surface |
| `tpViolet500` | `#A461D8` | AI / educational accents |
| `tpViolet700` | `#703A9E` | Tag text, app-tag pill text |
| `tpViolet800` | `#572A81` | Strong informative text |

### Color — TP Slate (Neutrals)

| Token | Hex | Use |
| --- | --- | --- |
| `tpSlate0`   | `#FFFFFF` | Cards, modals, inputs |
| `tpSlate50`  | `#FAFAFB` | Page canvas, zebra rows |
| `tpSlate100` | `#F1F1F5` | Disabled fills, icon-button background |
| `tpSlate200` | `#E2E2EA` | Default borders, card separators |
| `tpSlate300` | `#D0D5DD` | **Input borders (idle)** |
| `tpSlate400` | `#A2A2A8` | Placeholders, disabled icon, hint text |
| `tpSlate500` | `#717179` | Default icons, secondary meta |
| `tpSlate600` | `#545460` | Captions, label text |
| `tpSlate700` | `#454551` | Body text |
| `tpSlate800` | `#2C2C35` | Strong emphasis text |
| `tpSlate900` | `#171725` | **Headings, primary content, dark surfaces** |

### Color — TP Success / Warning / Error / Amber

Each scale is a full 50–900 ramp. The `500` is the base; `700` is the on-light text shade; `100` is the badge/tint surface.

| Family | Base 500 | Surface 100 | Text 700 |
| --- | --- | --- | --- |
| Success | `#10B981` | `#D1FAE5` | `#047857` |
| Warning | `#F59E0B` | `#FEF3C7` | `#B45309` |
| Error   | `#E11D48` | `#FFE4E6` | `#9F1239` |
| Amber   | `#F5B832` | `#FFF4CC` | `#B47D10` |

### Color — AI Gradient (locked identity)

```css
--gradient-ai:        linear-gradient(91deg, #D565EA 3.04%, #673AAC 66.74%, #1A1994 130.45%);
--gradient-ai-card:   linear-gradient(91deg, #E08BF0 3.04%, #8A5DC2 66.74%, #3C3BB5 130.45%);
--gradient-ai-subtle: linear-gradient(91deg, #EBB0F5 3.04%, #B89FDB 66.74%, #6C6BDE 130.45%);
```
**Rule:** AI surfaces always use the gradient — never flat colors.

### Color — Legacy aliases (auto-rebrand)

The original tokens (`primary`, `success`, `successLight`, `labelPrimary`, `borderColor`, …) are remapped to TP equivalents — every existing utility class (`bg-primary`, `text-success`, `border-borderColor`) keeps working but renders the TP palette.

```css
--color-primary:           #4B4AD5;   /* was #0f9c7c */
--color-primaryHover:      #3C3BB5;
--color-primaryPressed:    #2E2D96;
--color-success:           #10B981;
--color-successLight:      #ECFDF5;
--color-labelPrimary:      #545460;
--color-borderColor:       #E2E2EA;
```

### Radius scale

| Token | px |
| --- | --- |
| `tp2` | 2 — micro badges |
| `tp4` | 4 — chips, hairline elements |
| `tp6` | 6 — small inputs, compact cards |
| `tp8` | 8 — **Inputs / dropdowns / Select / Checkbox** |
| `tp10` | 10 — **Buttons / OTP boxes / IconButton (10.5)** |
| `tp12` | 12 — **Cards · Accordion · SideNav icon chip** |
| `tp14` | 14 — large inputs |
| `tp16` | 16 — **Dialog · large cards** |
| `tp18` | 18 — prominent panels |
| `tp20` | 20 — pill tabs / hero modals |
| `tp24` | 24 — max standard rounding |
| `tp42` | 42 — pill buttons |
| `tp84` | 84 — circle avatars |

### Shadow scale

| Token | Use |
| --- | --- |
| `tpXs` | Inputs · subtle cards |
| `tpSm` | Default card shadow |
| `tpMd` | Elevated cards / popovers |
| `tpLg` | Floating UI |
| `tpXl` | Prominent overlays |
| `tp2xl` | **Dialog / full-screen overlays** |
| `focusPrimary` | `0 0 0 3px #B5B4F2` — TP focus ring |
| `focusError`   | `0 0 0 3px #FDA4AF` |
| `focusNeutral` | `0 0 0 3px #D0D5DD` |

---

## Typography

| Family | Use |
| --- | --- |
| **Mulish** (`var(--font-mulish)`) | Headings, accordion titles, brand text, overlines |
| **Inter** (`var(--font-inter)`) | Body, labels, captions, every form-control |
| **Poppins** (`var(--font-poppins)`) | Legacy fallback only — do not use in new code |

### Type scale

| Class | Size / weight / leading | Use |
| --- | --- | --- |
| `headerH1` | 36 / 700 / 44 | Page title |
| `headerH2` | 30 / 600 / 38 | Section title |
| `headerH3` | 24 / 600 / 32 | Sub-section |
| `headerH4` | 20 / 600 / 28 | Card title |
| `headerH5` | 16 / 600 / 24 | Small section |
| `headerH6` | 14 / 600 / 20 | Sub-label |
| `bodyLg`   | 18 / 400 / 28 | Intro text |
| `bodyBase` | 16 / 400 / 24 | Body |
| `bodySm`   | 14 / 400 / 20 | Secondary, table cells |
| `bodyXs`   | 12 / 400 / 18 | Fine print |
| `labelMd`  | 14 / 600 / 20 | Form labels |
| `labelSm`  | 12 / 600 / 16 | Small labels, tags |
| `labelPrimary` | 12 / 500 / 18 | **Default form-label class** (TP slate 600) |
| `mandatory` | 12 / 600 / 18 | Red `*` indicator |
| `errorLabel` | 12 / 400 / 18 | Inline error message |
| `captionLg` | 13 / 500 / 18 | Helper text |
| `caption`   | 12 / 500 / 16 | Badges, timestamps |
| `overline`  | 11 / 700 / 14 / 0.08em / uppercase | Section overlines |

### Default heading color
**`#171725` (tpSlate900)** — applied automatically by the `headerH*` classes, the `<body>` style, and the `PageHeader` component.

---

## Form-control sizing constraints

Every interactive control follows these heights so they line up vertically in dense forms:

| Control | Height | Radius | Padding | Border |
| --- | --- | --- | --- | --- |
| Button — sm | 36 | 10 | px-3.5 | — |
| Button — **md** (default) | **42** | 10 | px-4 | — |
| Button — lg | 48 | 10 | px-5 | — |
| IconButton (toolbar) | **42 × 42** | **10.5** | — | — |
| **Input — sm** | 32 | 10 | px-3 py-1 | 1 px slate-300 |
| **Input — md** (default) | 36 | 10 | px-3 py-1 | 1 px slate-300 |
| **Input — lg** | 42 | 10 | px-3 py-1 | 1 px slate-300 |
| SearchBar — sm / md / lg | 32 / 36 / 42 | 10 | pl-9 pr-3 | 1 px slate-300 |
| InputSearch — sm / md / lg | 32 / 36 / 42 | 10 | pl-9 pr-10 | 1 px slate-300 |
| Select | 42 | 10 | px-3 | 1 px slate-200 |
| TextArea | auto (rows) | 10 | px-3 py-2 | 1 px slate-200 |
| OTPInput cell | **42 × 42** | 10 | center | 1 px slate-200 |
| Checkbox | 16 × 16 | 4 | — | 1 px slate-300 |
| Radio | 18 × 18 | full | — | 2 px primary on selected |
| Switch — md | 36 × 20 | full | — | — |
| Pagination button | 36 | 8 | px-3 | 1 px slate-200 |
| Dialog | — | 16 | p-6 | shadow-tp2xl |
| Table container | — | 12 | p-3 cells | 1 px slate-200 |

### Disabled-state recipe (apply to every form control)

```css
background-color: #F1F1F5;   /* tpSlate100 */
color: #A2A2A8;              /* tpSlate400 */
border-color: #E2E2EA;       /* tpSlate200 */
cursor: not-allowed;
```

Implemented consistently in `Input`, `Select`, `SearchBar`, `OTPInput`, `TextArea`, `Switch`, `Button`, `Checkbox`, `RadioButton`.

### Focus-ring recipe

```css
outline: none;
border-color: #4B4AD5;                  /* primary */
box-shadow: 0 0 0 3px #B5B4F2;          /* focusPrimary */
```

Apply via the `focus:shadow-focusPrimary` Tailwind utility, or `focus:shadow-focusError` for invalid inputs.

---

## Components — Form

### Button

```jsx
<Button
  variant="primary | secondary | tertiary | destructive | ghost | link"
  size="sm | md | lg"          // default: md
  iconLeft={<Icon name="plus" size={16} />}
  iconRight={null}
  fullWidth={false}
  disabled={false}
  onClick={() => {}}
>Save</Button>
```

| Variant | When to use |
| --- | --- |
| `primary` | Top-of-funnel CTA. One per visual region. |
| `secondary` | Paired action next to primary (e.g. Cancel + Save). |
| `tertiary` | Filled-neutral toolbar action — same shell as IconButton's gray fill. |
| `destructive` | Delete / remove / end-visit-cancel. Red. |
| `ghost` | Low-emphasis in-row actions. |
| `link` | Inline text link styled as a button. |

`iconLeft` / `iconRight` accept either a string SVG path (legacy) **or** a React node (new — recommended: pass `<Icon name="..." />`).

---

### IconButton

Square 42×42 icon-only CTA. Use this anywhere you want the "gray icon shell" treatment that the TopBar uses.

```jsx
<IconButton
  icon="bell"            // Icon name
  badge={3}              // Optional notification badge
  variant="default | primary | ghost | outline"
  size={42}
  iconSize={undefined}   // auto: ~55% of size
  filled={false}         // use the Bulk variant of the icon
  onClick={...}
  ariaLabel="Notifications"
/>
```

Renders a `bg-tpSlate100 hover:bg-tpSlate200` 10.5-radius square by default. The badge is a 16-px circle pinned to the top-right with TP error red and a 2-px white ring.

---

### Input

```jsx
<Input
  type="text"               // text | email | password | number | ...
  size="sm | md | lg"       // 32 / 36 / 42 px — default md
  placeholder="..."
  value={value}
  onChange={(e) => ...}     // e.target.value, e.target.name
  name="..."
  icon={searchSvg}          // optional SVG path string
  iconPosition="left | right"
  forceCaps={false}         // auto-uppercase
  inputType="password"      // toggles eye click for the right icon
  onIconClick={() => ...}
  error={false}             // applies the TP error border + ring
  disabled={false}
/>
```

Original API preserved verbatim — `size` and `error` are additive (default `md` / `false`). Visuals match the TP design system: `rounded-[10px]`, slate-300 border, slate-400 placeholder, `shadow-tpXs`, subtle `focus:shadow-focusPrimary` ring (3 px @ 12 % opacity), slate-100 disabled fill.

**Recommended pattern**: wrap with `Field` for label + helper / error.

---

### SearchBar

```jsx
<SearchBar
  size="sm | md | lg"
  placeholder="Search..."
  value={v}
  onChange={fn}
  disabled={false}
/>
```

Matches the TP `tp-rxpad-search-input` markup: radius 10, `border-tpSlate300`, `shadow-tpXs`, slate-400 search icon (Iconsax). Subtle 3 px focus ring at 12 % opacity.

---

### InputSearch

Autocomplete input with debounced (`fetchSuggestions` async) suggestions, keyboard navigation (↑/↓/Enter/Esc), and a subtle dropdown panel matching TP design system.

```jsx
<InputSearch
  size="sm | md | lg"
  placeholder="Type to search..."
  iconPosition="left | right"            // default: right
  fetchSuggestions={async (q) => [...]}  // debounced 300 ms
  valueKey="label"                        // key | function (item) => string
  onSelect={(item) => ...}
  onChange={(e) => ...}
  emptyMessage="No matches"               // shown when suggestions array is empty
/>
```

Dropdown: `bg-white`, `border-tpSlate200`, `rounded-[10px]`, `shadow-tpMd`. Active row: `bg-tpBlue50` + `text-tpBlue700`. Hairline separators between rows.

---

### OTPInput

Per-digit boxes. **TP spec: 42 × 42 cells, radius 10, focus ring**. Keyboard: backspace clears + steps back, arrow keys navigate, paste fills all boxes at once.

```jsx
<OTPInput
  length={6}
  onChangeOTP={(value) => ...}    // joined string, e.g. "123456"
  disabled={false}
  error={false}
  autoFocus={false}
/>
```

---

### TextArea (NEW)

```jsx
<TextArea
  rows={4}
  value={value}
  onChange={(e) => ...}     // e.target.value, e.target.name
  placeholder="..."
  maxLength={500}
  showCounter={true}
  disabled={false}
  error={false}
/>
```

Same TP form-control treatment as `Input`. `showCounter` requires `maxLength`.

---

### DateInput

`react-day-picker`-backed range/single date picker. API unchanged from the legacy version — only outer trigger styling now matches TP.

```jsx
<DateInput
  mode="single | range"
  showTime={false}
  placeholder="Select a date"
  value={isoString}
  onDateChange={(value) => ...}
/>
```

---

### TimePicker

Three numeric inputs (HH / MM / SS) with validation. API preserved.

```jsx
<TimePicker onTimeChange={(timeString) => ...} />
```

---

### Select

Native `<select>` with TP styling (custom chevron, slate-300 border, focus ring).

```jsx
<Select
  options={[{ value: 'a', label: 'A' }]}
  value={null | object | scalar}
  onChange={(e) => ...}            // e.target.value (object or scalar)
  valueKey="value"
  labelKey="label"
  returnFullObject={true}
  placeholder="Select..."
  name="..."
  disabled={false}
/>
```

---

### MultiSelect

Searchable, portal-rendered dropdown with checkboxes, reset, apply.

```jsx
<MultiSelect
  title="Multiselect"
  options={[...]}
  value={[...]}                     // array of selected items / values
  valueKey="value"
  labelKey="label"
  onChange={(e) => ...}
  onReset={() => ...}
  onToggle={() => ...}              // open/close handler
  open={false}
  placeholder="Select..."
  disabled={false}
/>
```

---

### NestedSelect

Like `Select` but supports nested object paths in `valueKey` / `labelKey` (e.g. `"department.id"`).

```jsx
<NestedSelect
  options={[{ id: 1, name: 'Dr. Smith', department: { id: 'a', title: 'Cardio' }}]}
  valueKey="id"
  labelKey="name"
  value={...}
  onChange={...}
  placeholder="..."
/>
```

---

### Checkbox

```jsx
<Checkbox checked={bool} onChange={(e) => ...} disabled={false} />
```

Pure native checkbox styled via `.custom-checkbox` (16 × 16, radius 4, TP blue checked, focus ring, slate-100 disabled fill).

---

### RadioButton

```jsx
<RadioButton
  options={[{ value: 'a', label: 'A' }]}
  value={null | object | scalar}
  onChange={(e) => ...}
  valueKey="value"
  labelKey="label"
  name="..."
  returnFullObject={true}
  disabled={false}
/>
```

Renders a horizontal flex row of labeled radio circles. Selected = TP blue ring + filled dot.

---

### Switch (NEW)

```jsx
<Switch
  checked={bool}
  onChange={(e) => ...}              // e.target.checked
  size="sm | md | lg"
  label="..."
  description="..."
  disabled={false}
/>
```

Off = slate-300, on = TP primary. Optional inline label + description (12-px caption).

---

### Label

```jsx
<Label value="Email" mandatory />
```

Uses the `.labelPrimary` class (Inter, 12 / 500, slate-600). `mandatory` adds a red `*`.

---

### Field (NEW)

Recommended wrapper for **Label + Input + helper / error** stacks.

```jsx
<Field label="Email" mandatory helper="We'll never share it." error="Required">
  <Input name="email" value={v} onChange={fn} />
</Field>
```

If `error` is set, the helper is replaced by the red `errorLabel`.

---

## Components — Layout

### Tab

Single-line pill tabs. **Constraint: tabs never wrap to a second line** — when overflow occurs the row scrolls horizontally with the slim TP scrollbar.

```jsx
<Tab tabs={['Overview', 'Lab Results']} activeTab={tab} onChange={setTab} />
```

Active tab = `bg-tpBlue50 text-tpBlue700 ring-1 ring-tpBlue200`. Idle = `bg-tpSlate100 text-tpSlate600`.

---

### AccordionOpen

Informative collapsible. Header uses a violet (default) / blue / success / neutral gradient. **Title is on the LEFT, arrow is on the RIGHT** (TP convention). Arrow is the in-library `arrow-up-square` icon (the exact SVG you supplied) — rotates 180° between open and closed.

```jsx
<AccordionOpen title="Patient History" defaultOpen tone="violet">
  <p>...content...</p>
</AccordionOpen>
```

| `tone` | Use |
| --- | --- |
| `violet` (default) | Informative panels — patient history, vitals, notes |
| `blue` | Primary informational |
| `success` | Confirmed / completed sections |
| `neutral` | Generic content |

---

### Dialog

```jsx
<Dialog open={bool} onClose={fn} width="w-full" maxWidth="max-w-md" closeOnOutsideClick={true}>
  <CustomDialogTitle>...</CustomDialogTitle>
  <CustomDialogContent>...</CustomDialogContent>
  <CustomDialogActions>
    <Button variant="secondary" onClick={onClose}>Cancel</Button>
    <Button onClick={onConfirm}>Save</Button>
  </CustomDialogActions>
</Dialog>
```

ESC key closes. Backdrop is `tpSlate900/40` with a 2-px blur. Card is `rounded-[16px]`, `shadow-tp2xl`, white surface.

---

### Pagination

```jsx
<Pagination
  totalItems={250}
  itemsPerPage={25}
  currentPage={page}
  onPageChange={setPage}
  maxPagesToShow={5}
/>
```

Active page = `bg-primary text-white`. Hover = `bg-tpBlue50`. Right-side dropdown lets users jump to any page directly.

---

## Components — Data

### Table

Matches the TP design system `tp-clinical-table` exactly:

- Container: 1 px slate-200 border, **12 px radius (top + bottom)**
- Header bg: `#F1F1F5` (slate-100). Header text: Inter 12 / 600 / uppercase / slate-700, **left-aligned**.
- Body cells: Inter 13 / 400 / slate-900, **left-aligned by default** (override per column with `align: 'center' | 'right'`).
- Row separators: 1 px slate-100 bottom; last row has none.
- Hover: `bg-tpSlate50`.
- **Loading state**: shimmer rows (no spinner) — wave gradient on slate-100 → slate-200 → slate-100 in 5 placeholder rows that preserve the column layout.
- Empty state: centered slate-500 message ("No records found" by default — override with `emptyMessage`).

```jsx
<Table
  columns={[
    { header: 'Name', accessor: 'name', align: 'left' },
    { header: 'Status', accessor: 'status', align: 'center', render: (row) => <StatusBadge status={row.status} /> },
  ]}
  data={[...]}
  loading={false}
  emptyMessage="No records found"
/>
```

Per-column extras: `width`, `minWidth`, `align`, and `render(row, rowIndex)`.

#### `StatusBadge`
Auto-flips green/red based on status string (`active` / `yes` / `true` → green `tpSuccess100/700`, else red `tpError100/700`). Pill shape, weight 600, 11 px Inter.

#### `ActionDropdown`
Three-dot dropdown for in-row actions.

```jsx
<ActionDropdown options={[
  { label: 'Edit', icon: editSvg, onClick: () => {} },
  { label: 'Delete', icon: trashSvg, onClick: () => {} },
]} />
```

---

### SelectableTable

Like `Table` but with checkbox row selection, sticky columns, and per-row action dropdowns. API unchanged.

---

### EditableCell

Inline cell editor (input or select) with Escape-to-cancel. API unchanged.

---

## Components — Feedback

### LoadingSpinner

```jsx
<LoadingSpinner
  size="xs | sm | md | lg | xl"
  color="primary | red | green | gray | purple | yellow"
  thickness="2"
  speed="0.75s"
  ariaLabel="Loading"
/>
```

Default = TP primary (indigo).

---

### SkeletonLoader

```jsx
<SkeletonLoader rows={4} columns={3} />
```

Gradient-shimmer placeholder for loading states.

---

## Components — Primitives (NEW)

> **Note on shell components.** TopBar and SideNav navigation shells are
> distributed separately by the design system team. This UI library does not
> ship them — use the primitives below (`IconButton`, `Avatar`, `Icon`) when
> assembling navigation surfaces in your product.

### Icon

Thin wrapper around **[iconsax-reactjs](https://www.npmjs.com/package/iconsax-reactjs)** — the same library used by the TP Design System. Two variants per icon: `Linear` (default outline) and `Bulk` (two-tone, for selected / filled states — set via `filled={true}`).

```jsx
<Icon name="bell" size={20} color="#454551" filled={false} />
```

Available names (mapped to iconsax components internally):

`home · dashboard · patients · calendar · prescription · lab · pill · stethoscope · building · user · chart · ai · bell · settings · search · grid · plus · check · check-circle · alert-circle · info-circle · x · trash · edit · chevron-down · chevron-right · sidebar-left · arrow-up-square · logout`

`arrow-up-square` is the exact rounded-square + up-arrow SVG that Patient History / Vitals accordions use — kept as a custom glyph because iconsax doesn't ship that exact shape.

### Avatar

```jsx
<Avatar name="Shyam Sundar" photo={url} size={42} ring />
```

Resolution priority: `photo` → `initials` (from `name`) → user silhouette. `ring={true}` adds a 2 px white outer outline with 1.5 px offset (TP topbar avatar spec).

### IconButton

42 × 42 square icon-only CTA — TP toolbar shell.

```jsx
<IconButton
  icon="bell"            // Icon name
  badge={3}              // optional notification badge (16 px circle, top-right)
  variant="default | primary | ghost | outline"
  size={42}
  iconSize={undefined}   // auto: ~55% of size
  filled={false}         // use the Bulk variant of the icon
  disabled={false}
  onClick={fn}
  ariaLabel="Notifications"
/>
```

Default variant uses `bg-tpSlate100 hover:bg-tpSlate200` (the canonical "gray icon shell"). Use `variant="primary"` for indigo-filled CTAs, `outline` for slate-bordered, `ghost` for transparent / list-row actions.

### Avatar

```jsx
<Avatar name="Shyam Sundar" photo={url} size={42} ring />
```

Shows the photo (with fallback to initials) → initials → user silhouette in that priority order. Defaults to a 2-px white ring with 1.5-px offset (TP topbar spec).

### Tag

Compact label / chip / filter chip.

```jsx
<Tag variant="blue" size="md" icon="check" onRemove={() => {}}>Cardiology</Tag>
```

Variants: `neutral · blue · violet · success · warning · error · ai`. Pass `onRemove` for filter-chip behaviour (renders a tappable `×`).

### Alert

Inline contextual banner with filled icon + title + body.

```jsx
<Alert tone="warning" title="Drug interaction" onClose={() => {}}>
  Aspirin + Warfarin requires INR monitoring.
</Alert>
```

Tones: `info · success · warning · error · ai`. The AI tone fills the surface with the locked AI gradient and switches text to white.

---

## Patterns & dos / don'ts

### ✅ Do

- **Use `Field`** to pair labels with form controls. Don't hand-roll `<Label>` + control + helper stacks.
- **Use `IconButton`** for any 42×42 icon-only CTA (toolbar, header, in-row actions). Don't restyle `Button` for this.
- **Use `Icon`** instead of importing SVG assets. The library is meant to be self-contained.
- **Use the `tone="violet"` accordion** for informative panels (patient history, vitals).
- **Use `Tag` for filter chips** (with `onRemove`) — `StatusBadge` is reserved for binary live/inactive state in tables.
- **Wrap pages in `TopBar` + `SideNav`** for a consistent shell.
- Use `AppTag` (inside TopBar) to badge the current product / module.

### ❌ Don't

- **Don't wrap tabs to a second line.** The `Tab` component enforces single-line + horizontal scroll.
- **Don't use flat colours for AI surfaces.** Always use `var(--gradient-ai)` (or the `tone="ai"` props on `Alert`, `AppTag`, `Tag`).
- **Don't use Poppins in new code.** It's kept as a legacy fallback only — Mulish (heading) and Inter (body) are the standards.
- **Don't pass primary blue to icons inside form-control left adornments.** Use neutral slate-500 — colour is reserved for selection / active states.
- **Don't restyle disabled states.** Every form control already implements the canonical `bg-tpSlate100 / text-tpSlate400 / border-tpSlate200 / cursor-not-allowed` recipe.
- **Don't change component file names or exported identifiers.** This library is consumed downstream — preserve the API surface.

---

## Migrating legacy code

The library is **drop-in compatible**. Existing code in the consuming project should keep working with **zero changes** because:

1. Every legacy component file (`Button.jsx`, `Input.jsx`, `Select.jsx`, …) keeps its original prop names, defaults, and default export.
2. Legacy CSS tokens (`bg-primary`, `text-success`, `bg-successLight`, `text-labelPrimary`, `border-borderColor`, `font-poppins`, …) are still defined — but their **values** are remapped to TP equivalents, so existing usages auto-rebrand.
3. New components (`TopBar`, `SideNav`, `Icon`, `Avatar`, `IconButton`, `Tag`, `Alert`, `Switch`, `TextArea`, `Field`) are net-new files alongside the existing ones.

### Behavioural changes the consumer should know about

| Component | Was | Now (TP) | Action |
| --- | --- | --- | --- |
| `Button` | h-28, font-poppins-500, radius-6, teal | h-42 (md), font-inter-600, radius-10, indigo | None — passes via `size`/`variant` defaults. |
| `Input` | py-0.2rem (~22 px) | h-36 | Layouts that depended on the very-thin input may need a touch-up. |
| `Tab` | wrapped to multiple lines | single line w/ horizontal scroll | None — better default. |
| `AccordionOpen` | green-tinted header, arrow on left | violet gradient header, arrow on right | Visual only. `tone="success"` reproduces the old hue if needed. |
| `Pagination` | teal active page | TP primary (indigo) | None. |
| `OTPInput` | 48-px boxes, primary-colored border | 42-px boxes, slate-300 idle, primary on filled | Adds `disabled` and `error` props (additive). |
| `Dialog` | shadow-dialog, rounded-xl | shadow-tp2xl, rounded-16, slate-900/40 backdrop with blur | None. |

If a downstream layout relied on a specific input height or button height, you may need to adjust outer container heights — the library now strictly enforces TP form-control constraints.

---

## File map

```
src/
├── App.jsx                          # router shell
├── main.jsx                         # CSS imports + StrictMode
├── index.css                        # font @imports + body resets
├── styles/
│   └── common.css                   # ⭐ TP design tokens (single source of truth)
├── customComponent/                 # all components live here
│   ├── Button.jsx                   # primary | secondary | tertiary | destructive | ghost | link
│   ├── IconButton.jsx               # 42 × 42 icon-only CTA · with badge
│   ├── Input.jsx
│   ├── SearchBar.jsx                # neutral icon
│   ├── InputSearch.jsx              # autocomplete
│   ├── OTPInput.jsx                 # 42 × 42 cells, paste support
│   ├── TextArea.jsx                 # NEW
│   ├── DateInput.jsx
│   ├── Time.jsx                     # exported as TimePicker
│   ├── Select.jsx
│   ├── MultiSelect.jsx
│   ├── NestedSelect.jsx
│   ├── CheckBox.jsx
│   ├── RadioButton.jsx
│   ├── Switch.jsx                   # NEW
│   ├── Label.jsx
│   ├── Field.jsx                    # NEW · Label + control + helper/error
│   ├── Tab.jsx                      # single-line constraint
│   ├── AccordionOpen.jsx            # violet gradient header, arrow on right
│   ├── Dialog.jsx                   # shadow-tp2xl, blur backdrop
│   ├── Pagination.jsx
│   ├── Table.jsx                    # exports Table, ActionDropdown, StatusBadge
│   ├── SelectableTable.jsx
│   ├── EdittableCell.jsx
│   ├── LoadingSpinner.jsx
│   ├── SkeletonLoader.jsx
│   ├── Portal.jsx
│   ├── NotFound.jsx
│   ├── TopBar.jsx                   # NEW · also exports AppTag
│   ├── SideNav.jsx                  # NEW · also exports SideNavUser, SideNavItem
│   ├── Icon.jsx                     # NEW · 28-icon inline SVG set
│   ├── Avatar.jsx                   # NEW · photo / initials / default
│   ├── Tag.jsx                      # NEW · filter chip / status pill
│   └── Alert.jsx                    # NEW · contextual banner
└── preview/                         # browser preview app (not part of library output)
    ├── PreviewShell.jsx
    ├── DemoCard.jsx
    └── pages/
        ├── ButtonsPage.jsx
        ├── TextInputsPage.jsx
        ├── DateTimePage.jsx
        ├── SelectorsPage.jsx
        ├── FormControlsPage.jsx
        ├── PrimitivesPage.jsx       # NEW
        ├── LayoutPage.jsx
        ├── NavigationPage.jsx       # NEW
        ├── TablesPage.jsx
        └── FeedbackPage.jsx
```
