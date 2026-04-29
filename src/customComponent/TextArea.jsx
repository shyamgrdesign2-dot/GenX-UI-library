/**
 * @file TextArea.jsx
 * @description Multi-line text input — same TP form-control language as Input.jsx
 *              (radius 8, slate-300 border, blue focus + shadow ring, slate-100
 *              disabled fill). Optional character counter when `maxLength` is set.
 * @module CustomComponent
 * @version 1.0.0
 */

import React from 'react';
import classNames from 'classnames';

const TextArea = ({
  name,
  value = '',
  onChange,
  placeholder,
  rows = 4,
  disabled = false,
  error = false,
  maxLength,
  showCounter = false,
  className = '',
  ...rest
}) => {
  const handleChange = (e) => {
    if (typeof onChange === 'function') {
      onChange({
        target: { name, value: e.target.value, type: 'textarea' },
      });
    }
  };

  return (
    <div className="w-full">
      <textarea
        name={name}
        rows={rows}
        value={value ?? ''}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        className={classNames(
          'w-full px-3 py-2 rounded-[10px] font-inter text-[14px] leading-[20px] text-tpSlate900 bg-white border shadow-tpXs placeholder:text-[14px] placeholder:text-tpSlate400 focus:outline-none transition-[color,box-shadow,border-color] resize-y',
          disabled && 'bg-tpSlate100 text-tpSlate400 cursor-not-allowed border-tpSlate200',
          !disabled && error && 'border-tpError400 focus:border-tpError500 focus:shadow-focusError',
          !disabled && !error && 'border-tpSlate200 hover:border-tpSlate400 focus:border-primary focus:shadow-focusPrimary',
          className
        )}
        {...rest}
      />
      {showCounter && maxLength && (
        <div className="flex justify-end mt-1">
          <span className="text-[11px] text-tpSlate500 font-inter">
            {value?.length ?? 0} / {maxLength}
          </span>
        </div>
      )}
    </div>
  );
};

export default TextArea;
