/**
 * @file Input.jsx
 * @description Text input — TP form-control spec
 *              (radius 10 · border slate-300 · shadow-xs · subtle 3 px focus ring at 12 % opacity ·
 *              slate-400 leading icon at 18 px · Inter 14 px text · slate-400 placeholder).
 *
 *              Three sizes match the TP design system constraints:
 *                sm — h32 · text-[13px]
 *                md — h36 · text-[14px]   (default)
 *                lg — h42 · text-[14px]
 *
 *              Backwards compatible: `size` defaults to `md`. All original props
 *              (`type`, `value`, `onChange`, `name`, `icon`, `iconPosition`,
 *              `onIconClick`, `inputType`, `forceCaps`) are preserved verbatim.
 *
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 2.0.0 — exact TP spec, sm/md/lg sizes, subtle focus ring
 */

import React from "react";
import classNames from "classnames";

const SIZES = {
  sm: { h: "h-[32px]", text: "text-[13px]", icon: 16, iconBox: "w-[16px] h-[16px]", padIcon: { left: "pl-9 pr-3", right: "pl-3 pr-9" }, padFlat: "px-3" },
  md: { h: "h-[36px]", text: "text-[14px]", icon: 18, iconBox: "w-[18px] h-[18px]", padIcon: { left: "pl-10 pr-3", right: "pl-3 pr-10" }, padFlat: "px-3" },
  lg: { h: "h-[42px]", text: "text-[14px]", icon: 18, iconBox: "w-[18px] h-[18px]", padIcon: { left: "pl-10 pr-3", right: "pl-3 pr-10" }, padFlat: "px-3" },
};

const Input = ({
  placeholder,
  type = "text",
  value,
  onChange,
  name,
  icon = null,
  iconPosition = "left",
  onIconClick,
  inputType,
  forceCaps = false,
  size = "md",
  error = false,
  disabled = false,
  ...rest
}) => {
  const isPassword = inputType === "password";
  const s = SIZES[size] || SIZES.md;

  const autoAllCaps = (str) => (str && str !== str.toUpperCase() ? str.toUpperCase() : str);

  const handleInputChange = (e) => {
    const inputValue = forceCaps ? autoAllCaps(e.target.value) : e.target.value;
    onChange({
      target: {
        name,
        value: inputValue,
        type: e.target.type,
        checked: e.target.checked,
      },
    });
  };

  const padding = icon ? s.padIcon[iconPosition] : s.padFlat;

  return (
    <div className="relative w-full">
      {icon && iconPosition === "left" && (
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-tpSlate400">
          <img src={icon} alt="" className={s.iconBox} />
        </div>
      )}

      <input
        type={type}
        name={name}
        value={value ?? ""}
        onChange={handleInputChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error || undefined}
        className={classNames(
          "w-full rounded-[10px] py-1 font-inter text-tpSlate900 bg-white shadow-tpXs focus:bg-white focus:outline-none placeholder:text-tpSlate400 transition-[color,box-shadow,border-color] border",
          s.h,
          s.text,
          padding,
          // States
          disabled && "bg-tpSlate100 text-tpSlate400 cursor-not-allowed border-tpSlate200",
          !disabled && error && "border-tpError400 focus:border-tpError500 focus:shadow-focusError",
          !disabled && !error && "border-tpSlate300 hover:border-tpSlate400 focus:border-primary focus:shadow-focusPrimary"
        )}
        {...rest}
      />

      {icon && iconPosition === "right" && (
        <div
          className={classNames(
            "absolute inset-y-0 right-0 flex items-center pr-3 text-tpSlate400",
            isPassword ? "cursor-pointer" : "pointer-events-none"
          )}
          onClick={isPassword ? onIconClick : undefined}
        >
          <img src={icon} alt="" className={s.iconBox} />
        </div>
      )}
    </div>
  );
};

export default Input;
