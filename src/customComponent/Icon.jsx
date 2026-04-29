/**
 * @file Icon.jsx
 * @description Thin wrapper around iconsax-reactjs (the same library the TP Design
 *              System uses). Public API is intentionally identical to the previous
 *              version so consumers of this library keep working without any change:
 *
 *                <Icon name="bell" size={20} color="#454551" filled />
 *
 *              `filled={true}` switches the rendered iconsax variant from "Linear"
 *              (outlined) to "Bulk" (two-tone) — the canonical TP idle ↔ selected pair.
 *
 *              The user-supplied `arrow-up-square` icon (the rounded-square + up-arrow
 *              SVG) is preserved as a custom drawing because iconsax does not ship
 *              that exact glyph. Every other name maps to a real iconsax component.
 *
 * @module CustomComponent
 * @version 2.0.0 — iconsax-reactjs backed
 */

import React from 'react';
import * as Iconsax from 'iconsax-reactjs';

/**
 * Map our internal name → iconsax-reactjs component name.
 * Keep this list ordered by category for readability.
 */
const ICONSAX_MAP = {
  // Navigation / structure
  home: 'Home2',
  dashboard: 'Element4',
  patients: 'Profile2User',
  calendar: 'Calendar',
  prescription: 'NoteText',
  lab: 'Activity',
  pill: 'Health',
  stethoscope: 'Health',
  building: 'Building',
  user: 'Profile',
  chart: 'Chart',
  ai: 'MagicStar',

  // Toolbar
  bell: 'Notification',
  settings: 'Setting2',
  search: 'SearchNormal1',
  grid: 'Grid2',

  // Actions
  plus: 'Add',
  check: 'TickCircle',
  'check-circle': 'TickCircle',
  'alert-circle': 'Danger',
  'info-circle': 'InfoCircle',
  x: 'CloseCircle',
  trash: 'Trash',
  edit: 'Edit2',
  logout: 'LogoutCurve',

  // Direction
  'chevron-down': 'ArrowDown2',
  'chevron-right': 'ArrowRight2',
  'sidebar-left': 'SidebarLeft',
};

/**
 * The user-supplied accordion arrow — kept as a literal SVG because iconsax does
 * not ship this exact rounded-square + up-arrow glyph.
 */
const CustomGlyphs = {
  'arrow-up-square': ({ size, color }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      <path d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z" />
      <path d="M15.5299 14.2101C15.3399 14.2101 15.1499 14.1401 14.9999 13.9901L11.9999 10.9901L8.99991 13.9901C8.70991 14.2801 8.22991 14.2801 7.93991 13.9901C7.64991 13.7001 7.64991 13.2201 7.93991 12.9301L11.4699 9.40012C11.7599 9.11012 12.2399 9.11012 12.5299 9.40012L16.0599 12.9301C16.3499 13.2201 16.3499 13.7001 16.0599 13.9901C15.9099 14.1401 15.7199 14.2101 15.5299 14.2101Z" />
    </svg>
  ),
};

const Icon = ({
  name,
  size = 20,
  color = 'currentColor',
  filled = false,
  className = '',
  style,
  ...rest
}) => {
  /* Custom glyph path — bypasses iconsax */
  if (CustomGlyphs[name]) {
    const Custom = CustomGlyphs[name];
    return (
      <span className={className} style={{ display: 'inline-flex', color, ...style }}>
        <Custom size={size} color={color === 'currentColor' ? 'currentColor' : color} />
      </span>
    );
  }

  /* Iconsax-backed glyph */
  const iconsaxName = ICONSAX_MAP[name];
  const Component = iconsaxName ? Iconsax[iconsaxName] : null;

  if (!Component) {
    if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.warn(`[Icon] Unknown icon name: "${name}"`);
    }
    return null;
  }

  return (
    <Component
      size={size}
      color={color}
      variant={filled ? 'Bulk' : 'Linear'}
      className={className}
      style={{ flexShrink: 0, ...style }}
      {...rest}
    />
  );
};

export default Icon;
