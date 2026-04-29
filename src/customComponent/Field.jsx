/**
 * @file Field.jsx
 * @description Convenience wrapper that pairs `Label` with any form control
 *              (Input, Select, TextArea, etc.) and an optional helper / error message.
 *              Use this when you want a stack of [Label · Control · helper] without
 *              repeating spacing utility classes everywhere.
 *
 *              Usage:
 *                <Field label="Email" mandatory error="Required">
 *                  <Input ... />
 *                </Field>
 *
 * @module CustomComponent
 * @version 1.0.0
 */

import React from 'react';
import Label from './Label';

const Field = ({
  label,
  mandatory = false,
  htmlFor,
  helper,
  error,
  children,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {label && (
        <Label value={label} mandatory={mandatory} htmlFor={htmlFor} />
      )}
      {children}
      {error ? (
        <span className="errorLabel">{error}</span>
      ) : helper ? (
        <span className="font-inter text-[11px] text-tpSlate500 leading-[16px]">{helper}</span>
      ) : null}
    </div>
  );
};

export default Field;
