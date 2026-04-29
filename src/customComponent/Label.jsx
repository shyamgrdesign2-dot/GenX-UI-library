/**
 * @file Label.jsx
 * @description Reusable label component with optional mandatory indicator
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

function Label({ value, mandatory, ...props }) {
  return (
    <label className="labelPrimary" {...props}>
      {value}
      {mandatory && <span className="mandatory"> *</span>}
    </label>
  );
}

export default Label;
