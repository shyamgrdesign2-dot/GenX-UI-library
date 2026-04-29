/**
 * @file IconButton.jsx
 * @description TP toolbar icon button — square 42×42 with rounded-[10.5px] corners.
 *              Variants: default (slate fill), primary (TP Blue fill), ghost
 *              (transparent), outline (white with slate-200 border).
 *              Optional notification badge (red 16 px circle, top-right).
 * @module CustomComponent
 * @version 1.1.0
 */

import React from 'react';
import classNames from 'classnames';
import Icon from './Icon';

const VARIANTS = {
  default: 'bg-tpSlate100 hover:bg-tpSlate200 text-tpSlate700',
  primary: 'bg-primary hover:bg-primaryHover text-white',
  ghost: 'bg-transparent hover:bg-tpSlate100 text-tpSlate700',
  outline: 'bg-white border border-tpSlate200 hover:bg-tpSlate50 text-tpSlate700',
};

const IconButton = ({
  icon,
  badge,
  onClick,
  variant = 'default',
  size = 42,
  iconSize,
  filled = false,
  disabled = false,
  ariaLabel,
  className = '',
  ...rest
}) => {
  const finalIconSize = iconSize ?? Math.round(size * 0.55);
  const showBadge = badge !== undefined && badge !== null && badge !== false;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{ width: size, height: size }}
      className={classNames(
        'relative rounded-[10.5px] inline-flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:shadow-focusPrimary',
        VARIANTS[variant] ?? VARIANTS.default,
        className
      )}
      {...rest}
    >
      <Icon name={icon} size={finalIconSize} filled={filled} />
      {showBadge && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 bg-tpError500 text-white text-[9px] font-[700] rounded-full ring-2 ring-white inline-flex items-center justify-center font-inter leading-none">
          {typeof badge === 'number' || typeof badge === 'string' ? badge : ''}
        </span>
      )}
    </button>
  );
};

export default IconButton;
