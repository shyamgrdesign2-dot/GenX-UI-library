/**
 * @file Select.jsx
 * @description Reusable dropdown select component with object/value return modes
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

const Select = ({
  options = [],
  value = null,
  onChange,
  placeholder,
  valueKey = "value",
  labelKey = "label",
  returnFullObject = true,
  name,
  ...props
}) => {
  const handleChange = (e) => {
    const selectedValue = e.target.value;
    const selectedOption = options.find(
      (option) => String(option[valueKey]) === selectedValue
    );
    if (onChange && selectedOption) {
      onChange({
        target: {
          name,
          value: returnFullObject ? selectedOption : selectedOption[valueKey],
        },
      });
    }
  };

  // Prepare the list including fallback selected value
  const finalOptions = [...options];

  if (value && !returnFullObject && !finalOptions.some(opt => opt[valueKey] === value)) {
    finalOptions.unshift({ [valueKey]: value, [labelKey]: value });
  }

  if (
    returnFullObject &&
    value &&
    typeof value === "object" &&
    Object.keys(value).length > 0 &&                  // Check object is not empty
    value[valueKey] !== undefined &&                 // valueKey exists on value
    !finalOptions.some((opt) => opt[valueKey] === value[valueKey])
  ) {
    finalOptions.unshift(value);
  }

  const selectedValue =
    value !== null && value !== undefined
      ? typeof value === "object" && value[valueKey] !== undefined
        ? value[valueKey]
        : typeof value === "string" || typeof value === "number" || typeof value === "boolean"
          ? value
          : ""
      : "";

  return (
    <select
      value={selectedValue}
      onChange={handleChange}
      className="custom-select disabled:bg-[#e9ecef] disabled:cursor-not-allowed"
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}

      {finalOptions.map((option, index) => (
        <option key={index} value={option[valueKey]}>
          {option[labelKey] ?? option[valueKey]}
        </option>
      ))}
    </select>
  );
};

export default Select;
