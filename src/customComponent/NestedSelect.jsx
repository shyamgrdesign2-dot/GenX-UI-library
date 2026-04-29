/**
 * @file NestedSelect.jsx
 * @description Select component with support for nested object value/label paths
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React from "react";

const NestedSelect = ({
  options = [],
  value = null,
  onChange,
  placeholder,
  valueKey = "value",
  labelKey = "label",
  name,
  ...props
}) => {
  // Helper: safely get nested value like option["lab.id"]
  const getNestedValue = (obj, path) => {
    if (!obj || !path) return undefined;
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  };

  // 🔹 Handle selection change
  const handleChange = (e) => {
    const selectedValue = e.target.value;
    const selectedOption = options.find(
      (opt) => String(getNestedValue(opt, valueKey)) === selectedValue
    );

    if (onChange && selectedOption) {
      onChange({
        target: {
          name,
          value: selectedOption, // ✅ return full parent object
        },
      });
    }
  };

  // 🔹 Ensure current value is in options (for controlled Select)
  const finalOptions = [...options];
  const currentValue =
    value && typeof value === "object" ? getNestedValue(value, valueKey) : value;

  if (
    value &&
    typeof value === "object" &&
    Object.keys(value).length > 0 &&
    !finalOptions.some(
      (opt) => getNestedValue(opt, valueKey) === getNestedValue(value, valueKey)
    )
  ) {
    finalOptions.unshift(value);
  }

  // 🔹 Compute selected value
  const selectedValue =
    typeof value === "object"
      ? getNestedValue(value, valueKey) ?? ""
      : value ?? "";

  return (
    <select
      value={selectedValue}
      onChange={handleChange}
      className="custom-select"
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}

      {finalOptions.map((option, index) => (
        <option key={index} value={getNestedValue(option, valueKey)}>
          {getNestedValue(option, labelKey) ?? getNestedValue(option, valueKey)}
        </option>
      ))}
    </select>
  );
};

export default NestedSelect;
