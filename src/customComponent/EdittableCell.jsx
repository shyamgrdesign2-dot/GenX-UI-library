/**
 * @file EdittableCell.jsx
 * @description Inline editable cell component with input/select modes and escape handling
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import { useRef, useEffect } from "react";

const EditableCell = ({
  isEditing,
  value,
  onStartEdit,
  onChange,
  onStopEdit,
  disabled = false,

  //  Select
  type = "input", // "input" | "select"
  SelectComponent,
  selectProps = {},
}) => {
  const inputRef = useRef(null);
  const initialValueRef = useRef(value);

  // store old value when edit starts
  useEffect(() => {
    if (isEditing) {
      initialValueRef.current = value;
    }
  }, [isEditing, value]);

  // auto focus
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  // ---------------- VIEW MODE ----------------
  if (!isEditing) {
    return (
      <div
        className={`px-2 py-1 rounded ${disabled
            ? "text-gray-400 cursor-not-allowed"
            : "cursor-pointer hover:bg-gray-50"
          }`}
        onClick={() => {
          if (!disabled) onStartEdit();
        }}
      >
        {value !== "" && value !== null
          ? value
          : <span className="text-gray-400 italic">Click to edit</span>}
      </div>
    );
  }

  // ---------------- EDIT MODE : SELECT ----------------
  if (type === "select" && SelectComponent) {
    return (
      <SelectComponent
        {...selectProps}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onStopEdit}
      />
    );
  }

  // ---------------- EDIT MODE : INPUT ----------------
  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onStopEdit}
      onKeyDown={(e) => {
        if (e.key === "Enter") onStopEdit();

        if (e.key === "Escape") {
          onChange(initialValueRef.current); // revert
          onStopEdit();
        }
      }}
      className="w-full px-2 py-1 border rounded"
    />
  );
};

export default EditableCell;
