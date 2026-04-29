/**
 * @file Button.jsx
 * @description Reusable button component aligned to TP design system.
 *              Variants: primary | secondary | tertiary | destructive | ghost | link
 *              Sizes:    sm (36) | md (42) | lg (48) — all radius 10, weight 600, Inter
 *              Backwards-compatible: original `variant`, `size`, `iconLeft`, `iconRight`,
 *              and `className` props are preserved. New variants are additive.
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.2.0 — TP variants (tertiary, destructive, ghost, link)
 */

import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const SIZES = {
  sm: 'h-[36px] px-3.5 text-[14px]',
  md: 'h-[42px] px-4 text-[14px]',
  lg: 'h-[48px] px-5 text-[14px]',
};

const LINK_SIZES = {
  sm: 'text-[12px]',
  md: 'text-[14px]',
  lg: 'text-[16px]',
};

const VARIANTS = {
  /* Solid TP blue — top-of-funnel CTA */
  primary:
    'cursor-pointer text-white bg-primary hover:bg-primaryHover active:bg-primaryPressed disabled:bg-tpSlate200 disabled:text-tpSlate400 disabled:cursor-not-allowed',
  /* Outlined TP blue — secondary action paired with primary */
  secondary:
    'cursor-pointer bg-white text-primary border-[1.5px] border-primary hover:text-primaryHover hover:border-primaryHover hover:bg-tpBlue50 disabled:text-tpSlate400 disabled:border-tpSlate200 disabled:bg-white disabled:cursor-not-allowed',
  /* Filled neutral surface — same shell pattern as toolbar IconButton */
  tertiary:
    'cursor-pointer bg-tpSlate100 text-tpSlate700 hover:bg-tpSlate200 hover:text-tpSlate900 disabled:bg-tpSlate100 disabled:text-tpSlate400 disabled:cursor-not-allowed',
  /* Destructive (delete, remove, end visit cancel) */
  destructive:
    'cursor-pointer text-white bg-tpError500 hover:bg-tpError600 active:bg-tpError700 disabled:bg-tpSlate200 disabled:text-tpSlate400 disabled:cursor-not-allowed',
  /* Transparent surface, only fills on hover — for in-row actions */
  ghost:
    'cursor-pointer bg-transparent text-tpSlate700 hover:bg-tpSlate100 hover:text-tpSlate900 disabled:text-tpSlate400 disabled:cursor-not-allowed',
  /* Inline text link styled as a button */
  link:
    'cursor-pointer bg-transparent text-primary hover:text-primaryHover hover:underline underline-offset-2 disabled:text-tpSlate400 disabled:cursor-not-allowed px-0',
};

const Button = ({
  children,
  name,
  type = 'button',
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const isLink = variant === 'link';
  const baseStyles =
    'rounded-[10px] inline-flex items-center justify-center gap-1.5 font-[600] font-inter transition-all duration-200 focus:outline-none focus-visible:shadow-focusPrimary whitespace-nowrap';
  const widthCls = fullWidth ? 'w-full' : isLink ? '' : 'min-w-[110px]';
  const sizeCls = isLink ? LINK_SIZES[size] || LINK_SIZES.md : SIZES[size] || SIZES.md;

  const renderIcon = (icon) => {
    if (!icon) return null;
    /* Accept either a string (legacy SVG path) or a ReactNode */
    if (typeof icon === 'string') {
      return <img src={icon} alt="" className="w-4 h-4" />;
    }
    return icon;
  };

  return (
    <button
      name={name}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classNames(
        baseStyles,
        widthCls,
        sizeCls,
        VARIANTS[variant] || VARIANTS.primary,
        className
      )}
      {...props}
    >
      {iconLeft && <span className="inline-flex items-center">{renderIcon(iconLeft)}</span>}
      {children}
      {iconRight && <span className="inline-flex items-center">{renderIcon(iconRight)}</span>}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  name: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'destructive', 'ghost', 'link']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  iconLeft: PropTypes.node,
  iconRight: PropTypes.node,
  fullWidth: PropTypes.bool,
  className: PropTypes.string,
};

export default Button;
