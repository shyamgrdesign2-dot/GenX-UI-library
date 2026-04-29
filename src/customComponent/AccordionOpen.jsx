/**
 * @file AccordionOpen.jsx
 * @description Lightweight accordion with TP-violet "informative" header gradient.
 *              Header layout: title on the LEFT, arrow icon on the RIGHT (TP convention).
 *              Arrow uses the in-library Icon set (`arrow-up-square`) — rotates 180°
 *              between open and closed states.
 *
 *              `tone` prop controls the header tint:
 *                - 'violet' (default, informative — TP Violet 50→100 gradient)
 *                - 'blue'   (primary informational — TP Blue 50→100 gradient)
 *                - 'success'
 *                - 'neutral' (TP Slate 50→100 gradient)
 *
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.2.0 — TP violet gradient, right-side arrow, in-library Icon
 */

import React, { useState, useEffect } from "react";
import Icon from "./Icon";

/* Subtle top→bottom fade: header surface starts at the tone tint (top) and
 * blends into pure white at the bottom edge so it merges seamlessly with
 * the body content below. No border, no shadow — visual weight comes only
 * from the gradient. */
const TONES = {
  blue: {
    bg: 'linear-gradient(180deg, #D8D8FA 0%, #EEEEFF 60%, #FFFFFF 100%)',
    title: '#2E2D96',
    arrow: '#4B4AD5',
  },
  violet: {
    bg: 'linear-gradient(180deg, #EDDFF7 0%, #FAF5FE 60%, #FFFFFF 100%)',
    title: '#572A81',
    arrow: '#703A9E',
  },
  success: {
    bg: 'linear-gradient(180deg, #D1FAE5 0%, #ECFDF5 60%, #FFFFFF 100%)',
    title: '#065F46',
    arrow: '#047857',
  },
  neutral: {
    bg: 'linear-gradient(180deg, #F1F1F5 0%, #FAFAFB 60%, #FFFFFF 100%)',
    title: '#171725',
    arrow: '#545460',
  },
};

const AccordionOpen = ({ title, children, defaultOpen = true, tone = 'blue' }) => {
  const [open, setOpen] = useState(defaultOpen);
  const [overflow, setOverflow] = useState("hidden");
  const t = TONES[tone] ?? TONES.blue;

  useEffect(() => {
    let timeout;
    if (open) {
      timeout = setTimeout(() => setOverflow("visible"), 300);
    } else {
      setOverflow("hidden");
    }
    return () => clearTimeout(timeout);
  }, [open]);

  return (
    <div
      className="rounded-[12px] flex flex-col bg-white overflow-hidden"
      style={{ border: '0.5px solid rgba(75, 74, 213, 0.18)' }}
    >
      {/* Header — gradient surface (no shadow), title left, arrow right.
          Outer wrapper carries a subtle 0.5 px TP-blue stroke at ~18 % opacity. */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between px-4 py-2.5 cursor-pointer focus:outline-none rounded-[12px] transition-colors"
        style={{ background: t.bg }}
        aria-expanded={open}
      >
        <span
          className="font-mulish text-[14px] font-[700] leading-[20px]"
          style={{ color: t.title, letterSpacing: '-0.1px' }}
        >
          {title}
        </span>

        <span
          className="inline-flex transition-transform duration-300"
          style={{
            color: t.arrow,
            transform: open ? 'rotate(0deg)' : 'rotate(180deg)',
          }}
          aria-hidden
        >
          <Icon name="arrow-up-square" size={20} />
        </span>
      </button>

      {/* Body */}
      <div
        className="grid transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div style={{ overflow, minWidth: 0 }}>
          <div className="w-full bg-white flex flex-col gap-2 px-4 py-3 font-inter text-[13px] leading-[18px] text-tpSlate700">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccordionOpen;
