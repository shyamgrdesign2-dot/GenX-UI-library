/**
 * @file SearchBar.jsx
 * @description Search input — matches `tp-rxpad-search-input.tsx` from the
 *              TP Design System: radius 10, border slate-300, slate-400 search
 *              icon at 16–18 px, subtle 3 px focus ring at 12 % opacity.
 *
 *              Sizes:  sm (h32) · md (h36) · lg (h42, matches the rxpad spec).
 *
 *              Backwards-compatible: `size` defaults to `md`, every original prop
 *              (`placeholder`, `value`, `onChange`) preserved.
 *
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 2.0.0 — exact tp-rxpad-search-input spec
 */

import React from "react";
import classNames from "classnames";
import Icon from "./Icon";

const SIZES = {
  sm: { h: "h-[32px]", text: "text-[13px]", icon: 14, leadPad: "pl-8 pr-3" },
  md: { h: "h-[36px]", text: "text-[14px]", icon: 16, leadPad: "pl-9 pr-3" },
  lg: { h: "h-[42px]", text: "text-[14px]", icon: 16, leadPad: "pl-9 pr-3" },
};

const SearchInput = ({
  placeholder = "Search here...",
  onChange,
  value,
  size = "md",
  disabled = false,
  ...props
}) => {
  const s = SIZES[size] || SIZES.md;
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-tpSlate400">
        <Icon name="search" size={s.icon} color="currentColor" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={classNames(
          "w-full bg-white border border-tpSlate300 rounded-[10px] shadow-tpXs text-tpSlate900 placeholder:text-tpSlate400 font-inter hover:border-tpSlate400 focus:outline-none focus:border-primary focus:shadow-focusPrimary disabled:bg-tpSlate100 disabled:text-tpSlate400 disabled:cursor-not-allowed transition-[color,box-shadow,border-color]",
          s.h,
          s.text,
          s.leadPad
        )}
        {...props}
      />
    </div>
  );
};

export default SearchInput;
