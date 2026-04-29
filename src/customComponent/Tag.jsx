/**
 * @file Tag.jsx
 * @description Compact label / chip — TP styled. Used for status, filters, categories,
 *              and metadata. Distinct from `StatusBadge` (which auto-flips green/red).
 *              Variants: neutral · blue · violet · success · warning · error · ai
 *              Sizes:    sm (h20) · md (h24)
 *              Optional `onRemove` renders a close icon (filter-chip pattern).
 * @module CustomComponent
 * @version 1.0.0
 */

import React from 'react';
import classNames from 'classnames';
import Icon from './Icon';

const VARIANTS = {
  neutral: 'bg-tpSlate100 text-tpSlate700',
  blue: 'bg-tpBlue50 text-tpBlue700',
  violet: 'bg-tpViolet50 text-tpViolet700',
  success: 'bg-tpSuccess100 text-tpSuccess700',
  warning: 'bg-tpWarning100 text-tpWarning700',
  error: 'bg-tpError100 text-tpError700',
  ai: 'text-white',
};

const SIZES = {
  sm: 'h-[20px] px-2 text-[10px] gap-1',
  md: 'h-[24px] px-2.5 text-[11px] gap-1.5',
};

const Tag = ({
  children,
  variant = 'neutral',
  size = 'md',
  icon,
  onRemove,
  className = '',
  ...rest
}) => {
  const aiStyle =
    variant === 'ai'
      ? { background: 'var(--gradient-ai)' }
      : undefined;

  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full font-inter font-[600] whitespace-nowrap',
        VARIANTS[variant] ?? VARIANTS.neutral,
        SIZES[size] ?? SIZES.md,
        className
      )}
      style={aiStyle}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === 'sm' ? 10 : 12} />}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 -mr-0.5 inline-flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
          aria-label="Remove"
        >
          <Icon name="x" size={size === 'sm' ? 10 : 12} />
        </button>
      )}
    </span>
  );
};

export default Tag;
