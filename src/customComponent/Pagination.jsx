/**
 * @file Pagination.jsx
 * @description Pagination component with page navigation buttons and dropdown selector
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React from "react";
import PropTypes from "prop-types";

const Pagination = ({
  totalItems = 0,
  itemsPerPage = 10,
  currentPage = 1,
  onPageChange = () => { },
  maxPagesToShow = 5,
}) => {
  // Calculate total pages
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Ensure currentPage is within bounds
  const validatedCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  // Generate page numbers with ellipsis for the left part
  const getPageNumbers = () => {
    const pages = [];
    const halfMax = Math.floor(maxPagesToShow / 2);
    let startPage = Math.max(1, validatedCurrentPage - halfMax);
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    // Adjust startPage if endPage is at the maximum
    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    // Always show the first page
    pages.push(1);

    // Add ellipsis if there's a gap between page 1 and startPage
    if (startPage > 2) {
      pages.push("...");
    }

    // Add pages between startPage and endPage
    for (let i = startPage; i <= endPage; i++) {
      if (i !== 1 && i !== totalPages) {
        pages.push(i);
      }
    }

    // Add ellipsis if there's a gap between endPage and the last page
    if (endPage < totalPages - 1) {
      pages.push("...");
    }

    // Always show the last page if not already included
    if (endPage < totalPages) {
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  // Generate array of all page numbers for the dropdown (right part)
  const allPageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Handle page change from buttons (left part)
  const handlePageChange = (page) => {
    if (
      page !== "..." &&
      page !== validatedCurrentPage &&
      page >= 1 &&
      page <= totalPages
    ) {
      onPageChange(page);
    }
  };

  // Handle page change from dropdown (right part)
  const handleDropdownPageChange = (e) => {
    const page = parseInt(e.target.value, 10);
    if (page !== validatedCurrentPage) {
      onPageChange(page);
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-transparent rounded-lg font-inter">
      {/* Left Part: Items Per Page and Page Buttons */}
      <div className="flex items-center space-x-4">
        {/* Page Buttons */}
        <div className="flex items-center space-x-1">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(validatedCurrentPage - 1)}
            disabled={validatedCurrentPage === 1}
            className={`h-[36px] px-3 text-[14px] font-[500] border border-tpSlate200 rounded-l-[8px] transition-colors ${validatedCurrentPage === 1
                ? "bg-tpSlate50 text-tpSlate400 cursor-not-allowed"
                : "bg-white text-tpSlate700 hover:bg-tpBlue50 hover:text-primary hover:border-tpBlue200"
              }`}
          >
            ←
          </button>

          {/* Page Numbers */}
          {pageNumbers.map((page, index) => (
            <button
              key={`${page}-${index}`}
              onClick={() => handlePageChange(page)}
              className={`h-[36px] min-w-[36px] px-3 text-[14px] font-[500] border border-tpSlate200 transition-colors ${page === validatedCurrentPage
                  ? "bg-primary text-white border-primary"
                  : page === "..."
                    ? "bg-white text-tpSlate500 cursor-default"
                    : "bg-white text-tpSlate700 hover:bg-tpBlue50 hover:text-primary hover:border-tpBlue200"
                }`}
            >
              {page}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(validatedCurrentPage + 1)}
            disabled={validatedCurrentPage === totalPages}
            className={`h-[36px] px-3 text-[14px] font-[500] border border-tpSlate200 rounded-r-[8px] transition-colors ${validatedCurrentPage === totalPages
              ? "bg-tpSlate50 text-tpSlate400 cursor-not-allowed"
              : "bg-white text-tpSlate700 hover:bg-tpBlue50 hover:text-primary hover:border-tpBlue200"
              }`}
          >
            →
          </button>
        </div>
      </div>

      {/* Right Part: Page X of Y Dropdown */}
      <div className="flex items-center space-x-2">
        <span className="text-[13px] text-tpSlate600 font-[500]">Page</span>
        <select
          value={validatedCurrentPage}
          onChange={handleDropdownPageChange}
          className="text-tpSlate900 custom-scrollbar border border-tpSlate200 rounded-[8px] px-2 py-1 text-[13px] focus:outline-none focus:border-primary focus:shadow-focusPrimary"
        >
          {allPageNumbers.map((page) => (
            <option key={page} value={page}>
              {page}
            </option>
          ))}
        </select>
        <span className="text-[13px] text-tpSlate600 font-[500]">of {totalPages}</span>
      </div>
    </div>
  );
};

// PropTypes for type checking
Pagination.propTypes = {
  totalItems: PropTypes.number,
  itemsPerPage: PropTypes.number,
  currentPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onItemsPerPageChange: PropTypes.func,
  itemsPerPageOptions: PropTypes.arrayOf(PropTypes.number),
  maxPagesToShow: PropTypes.number,
};

export default Pagination;
