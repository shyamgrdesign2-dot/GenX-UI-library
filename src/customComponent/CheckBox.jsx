/**
 * @file CheckBox.jsx
 * @description Reusable checkbox input component
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React from 'react';

const Checkbox = ({ checked, onChange, ...props }) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="custom-checkbox"
      {...props}
    />
  );
};

export default Checkbox;

