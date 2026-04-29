/**
 * @file Table.jsx
 * @description Reusable data table aligned to the TP Design System
 *              (`components/tp-ui/tp-clinical-table.tsx`):
 *
 *                Container       1 px TP Slate 200 border, 12 px radius (top + bottom)
 *                Header bg       TP Slate 100 (#F1F1F5)
 *                Header text     Inter 12 px, Semi-Bold, uppercase, TP Slate 700
 *                Header align    LEFT (per design system, never centered)
 *                Row bg          white
 *                Row hover       TP Slate 50
 *                Row border      1 px TP Slate 100 bottom · last row: none
 *                Cell text       Inter 13 px, TP Slate 900, left-aligned
 *                Loading         Shimmer rows (no spinner)
 *                Empty           Centered slate-500 message
 *
 *              Backwards compatible: original `columns`, `data`, `loading`,
 *              `theadStyle`, `tbodyStyle`, `thStyle` props preserved.
 *
 *              `columns[*].align` — optional per-column override ("left" | "center" | "right").
 *              Defaults to "left" to match the TP design system convention.
 *
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 2.0.0 — TP clinical-table parity
 */

import React, { useState } from "react";
import classNames from "classnames";
import Icon from "./Icon";

const alignClass = (align) => {
  if (align === "right") return "text-right";
  if (align === "center") return "text-center";
  return "text-left";
};

const Table = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = "No records found",
  theadStyle,
  tbodyStyle,
  thStyle,
  className,
}) => {
  const cols = columns.length || 1;

  return (
    <div
      className={classNames(
        "relative w-full overflow-x-auto rounded-[12px] border border-tpSlate200 bg-white shadow-tpXs",
        className
      )}
    >
      <table className="w-full caption-bottom font-inter">
        <thead style={theadStyle}>
          <tr className="border-b border-tpSlate200" style={{ background: "#F1F1F5" }}>
            {columns.map((column, index) => (
              <th
                key={index}
                style={{
                  width: column.width,
                  minWidth: column.minWidth,
                  ...thStyle,
                }}
                className={classNames(
                  "h-10 px-3 align-middle font-[600] text-[12px] tracking-wide uppercase text-tpSlate700 whitespace-nowrap",
                  alignClass(column.align ?? "left")
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody style={tbodyStyle}>
          {loading ? (
            // Shimmer rows — wave animation from SkeletonLoader.
            <>
              <style>{`@keyframes tpShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
              {[...Array(5)].map((_, rowIndex) => (
                <tr
                  key={`shimmer-${rowIndex}`}
                  className={classNames(
                    rowIndex !== 4 && "border-b border-tpSlate100"
                  )}
                >
                  {columns.map((_, colIndex) => (
                    <td key={colIndex} className="px-3 py-3 align-middle">
                      <div
                        style={{
                          height: 12,
                          width: `${55 + ((rowIndex + colIndex * 2) % 3) * 12}%`,
                          borderRadius: 6,
                          background:
                            "linear-gradient(90deg, #F1F1F5 25%, #E2E2EA 50%, #F1F1F5 75%)",
                          backgroundSize: "200% 100%",
                          animation: "tpShimmer 1.5s infinite ease-in-out",
                        }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </>
          ) : data?.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={classNames(
                  "transition-colors hover:bg-tpSlate50",
                  rowIndex !== data.length - 1 && "border-b border-tpSlate100"
                )}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className={classNames(
                      "px-3 py-2.5 align-middle text-[13px] text-tpSlate900 whitespace-nowrap",
                      alignClass(column.align ?? "left")
                    )}
                  >
                    {column.render
                      ? column.render(row, rowIndex)
                      : typeof column.accessor === "function"
                        ? column.accessor(row)
                        : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={cols}
                className="px-4 py-10 text-center text-[13px] text-tpSlate500 font-inter"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Three-dot row action menu — TP styled.
const ActionDropdown = ({ options = [] }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (callback) => {
    if (callback) callback();
    setIsOpen(false);
  };

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        className="w-8 h-8 inline-flex items-center justify-center rounded-[8px] text-tpSlate500 hover:text-tpSlate900 hover:bg-tpSlate100 transition-colors"
        aria-label="Row actions"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v.01M12 12v.01M12 18v.01" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-tpSlate200 rounded-[10px] shadow-tpMd z-10 py-1 font-inter">
          {options?.map((option, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => handleClick(option?.onClick)}
              className="flex items-center gap-2 w-full text-left px-3 py-2 text-[13px] text-tpSlate700 hover:bg-tpSlate50 hover:text-tpSlate900 transition-colors"
            >
              {option?.icon && (
                typeof option.icon === "string" ? (
                  <img src={option.icon} alt="" className="w-4 h-4" />
                ) : (
                  option.icon
                )
              )}
              {option?.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Status pill — flips between TP Success / TP Error based on status text.
const StatusBadge = ({ status }) => {
  const normalized = status?.toString().toLowerCase();
  const isPositive =
    normalized === "active" || normalized === "yes" || normalized === "true";

  return (
    <span
      className={classNames(
        "px-2.5 py-0.5 rounded-full text-[11px] font-[600] font-inter text-center min-w-[72px] inline-block",
        isPositive
          ? "bg-tpSuccess100 text-tpSuccess700"
          : "bg-tpError100 text-tpError700"
      )}
    >
      {status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()}
    </span>
  );
};

export default Table;
export { ActionDropdown, StatusBadge };
