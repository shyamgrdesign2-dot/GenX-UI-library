/**
 * @file Dialog.jsx
 * @description Modal dialog component with backdrop, escape key handling, and customizable content
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React, { useEffect, useCallback } from 'react';

function Dialog({ open, onClose, children, width = 'w-full', maxWidth = 'max-w-2xl', closeOnOutsideClick = true }) {
    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    }, [onClose]);

    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [open, handleKeyDown]);

    if (!open) return null;

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget && closeOnOutsideClick) {
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-tpSlate900/40 backdrop-blur-[2px]" onClick={handleBackdropClick}>
            <div className={`bg-white rounded-[16px] ${width} ${maxWidth} min-h-[200px] p-6 relative shadow-tp2xl border border-tpSlate200`} onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}

export default Dialog;

// Optional subcomponents
export const CustomDialogTitle = ({ children }) => (
    <div className="font-mulish text-[20px] font-[600] leading-[28px] text-tpSlate900 mb-3">{children}</div>
);

export const CustomDialogContent = ({ children }) => (
    <div className="font-inter text-[14px] leading-[20px] text-tpSlate700 mb-5">{children}</div>
);

export const CustomDialogActions = ({ children }) => (
    <div className="flex justify-end gap-3">{children}</div>
);
