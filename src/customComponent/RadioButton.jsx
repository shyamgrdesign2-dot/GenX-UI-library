/**
 * @file RadioButton.jsx
 * @description Radio button group component with object/value return modes
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

const RadioButton = ({
  options = [],
  value = null,
  onChange,
  valueKey = "value",
  labelKey = "label",
  name,
  returnFullObject = true,
  disabled = false,
  ...props
}) => {
  const handleChange = (e) => {
    let selectedValue = e.target.value;

    // Convert string "true"/"false" → boolean
    if (selectedValue === "true") selectedValue = true;
    if (selectedValue === "false") selectedValue = false;

    const selectedOption = options.find(
      (option) => String(option[valueKey]) === String(e.target.value)
    );

    if (onChange) {
      onChange({
        target: {
          name,
          value: returnFullObject ? selectedOption : selectedValue,
        },
      });
    }
  };

  const selectedValue =
    value && typeof value === "object" && value[valueKey] !== undefined
      ? value[valueKey]
      : value ?? "";

  return (
    <div className="flex flex-row gap-6 items-center" style={{ fontFamily: "var(--font-inter)" }} {...props}>
      {options.map((option, index) => {
        const isChecked = String(selectedValue) === String(option[valueKey]);
        return (
          <label
            key={index}
            className="flex items-center gap-2 cursor-pointer select-none"
          >
            <span
              className="w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 transition-colors"
              style={{
                border: isChecked ? '2px solid var(--color-primary)' : '1.5px solid #C5C5D0',
              }}
            >
              {isChecked && (
                <span
                  className="w-[9px] h-[9px] rounded-full"
                  style={{ backgroundColor: "var(--color-primary)" }}
                />
              )}
            </span>
            <span style={{ color: "#171725", fontSize: "13px", fontFamily: "var(--font-inter)", fontWeight: 500 }}>
              {option[labelKey] ?? option[valueKey]}
            </span>
            <input
              type="radio"
              name={name}
              value={String(option[valueKey])}
              checked={isChecked}
              onChange={handleChange}
              disabled={disabled}
              className="hidden"
            />
          </label>
        );
      })}
    </div>
  );
};

export default RadioButton;
