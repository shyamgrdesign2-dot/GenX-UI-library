/**
 * @file SelectableTable.jsx
 * @description Table component with checkbox selection, sticky columns, and action dropdown
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React, { useEffect, useState, useRef } from 'react';
import ReactDOM from "react-dom";
import useOutsideClick from "../hooks/useOutsideClick";

const SelectableTable = ({
    columns,
    data,
    showCheckbox,
    selectedList = [],
    setSelectedList,
    theadStyle = {},
    tbodyStyle = {},
    thStyle = {},
    loading = false,
}) => {
    const [internalData, setInternalData] = useState(data || []);

    useEffect(() => {
        setInternalData(data);
    }, [data]);

    const handleCheckboxChange = (index, checked) => {
        const selectedObj = internalData[index];

        const alreadySelected = selectedList.some(
            (item) => JSON.stringify(item) === JSON.stringify(selectedObj)
        );

        if (checked && !alreadySelected) {
            setSelectedList([...selectedList, selectedObj]);
        } else if (!checked) {
            const updated = selectedList.filter(
                (item) => JSON.stringify(item) !== JSON.stringify(selectedObj)
            );
            setSelectedList(updated);
        }
    };

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedList([...internalData]);
        } else {
            setSelectedList([]);
        }
    };


    const isAllSelected =
        internalData?.length > 0 &&
        internalData?.every((row) =>
            selectedList.some((item) => JSON.stringify(item) === JSON.stringify(row))
        );


    return (
        <div className="rounded-[6px] w-full ">
            <table className="table w-full custom-scrollbar  p-0 " style={{ display: "flex", flexDirection: "column", }} >
                <thead>
                    <tr style={{
                        display: "flex",
                        justifyContent: "space-around",
                        ...theadStyle,
                    }}>
                        {showCheckbox && (
                            <th style={{
                                minWidth: "50px",
                                width: "50px",
                                position: "sticky",
                                left: 0,
                                zIndex: 3,
                                background: "#fff",
                                textAlign: "center",
                                padding: "7.5px",
                                ...thStyle,
                            }}>
                                <input
                                    type="checkbox"
                                    checked={isAllSelected}
                                    onChange={(e) => handleSelectAll(e.target.checked)}
                                />
                            </th>
                        )}
                        {columns?.map((col, idx) => {
                            // Calculate left position for left-sticky columns
                            let leftPos = showCheckbox ? 50 : 0;
                            for (let i = 0; i < idx; i++) {
                                if (columns[i].isStickyLeft) {
                                    leftPos += parseInt(columns[i].width || '110', 10);
                                }
                            }

                            return (
                                <th
                                    key={idx}
                                    style={{
                                        flex: 1,
                                        textAlign: "start",
                                        padding: "7.5px",
                                        minWidth: col.width || '110px',
                                        width: col.width || 'fit-content',
                                        position: (col.isSticky || col.isStickyLeft) ? "sticky" : "static",
                                        left: col.isStickyLeft ? `${leftPos}px` : undefined,
                                        right: col.isSticky ? 0 : undefined,
                                        zIndex: (col.isSticky || col.isStickyLeft) ? 2 : 1,
                                        background: "#fff",
                                        ...thStyle,
                                    }}
                                >
                                    {col.header}
                                </th>
                            )
                        })}
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={columns.length + (showCheckbox ? 1 : 0)}>
                                <div className="flex justify-center items-center p-4">
                                    <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-primary"></div>
                                </div>
                            </td>
                        </tr>
                    ) : internalData?.length > 0 ? (
                        internalData?.map((row, rowIndex) => {
                            const isChecked = selectedList.some(
                                (item) => JSON.stringify(item) === JSON.stringify(row)
                            );

                            return (
                                <tr key={rowIndex} style={{
                                    display: "flex",
                                    justifyContent: "space-around",
                                    ...tbodyStyle,
                                }}>
                                    {showCheckbox && (
                                        <td style={{
                                            textAlign: "center",
                                            padding: "7.5px",
                                            minWidth: "50px",
                                            width: "50px",
                                            position: "sticky",
                                            left: 0,
                                            zIndex: 2,
                                            background: "#fff",
                                        }}>
                                            <input
                                                type="checkbox"
                                                checked={isChecked}
                                                onChange={(e) => handleCheckboxChange(rowIndex, e.target.checked)}
                                            />
                                        </td>
                                    )}
                                    {columns?.map((col, colIndex) => {
                                        // Calculate left position for left-sticky columns
                                        let leftPos = showCheckbox ? 50 : 0;
                                        for (let i = 0; i < colIndex; i++) {
                                            if (columns[i].isStickyLeft) {
                                                leftPos += parseInt(columns[i].width || '110', 10);
                                            }
                                        }

                                        return (
                                            <td key={colIndex} style={{
                                                flex: 1,
                                                textAlign: "center",
                                                padding: "7.5px",
                                                minWidth: col.width || '110px',
                                                width: col.width || 'fit-content',
                                                position: (col.isSticky || col.isStickyLeft) ? "sticky" : "static",
                                                left: col.isStickyLeft ? `${leftPos}px` : undefined,
                                                right: col.isSticky ? 0 : undefined,
                                                zIndex: (col.isSticky || col.isStickyLeft) ? 1 : 0,
                                                background: (col.isSticky || col.isStickyLeft) ? "#fff" : undefined,
                                            }}>
                                                {col.render ? col.render(row, rowIndex) : row[col.accessor]}
                                            </td>
                                        )
                                    })}
                                </tr>
                            );
                        })
                    ) : (
                        <tr style={{ display: "flex", width: "100%" }}>
                            <td
                                colSpan={columns?.length + (showCheckbox ? 1 : 0)}
                                style={{
                                    flex: 1,
                                    textAlign: "center",
                                    padding: "12px",
                                    color: "#6B7280",
                                }}
                            >
                                No Data Present
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

// Dropdown component for actions
const ActionDropdown = ({ options = [] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const buttonRef = useRef(null);
    const menuRef = useRef(null);


    const toggleDropdown = () => {
        if (!isOpen && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const dropdownWidth = 180; // estimated or fixed width
            setPosition({
                top: rect.bottom + window.scrollY,
                left: rect.right + window.scrollX - dropdownWidth, // open to left
            });
        }
        setIsOpen(!isOpen);
    };

    useOutsideClick(() => {
        setIsOpen(false);
    }, [menuRef, buttonRef]);

    return (
        <>
            <button
                ref={buttonRef}
                onClick={toggleDropdown}
                className="text-lg p-1 text-primary hover:bg-[#E5E7EB] bg-[#FAFAFA] rounded relative z-10"
            >
                <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="4"
                        d="M12 6v.01M12 12v.01M12 18v.01"
                    />
                </svg>
            </button>

            {isOpen &&
                ReactDOM.createPortal(
                    <div
                        ref={menuRef}
                        style={{
                            position: "absolute",
                            top: position.top,
                            left: position.left,
                            zIndex: 1000,
                            backgroundColor: "white",
                            border: "1px solid #E5E7EB",
                            borderRadius: "6px",
                            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
                            width: "180px",
                            padding: "4px 0",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setIsOpen(false);
                                    option?.onClick?.();
                                }}
                                className="flex items-center gap-2 text-left px-4 py-2 text-primary hover:bg-[#F9FAFB] font-poppins text-sm w-full"
                            >
                                {option.icon && (
                                    <img
                                        src={option.icon}
                                        alt=""
                                        className="w-4 h-4"
                                    />
                                )}
                                <span>{option.label}</span>
                            </button>
                        ))}
                    </div>,
                    document.getElementById("dropdown-root")
                )}
        </>
    );
};

export default SelectableTable;

export { ActionDropdown };
