/**
 * @file Switch.jsx
 * @description On/off toggle — TP styled. Sizes: sm (28×16), md (36×20), lg (44×24).
 *              Off state uses TP Slate 300 track; on state uses TP Blue 500.
 *              Optional left-side label with mandatory indicator.
 * @module CustomComponent
 * @version 1.0.0
 */

import React from 'react';
import classNames from 'classnames';

const TRACK = {
  sm: 'w-[28px] h-[16px]',
  md: 'w-[36px] h-[20px]',
  lg: 'w-[44px] h-[24px]',
};

const KNOB = {
  sm: 'w-[12px] h-[12px]',
  md: 'w-[16px] h-[16px]',
  lg: 'w-[20px] h-[20px]',
};

const TRANSLATE = {
  sm: 'translate-x-[12px]',
  md: 'translate-x-[16px]',
  lg: 'translate-x-[20px]',
};

const Switch = ({
  checked = false,
  onChange,
  size = 'md',
  disabled = false,
  label,
  description,
  name,
  className = '',
  ...rest
}) => {
  const handleClick = () => {
    if (disabled) return;
    if (typeof onChange === 'function') {
      onChange({ target: { name, checked: !checked, type: 'checkbox', value: !checked } });
    }
  };

  return (
    <label
      className={classNames(
        'inline-flex items-start gap-2.5 select-none font-inter',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className
      )}
      {...rest}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        onClick={handleClick}
        disabled={disabled}
        className={classNames(
          'relative shrink-0 rounded-full transition-colors duration-200 focus:outline-none focus-visible:shadow-focusPrimary',
          TRACK[size],
          checked ? 'bg-primary' : 'bg-tpSlate300',
          disabled && 'opacity-50'
        )}
      >
        <span
          className={classNames(
            'absolute top-1/2 left-0.5 -translate-y-1/2 rounded-full bg-white shadow-tpXs transition-transform duration-200',
            KNOB[size],
            checked && TRANSLATE[size]
          )}
        />
      </button>
      {(label || description) && (
        <span className="flex flex-col">
          {label && (
            <span className="text-[13px] font-[500] text-tpSlate900 leading-[18px]">{label}</span>
          )}
          {description && (
            <span className="text-[12px] text-tpSlate500 leading-[16px] mt-0.5">{description}</span>
          )}
        </span>
      )}
    </label>
  );
};

export default Switch;
