/**
 * @file MultiSelect.jsx
 * @description Multi-selection dropdown with search, reset, and apply functionality
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Button from "./Button";
import Icon from "./Icon";
import Portal from "./Portal";
import { useRef } from "react";

function MultiSelect({
  title = "Multiselect",
  options = [],
  value = [],
  onChange,
  valueKey = "",
  labelKey = "", // optional keys for object options
  placeholder = "Select...",
  name,
  open = false,
  disabled = false,
  onToggle = () => { },
  onReset = () => { },
}) {
  
const triggerRef = useRef();
const dropdownRef = useRef();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTemp, setSelectedTemp] = useState(new Set());


  const [dropdownPos, setDropdownPos] = useState({
  top: 0,
  left: 0,
  width: 0
});

useEffect(() => {
  const updatePosition = () => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();

    setDropdownPos({
      top: rect.bottom + 5,
      left: rect.left,
      width: rect.width
    });
  };

  if (open) {
    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
  }

  return () => {
    window.removeEventListener("scroll", updatePosition, true);
    window.removeEventListener("resize", updatePosition);
  };
}, [open]);


//handling outside click here because of portals
useEffect(() => {
  const handleClickOutside = (e) => {
    if (
      triggerRef.current &&
      !triggerRef.current.contains(e.target) &&
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target)
    ) {
      onToggle(false); // close
    }
  };

  if (open) {
    document.addEventListener("mousedown", handleClickOutside);
  }

  return () =>
    document.removeEventListener("mousedown", handleClickOutside);
}, [open]);



  // Helper to get label or value from option based on keys or type
  const getLabelValue = (opt, index, isLabel = true) => {
    if (typeof opt === "string") {
      // If option is string, label and value are same as string
      return opt;
    }
    if (Array.isArray(opt)) {
      // If option is an array, get by index (less common)
      return opt[index] ?? `Option ${index + 1}`;
    }
    // option is object
    if (isLabel) {
      if (labelKey && opt[labelKey] !== undefined) return opt[labelKey];
      // fallback to valueKey if labelKey missing
      if (valueKey && opt[valueKey] !== undefined) return opt[valueKey];
    } else {
      if (valueKey && opt[valueKey] !== undefined) return opt[valueKey];
      // fallback to labelKey if valueKey missing
      if (labelKey && opt[labelKey] !== undefined) return opt[labelKey];
    }
    // fallback string
    return `Option ${index + 1}`;
  };

  // Update selectedTemp when value or options change and dropdown closes
  useEffect(() => {
    if (!open) {
      if (Array.isArray(value) && value.length > 0 && Array.isArray(options)) {
        // Match value items with options by valueKey or string equality
        const matchedOptions = value
          .map((val) => {
            if (typeof val === "object" && val !== null && valueKey) {
              return options.find((opt) => opt[valueKey] === val[valueKey]);
            }
            // for string values or no valueKey
            if (typeof val === "string") {
              return options.find((opt) =>
                typeof opt === "string" ? opt === val
                  : valueKey ? opt[valueKey] === val
                    : false
              );
            }
            return null;
          })
          .filter(Boolean);

        const newSet = new Set(matchedOptions);

        if (
          selectedTemp.size !== newSet.size ||
          !Array.from(selectedTemp).every((item) => newSet.has(item))
        ) {
          setSelectedTemp(newSet);
        }
      } else {
        if (selectedTemp.size > 0) {
          setSelectedTemp(new Set());
        }
      }
      setSearchTerm(""); // reset search when dropdown closes
    }
  }, [open, value, options, valueKey, selectedTemp]);

  // Toggle select/unselect option
  const toggleSelection = (option) => {
    const newSet = new Set(selectedTemp);

    const exists = Array.from(newSet).some((item) => {
      if (typeof item === "string" && typeof option === "string") {
        return item === option;
      } else if (typeof item === "object" && typeof option === "object" && valueKey) {
        return item[valueKey] === option[valueKey];
      }
      return false;
    });

    if (exists) {
      for (let item of newSet) {
        if (
          (typeof item === "string" && typeof option === "string" && item === option) ||
          (typeof item === "object" && typeof option === "object" && valueKey && item[valueKey] === option[valueKey])
        ) {
          newSet.delete(item);
          break;
        }
      }
    } else {
      newSet.add(option);
    }
    setSelectedTemp(newSet);
  };

  // Check if option is selected
  const isSelected = (option) => {
    return Array.from(selectedTemp).some((item) => {
      if (typeof item === "string" && typeof option === "string") {
        return item === option;
      } else if (typeof item === "object" && typeof option === "object" && valueKey) {
        return item[valueKey] === option[valueKey];
      }
      return false;
    });
  };

  // Filter options by search term on label
  const filteredOptions = options.filter((opt, i) => {
    const label = getLabelValue(opt, i, true);
    return label.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="relative custom-select cursor-pointer w-full z-100">
      <div
        ref={triggerRef}
        onClick={() => {
          if (!disabled) {
            onToggle();
          }
        }}
        className="select-display flex items-center truncate mr-2 w-full"
      >
        <span
          className="truncate"
          style={{ color: value?.length > 0 ? '#171725' : '#92929D' }}
        >
          {value?.length > 0
            ? value
              .map((opt, i) => {
                if (typeof opt === "string") return opt;
                return getLabelValue(opt, i, true);
              })
              .join(", ")
            : placeholder}
        </span>
      </div>

      {open && (
        <Portal>
          <div
            ref={dropdownRef}
            className="fixed z-[9999] bg-white rounded shadow-lg p-3"
            style={{
              top: dropdownPos.top,
              left: dropdownPos.left
            }}
          >
            <div className="headerPrimary text-xs mb-2">{title}</div>
            <div className="relative mb-2">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-tpSlate400 pointer-events-none">
                <Icon name="search" size={15} />
              </span>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 w-full border border-tpSlate200 rounded-[8px] text-[13px] text-tpSlate800 placeholder:text-tpSlate400 focus:outline-none focus:border-primary focus:shadow-focusPrimary transition-[border-color,box-shadow]"
              />
            </div>

            <div className="space-y-2 max-h-[180px] custom-scrollbar overflow-auto">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt, i) => (
                  <label
                    key={
                      typeof opt === "string"
                        ? opt
                        : valueKey && opt[valueKey]
                          ? opt[valueKey]
                          : i
                    }
                    className="flex items-center gap-3 px-3 py-1.5 hover:bg-gray-100 rounded text-xs cursor-pointer text-black"
                  >
                    <input
                      type="checkbox"
                      checked={isSelected(opt)}
                      onChange={() => toggleSelection(opt)}

                    />
                    {getLabelValue(opt, i, true)}
                  </label>
                ))
              ) : (
                <p className="text-sm text-gray-400 text-center">No options found</p>
              )}
            </div>

            <div className="flex justify-between items-center pt-3 space-x-2">
              <Button
                onClick={() => {
                  onReset();
                  setSelectedTemp(new Set());
                  setSearchTerm("");
                }}
                className="btn-secondary"
              >
                Reset
              </Button>
              <Button
                onClick={() => {
                  if (typeof onChange === "function") {
                    const selectedObjects = Array.from(selectedTemp);
                    onChange({ target: { name, value: selectedObjects } });
                  }
                  onToggle(false);
                }}
                className="btn-primary"
              >
                Apply
              </Button>
            </div>
          </div>
        </Portal>
      )}
    </div>
  );
}

MultiSelect.propTypes = {
  options: PropTypes.array.isRequired,
  value: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.object])
  ),
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  name: PropTypes.string,
  open: PropTypes.bool,
  onToggle: PropTypes.func,
  valueKey: PropTypes.string,
  labelKey: PropTypes.string,
  disabled: PropTypes.bool,
  onReset: PropTypes.func,
};

export default MultiSelect;
