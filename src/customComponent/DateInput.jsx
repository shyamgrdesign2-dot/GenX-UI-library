/**
 * @file DateInput.jsx
 * @description Advanced date picker component with single/range mode, time selection, and calendar popup
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React, { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import {
  format,
  parse,
  isValid,
  isWithinInterval,
  startOfDay,
  endOfDay,
} from "date-fns";
import "react-day-picker/dist/style.css";
import Input from "./Input";
import CalendarIcon from "../assets/icons/Calendar.svg";
import Portal from "./Portal";

const DateInput = ({
  placeholder = "Select a date",
  onDateChange,
  mode = "range",
  showTime = false,
  value,
  ...props
}) => {
  const today = startOfDay(new Date());

  const [selectedRange, setSelectedRange] = useState(
    mode === "range" ? { from: today, to: null } : today
  );

  const [inputValue, setInputValue] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [time, setTime] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
    period: "AM"
  });

  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const calendarRef = useRef(null);
  const dropdownRef = useRef(null);
  const inputContainerRef = useRef(null);

  useEffect(() => {
    if (value) {
      const date = new Date(value);
      if (isValid(date)) {
        setSelectedRange(mode === "range" ? { from: date, to: null } : date);
        setTime({
          hours: format(date, "hh"),
          minutes: format(date, "mm"),
          seconds: format(date, "ss"),
          period: format(date, "a")
        });
        setInputValue(formatDateWithTime(date));
      }
    }
  }, [value]);

  function formatDateWithTime(date) {
    if (!date) return "";
    if (mode === "single") {
      return showTime
        ? `${format(date, "MM/dd/yyyy")} ${format(date, "hh:mm:ss a")}`
        : format(date, "MM/dd/yyyy");
    }
    const { from, to } = date;
    if (!from) return "";
    if (!to) return format(from, "MM/dd/yyyy");
    return `${format(from, "MM/dd/yyyy")} - ${format(to, "MM/dd/yyyy")}`;
  }

  const updatePosition = () => {
    if (inputContainerRef.current) {
      const rect = inputContainerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
      });
    }
  };

  const handleInputClick = () => {
    updatePosition();
    setShowCalendar((prev) => !prev);
  };

  useEffect(() => {
    if (showCalendar) {
      window.addEventListener("scroll", updatePosition);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [showCalendar]);

  const handleSelect = (value) => {
    if (mode === "single") {
      const date = value;
      if (date) {
        const hours = time.period === "PM" && time.hours !== "12"
          ? parseInt(time.hours) + 12
          : time.period === "AM" && time.hours === "12"
            ? 0
            : parseInt(time.hours);

        date.setHours(
          hours,
          parseInt(time.minutes),
          parseInt(time.seconds)
        );
      }
      setSelectedRange(date);
      setInputValue(formatDateWithTime(date));
      if (onDateChange && date) {
        onDateChange(date.toISOString());
      }
    } else {
      setSelectedRange(value || { from: today, to: null });
      setInputValue(formatDateWithTime(value || { from: today, to: null }));
      if (onDateChange) {
        const rangeValue = value || { from: today, to: null };
        if (rangeValue.from) {
          onDateChange(rangeValue.from.toISOString());
        }
      }
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    if (mode === "single") {
      const parsedDate = parse(value, "MM/dd/yyyy", new Date());
      if (isValid(parsedDate)) {
        setSelectedRange(parsedDate);
        if (onDateChange) {
          onDateChange(parsedDate.toISOString());
        }
      } else {
        setSelectedRange(today);
        if (onDateChange) {
          onDateChange(today.toISOString());
        }
      }
    } else {
      const [fromStr, toStr] = value.split(" - ");
      const parsedFrom = fromStr
        ? parse(fromStr, "MM/dd/yyyy", new Date())
        : null;
      const parsedTo = toStr ? parse(toStr, "MM/dd/yyyy", new Date()) : null;

      if (
        isValid(parsedFrom) &&
        isValid(parsedTo) &&
        parsedFrom.getTime() === parsedTo.getTime()
      ) {
        return;
      }

      if (isValid(parsedFrom) && (!toStr || isValid(parsedTo))) {
        setSelectedRange({ from: parsedFrom, to: parsedTo });
        if (onDateChange) {
          const rangeValue = { from: parsedFrom, to: parsedTo };
          if (rangeValue.from) {
            onDateChange(rangeValue.from.toISOString());
          }
        }
      } else {
        setSelectedRange({ from: today, to: null });
        setInputValue(formatDateWithTime({ from: today, to: null }));
        if (onDateChange) {
          onDateChange(today.toISOString());
        }
      }
    }
  };

  const handleTimeChange = (type, value) => {
    let newTime = { ...time };

    switch (type) {
      case 'hours':
        newTime.hours = value.padStart(2, '0');
        break;
      case 'minutes':
        newTime.minutes = value.padStart(2, '0');
        break;
      case 'seconds':
        newTime.seconds = value.padStart(2, '0');
        break;
      case 'period':
        newTime.period = value;
        break;
      default:
        break;
    }

    setTime(newTime);

    if (mode === "single" && selectedRange) {
      const date = new Date(selectedRange);
      let hours = parseInt(newTime.hours);

      if (newTime.period === "PM" && hours !== 12) {
        hours += 12;
      } else if (newTime.period === "AM" && hours === 12) {
        hours = 0;
      }

      date.setHours(
        hours,
        parseInt(newTime.minutes),
        parseInt(newTime.seconds)
      );

      setInputValue(formatDateWithTime(date));
      if (onDateChange) {
        onDateChange(date.toISOString());
      }
    }
  };

  const handleReset = () => {
    const defaultValue = mode === "single" ? today : { from: today, to: null };
    setSelectedRange(defaultValue);
    setInputValue(formatDateWithTime(defaultValue));
    if (onDateChange) {
      onDateChange(today.toISOString());
    }
  };

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target) &&
        inputContainerRef.current &&
        !inputContainerRef.current.contains(event.target)
      ) {
        setShowCalendar(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowMonthDropdown(false);
        setShowYearDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 201 }, (_, i) => currentYear - 100 + i);

  const handleMonthSelect = (monthIndex) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(monthIndex);
    setCurrentDate(newDate);
    setShowMonthDropdown(false);
  };

  const handleYearSelect = (year) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(year);
    setCurrentDate(newDate);
    setShowYearDropdown(false);
  };

  const modifiers =
    mode === "range"
      ? {
        range_start: selectedRange?.from,
        range_end: selectedRange?.to,
        range_middle: (date) =>
          selectedRange?.from &&
          selectedRange?.to &&
          isWithinInterval(date, {
            start: startOfDay(selectedRange.from),
            end: endOfDay(selectedRange.to),
          }) &&
          date > selectedRange.from &&
          date < selectedRange.to,
      }
      : {};

  const isApplyDisabled =
    mode === "range" && (!selectedRange?.from || !selectedRange?.to);

  return (
    <div className="relative inline-block w-full" ref={inputContainerRef}>
      <div className="flex gap-2">
        <div className="flex-1" onClick={handleInputClick}>
          <Input
            placeholder={placeholder}
            value={inputValue}
            onChange={handleInputChange}
            icon={CalendarIcon}
            iconPosition="right"
            readOnly
          />
        </div>
      </div>
      {showCalendar && (
        <Portal>
          <div
            ref={calendarRef}
            style={{
              position: 'absolute',
              top: coords.top,
              left: coords.left,
              zIndex: 9999
            }}
            className="bg-white text-black shadow-lg rounded-lg p-4 w-max border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevMonth}
                className="text-primary hover:text-primary/80 px-2 py-1 font-bold text-lg"
                aria-label="Previous month"
              >
                &lt;
              </button>

              <div className="flex items-center space-x-2" ref={dropdownRef}>
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowMonthDropdown(!showMonthDropdown);
                      setShowYearDropdown(false);
                    }}
                    className="text-black font-bold hover:text-primary"
                  >
                    {format(currentDate, "MMMM")}
                  </button>
                  {showMonthDropdown && (
                    <div className="absolute z-20 bg-white shadow-lg rounded-md mt-1 py-1 w-32 max-h-48 overflow-y-auto">
                      {months.map((month, index) => (
                        <div
                          key={month}
                          onClick={() => handleMonthSelect(index)}
                          className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                        >
                          {month}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative">
                  <button
                    onClick={() => {
                      setShowYearDropdown(!showYearDropdown);
                      setShowMonthDropdown(false);
                    }}
                    className="text-black font-bold hover:text-primary"
                  >
                    {format(currentDate, "yyyy")}
                  </button>
                  {showYearDropdown && (
                    <div className="absolute z-20 bg-white shadow-lg rounded-md mt-1 py-1 w-20 max-h-48 overflow-y-auto">
                      {years.map((year) => (
                        <div
                          key={year}
                          onClick={() => handleYearSelect(year)}
                          className="px-3 py-1 hover:bg-gray-100 cursor-pointer text-center"
                        >
                          {year}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={handleNextMonth}
                className="text-primary hover:text-primary/80 px-2 py-1 font-bold text-lg"
                aria-label="Next month"
              >
                &gt;
              </button>
            </div>

            <DayPicker
              month={currentDate}
              onMonthChange={setCurrentDate}
              {...props}
              mode={mode}
              selected={selectedRange}
              onSelect={handleSelect}
              modifiers={modifiers}
              className="text-sm"
              classNames={{
                day: "day",
                caption_label: "hidden",
                nav: "hidden",
                today: "text-primary font-bold",
                selected: "text-white bg-primary rounded-md",
              }}
              styles={{
                caption: { display: "none" },
                month_caption: { display: "none" },
                nav: { display: "none" },
                head: { color: "gray" },
                day: { borderRadius: "0" },
              }}
              showOutsideDays={true}
            />

            {showTime && (
              <div className="mt-4 p-3 border-t border-gray-200">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-2">
                    <select
                      value={time.hours}
                      onChange={(e) => handleTimeChange('hours', e.target.value)}
                      className="p-2 border rounded-md bg-white"
                    >
                      {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(hour => (
                        <option key={hour} value={hour}>{hour}</option>
                      ))}
                    </select>
                    <span>:</span>
                    <select
                      value={time.minutes}
                      onChange={(e) => handleTimeChange('minutes', e.target.value)}
                      className="p-2 border rounded-md bg-white"
                    >
                      {Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0')).map(minute => (
                        <option key={minute} value={minute}>{minute}</option>
                      ))}
                    </select>
                    <span>:</span>
                    <select
                      value={time.seconds}
                      onChange={(e) => handleTimeChange('seconds', e.target.value)}
                      className="p-2 border rounded-md bg-white"
                    >
                      {Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0')).map(second => (
                        <option key={second} value={second}>{second}</option>
                      ))}
                    </select>
                    <select
                      value={time.period}
                      onChange={(e) => handleTimeChange('period', e.target.value)}
                      className="p-2 border rounded-md bg-white ml-2"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Reset
              </button>
              <button
                onClick={() => setShowCalendar(false)}
                disabled={isApplyDisabled}
                className={`px-4 py-2 text-sm text-white rounded ${isApplyDisabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-primary hover:bg-primary/90"
                  }`}
              >
                Apply
              </button>
            </div>
          </div>
        </Portal>
      )}
    </div>
  );
};

export default DateInput;