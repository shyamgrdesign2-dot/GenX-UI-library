/**
 * @file Time.jsx
 * @description Time picker component with hour, minute, second inputs
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";

const TimePicker = ({ onTimeChange }) => {
    const [hour, setHour] = useState("00");
    const [minute, setMinute] = useState("00");
    const [second, setSecond] = useState("00");

    const handleTimeChange = (type, value) => {
        // Remove any non-digit characters and limit to 2 digits
        const cleanValue = value.replace(/\D/g, "").slice(0, 2);

        if (cleanValue === "") {
            // Allow empty input for editing
            if (type === "hour") setHour("");
            else if (type === "minute") setMinute("");
            else if (type === "second") setSecond("");
            return;
        }

        const numValue = parseInt(cleanValue);
        let formattedValue = cleanValue;

        // Validate and set values
        if (type === "hour") {
            if (numValue <= 23) {
                setHour(formattedValue);
            }
        } else if (type === "minute") {
            if (numValue <= 59) {
                setMinute(formattedValue);
            }
        } else if (type === "second") {
            if (numValue <= 59) {
                setSecond(formattedValue);
            }
        }
    };

    const handleBlur = (type) => {
        // Format with leading zero when user leaves the input
        if (type === "hour" && hour !== "") {
            setHour(hour.padStart(2, "0"));
        } else if (type === "minute" && minute !== "") {
            setMinute(minute.padStart(2, "0"));
        } else if (type === "second" && second !== "") {
            setSecond(second.padStart(2, "0"));
        }
    };

    const handleSetTime = () => {
        const formattedHour = hour.padStart(2, "0");
        const formattedMinute = minute.padStart(2, "0");
        const formattedSecond = second.padStart(2, "0");

        // Update state with formatted values
        setHour(formattedHour);
        setMinute(formattedMinute);
        setSecond(formattedSecond);

        onTimeChange?.(`${formattedHour}:${formattedMinute}:${formattedSecond}`);
    };

    return (
        <div className="flex flex-col items-center gap-2 font-poppins bg-background p-4 rounded-[8px] shadow-custom">
            {/* Hour Input */}
            <div className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                    <label className="text-labelPrimary text-[12px] mb-1">Hours</label>
                    <Input
                        type="text"
                        value={hour}
                        onChange={(e) => handleTimeChange("hour", e.target.value)}
                        onBlur={() => handleBlur("hour")}
                        className="w-[60px] h-[32px] px-2 text-center text-[14px] font-[500] text-primary border-2 border-borderColor rounded-[6px] bg-white focus:outline-none focus:border-primaryHover"
                        placeholder="HH"
                        maxLength="2"
                    />
                </div>
                <span className="text-labelPrimary text-[14px]">:</span>
                {/* Minute Input */}
                <div className="flex flex-col items-center">
                    <label className="text-labelPrimary text-[12px] mb-1">Minutes</label>
                    <Input
                        type="text"
                        value={minute}
                        onChange={(e) => handleTimeChange("minute", e.target.value)}
                        onBlur={() => handleBlur("minute")}
                        className="w-[60px] h-[32px] px-2 text-center text-[14px] font-[500] text-primary border-2 border-borderColor rounded-[6px] bg-white focus:outline-none focus:border-primaryHover"
                        placeholder="MM"
                        maxLength="2"
                    />
                </div>
                <span className="text-labelPrimary text-[14px]">:</span>
                {/* Second Input */}
                <div className="flex flex-col items-center">
                    <label className="text-labelPrimary text-[12px] mb-1">Seconds</label>
                    <Input
                        type="text"
                        value={second}
                        onChange={(e) => handleTimeChange("second", e.target.value)}
                        onBlur={() => handleBlur("second")}
                        className="w-[60px] h-[32px] px-2 text-center text-[14px] font-[500] text-primary border-2 border-borderColor rounded-[6px] bg-white focus:outline-none focus:border-primaryHover"
                        placeholder="SS"
                        maxLength="2"
                    />
                </div>
            </div>
            {/* Confirm Button */}
            <Button className="btn-primary ml-4" onClick={handleSetTime}>
                Set Time
            </Button>
        </div>
    );
};

export default TimePicker;
