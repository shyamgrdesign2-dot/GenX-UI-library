/**
 * @file InputSearch.jsx
 * @description Autocomplete input — TP design system pattern (radius 10, slate-300
 *              border, slate-400 search adornment via the in-library Icon set,
 *              subtle focus ring at 12 % opacity). Suggestions dropdown renders below
 *              the input with shadow-tpMd, slate-200 hairline rows, and a TP-blue 50
 *              hover surface. Includes a debounced loading spinner inside the field.
 *
 *              Sizes: sm · md · lg — same scale as Input.
 *              Backwards compatible — original props (`placeholder`, `value`, `name`,
 *              `iconPosition`, `fetchSuggestions`, `valueKey`, `onSelect`, `onChange`)
 *              all preserved.
 *
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 2.0.0 — TP autocomplete styling
 */

import React, { useState, useEffect, useRef } from "react";
import classNames from "classnames";
import useOutsideClick from "../hooks/useOutsideClick";
import Icon from "./Icon";

const SIZES = {
  sm: { h: "h-[32px]", text: "text-[13px]", icon: 14, leftPad: "pl-8 pr-9", rightPad: "pl-3 pr-9" },
  md: { h: "h-[36px]", text: "text-[14px]", icon: 16, leftPad: "pl-9 pr-10", rightPad: "pl-3 pr-10" },
  lg: { h: "h-[42px]", text: "text-[14px]", icon: 16, leftPad: "pl-9 pr-10", rightPad: "pl-3 pr-10" },
};

function InputSearch({
  placeholder,
  type = "text",
  name,
  value = "",
  iconPosition = "right",
  fetchSuggestions,
  valueKey = "label",
  onSelect,
  onChange,
  size = "md",
  disabled = false,
  emptyMessage = "No matches",
  ...rest
}) {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const dropdownRef = useOutsideClick(() => setShowSuggestions(false));
  const isUserTyping = useRef(false);
  const s = SIZES[size] || SIZES.md;

  useEffect(() => {
    if (!isUserTyping.current) {
      setInputValue(value || "");
    }
  }, [value]);

  useEffect(() => {
    if (!isUserTyping.current) return;

    if (inputValue && inputValue.length >= 2) {
      const delayDebounce = setTimeout(() => {
        setIsLoading(true);
        Promise.resolve(fetchSuggestions(inputValue))
          .then((data) => {
            setSuggestions(Array.isArray(data) ? data : []);
            setShowSuggestions(true);
            setActiveIdx(-1);
          })
          .finally(() => setIsLoading(false));
      }, 300);

      return () => clearTimeout(delayDebounce);
    }
    setSuggestions([]);
    setShowSuggestions(false);
  }, [inputValue, fetchSuggestions]);

  const getDisplayLabel = (item) => {
    if (!item) return "";
    if (typeof valueKey === "function") return valueKey(item);
    if (typeof valueKey === "string") return item[valueKey] ?? "";
    return "";
  };

  const handleSelect = (item) => {
    isUserTyping.current = false;
    setInputValue(getDisplayLabel(item));
    setSuggestions([]);
    setShowSuggestions(false);
    if (onSelect) onSelect(item);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    isUserTyping.current = true;
    setInputValue(val);
    if (onChange) onChange(e);
    if (val === "") {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" && activeIdx >= 0) {
      e.preventDefault();
      handleSelect(suggestions[activeIdx]);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const padding = iconPosition === "left" ? s.leftPad : s.rightPad;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {iconPosition === "left" && (
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-tpSlate400">
          <Icon name="search" size={s.icon} />
        </div>
      )}

      <input
        type={type}
        name={name}
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          isUserTyping.current = true;
          if (suggestions.length > 0) setShowSuggestions(true);
        }}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        className={classNames(
          "w-full rounded-[10px] py-1 font-inter text-tpSlate900 bg-white shadow-tpXs border border-tpSlate300 hover:border-tpSlate400 focus:bg-white focus:border-primary focus:outline-none focus:shadow-focusPrimary placeholder:text-tpSlate400 disabled:bg-tpSlate100 disabled:text-tpSlate400 disabled:cursor-not-allowed transition-[color,box-shadow,border-color]",
          s.h,
          s.text,
          padding
        )}
        {...rest}
      />

      {iconPosition === "right" && (
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-tpSlate400">
          {isLoading ? (
            <span
              className="w-4 h-4 rounded-full animate-spin border-2 border-transparent"
              style={{ borderTopColor: "var(--color-primary)", borderRightColor: "var(--color-primary)" }}
            />
          ) : (
            <Icon name="search" size={s.icon} />
          )}
        </div>
      )}

      {showSuggestions && (
        <ul
          className="absolute z-50 mt-1.5 w-full bg-white border border-tpSlate200 rounded-[10px] shadow-tpMd max-h-60 overflow-y-auto custom-scrollbar font-inter"
          role="listbox"
        >
          {suggestions.length === 0 && !isLoading ? (
            <li className="px-3 py-2 text-[13px] text-tpSlate400 italic">{emptyMessage}</li>
          ) : (
            suggestions.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <li
                  key={idx}
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => handleSelect(item)}
                  className={classNames(
                    "px-3 py-2 text-[13px] cursor-pointer transition-colors",
                    active
                      ? "bg-tpBlue50 text-tpBlue700 font-[500]"
                      : "text-tpSlate900 hover:bg-tpSlate50",
                    idx !== suggestions.length - 1 && "border-b border-tpSlate100"
                  )}
                >
                  {getDisplayLabel(item)}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}

export default InputSearch;
