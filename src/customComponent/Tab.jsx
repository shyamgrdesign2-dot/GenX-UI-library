/**
 * @file Tab.jsx
 * @description Tab navigation — TP styled pill tabs with TP Blue active treatment.
 *              Constraint: tabs ALWAYS render in a single horizontal line. When the
 *              total width exceeds the container, the row scrolls horizontally instead
 *              of wrapping to a second line.
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.1.0 — TP styling, single-line constraint
 */

import React from "react";

function Tab({ tabs, activeTab, onChange }) {
  return (
    <div className="border-b border-tpSlate200 pb-2 overflow-x-auto custom-scrollbar font-inter">
      <div className="flex gap-1.5 items-center w-max">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => onChange(tab)}
            className={`shrink-0 whitespace-nowrap px-4 py-2 text-[13px] rounded-[20px] cursor-pointer transition-all duration-200 font-[600] ${
              activeTab === tab
                ? "text-tpBlue700 bg-tpBlue50 ring-1 ring-tpBlue200"
                : "bg-tpSlate100 text-tpSlate600 hover:text-tpSlate900 hover:bg-tpSlate200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Tab;
