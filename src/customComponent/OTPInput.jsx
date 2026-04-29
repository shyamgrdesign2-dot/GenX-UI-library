/**
 * @file OTPInput.jsx
 * @description OTP entry — TP-aligned digit boxes (h-[42px] · radius 10 · slate borders ·
 *              focus ring shadow-focusPrimary). Auto-advances on input, backspaces back.
 *              Supports paste of full OTP across boxes.
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.1.0 — TP styling
 */

import React, { useRef, useState, useEffect } from 'react';
import classNames from 'classnames';

const OTPInput = ({
    length = 6,
    onChangeOTP,
    disabled = false,
    error = false,
    autoFocus = false,
}) => {
    const [otp, setOTP] = useState(new Array(length).fill(""));
    const inputsRef = useRef([]);

    useEffect(() => {
        if (autoFocus && inputsRef.current[0]) {
            inputsRef.current[0].focus();
        }
    }, [autoFocus]);

    const fireChange = (next) => {
        setOTP(next);
        if (typeof onChangeOTP === 'function') onChangeOTP(next.join(""));
    };

    const handleChange = (element, index) => {
        const value = element.value.replace(/[^0-9]/g, "");
        if (!value) return;

        const newOTP = [...otp];
        newOTP[index] = value.slice(-1);
        fireChange(newOTP);

        if (index < length - 1 && inputsRef.current[index + 1]) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            const newOTP = [...otp];
            if (newOTP[index]) {
                newOTP[index] = "";
                fireChange(newOTP);
            } else if (index > 0 && inputsRef.current[index - 1]) {
                inputsRef.current[index - 1].focus();
                newOTP[index - 1] = "";
                fireChange(newOTP);
            }
        } else if (e.key === "ArrowLeft" && index > 0) {
            inputsRef.current[index - 1]?.focus();
        } else if (e.key === "ArrowRight" && index < length - 1) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = (e.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, length);
        if (!pasted) return;
        const next = new Array(length).fill('').map((_, i) => pasted[i] ?? '');
        fireChange(next);
        const focusIdx = Math.min(pasted.length, length - 1);
        inputsRef.current[focusIdx]?.focus();
    };

    return (
        <div className="flex gap-2 sm:gap-2.5">
            {otp.map((value, index) => (
                <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength="1"
                    value={value}
                    onChange={(e) => handleChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    onFocus={(e) => e.target.select()}
                    disabled={disabled}
                    ref={(el) => (inputsRef.current[index] = el)}
                    className={classNames(
                        'w-[42px] h-[42px] sm:w-[44px] sm:h-[44px] text-center font-inter text-[18px] font-[600] rounded-[10px] border bg-white text-tpSlate900 transition-all focus:outline-none caret-primary',
                        disabled && 'bg-tpSlate100 text-tpSlate400 cursor-not-allowed border-tpSlate200',
                        !disabled && error && 'border-tpError400 text-tpError700 focus:border-tpError500 focus:shadow-focusError',
                        !disabled && !error && (value
                            ? 'border-primary text-tpSlate900 focus:border-primary focus:shadow-focusPrimary shadow-tpXs'
                            : 'border-tpSlate200 hover:border-tpSlate400 focus:border-primary focus:shadow-focusPrimary shadow-tpXs')
                    )}
                />
            ))}
        </div>
    );
};

export default OTPInput;
