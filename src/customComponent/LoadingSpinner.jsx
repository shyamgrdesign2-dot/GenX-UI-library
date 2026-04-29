/**
 * @file LoadingSpinner.jsx
 * @description Customizable spinning loader with size, color, and speed options
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React from "react";
import PropTypes from "prop-types";

const LoadingSpinner = ({
  size = "md",
  color = "primary",
  thickness = "2",
  speed = "0.75s",
  className = "",
  wrapperClassName = "",
  ariaLabel = "Loading",
}) => {
  // Map size prop to Tailwind classes
  const sizeClasses = {
    xs: "w-4 h-4",
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  // Map color prop to Tailwind border colors
  const colorClasses = {
    primary: "border-primary",
    red: "border-red-500",
    green: "border-green-500",
    gray: "border-gray-500",
    purple: "border-purple-500",
    yellow: "border-yellow-500",
  };

  // Dynamic styles for the spinner
  const spinnerStyles = {
    borderWidth: `${thickness}px`,
    animationDuration: speed,
  };

  return (
    <div
      className={`flex items-center justify-center ${wrapperClassName}`}
      role="status"
      aria-label={ariaLabel}
    >
      <div
        className={`inline-block ${sizeClasses[size] || "w-8 h-8"
          } animate-spin rounded-full border-4 border-solid ${colorClasses[color] || "border-blue-500"
          } border-r-transparent ${className}`}
        style={spinnerStyles}
      >
        <span className="sr-only">{ariaLabel}</span>
      </div>
    </div>
  );
};

// PropTypes for type checking
LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]),
  color: PropTypes.oneOf([
    "primary",
    "red",
    "green",
    "gray",
    "purple",
    "yellow",
  ]),
  thickness: PropTypes.string,
  speed: PropTypes.string,
  className: PropTypes.string,
  wrapperClassName: PropTypes.string,
  ariaLabel: PropTypes.string,
};

export default LoadingSpinner;
