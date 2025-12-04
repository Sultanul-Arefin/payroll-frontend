import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isToday,
} from "date-fns";

const CalendarPicker = ({ selectedDateRange, onDateRangeChange, onClose }) => {
  const { t } = useTranslation();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingRange, setSelectingRange] = useState(false);
  const [tempRange, setTempRange] = useState(selectedDateRange);

  useEffect(() => {
    setTempRange(selectedDateRange);
  }, [selectedDateRange]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const getDaysInMonth = () => {
    const days = [];
    let day = startDate;

    while (day <= endDate) {
      days.push(new Date(day));
      day = addDays(day, 1);
    }

    return days;
  };

  const handleDateClick = (date) => {
    if (!selectingRange) {
      // Start selecting range
      setTempRange({ start: date, end: date });
      setSelectingRange(true);
    } else {
      // Complete range selection
      const start = tempRange.start < date ? tempRange.start : date;
      const end = tempRange.start < date ? date : tempRange.start;
      setTempRange({ start, end });
      setSelectingRange(false);
    }
  };

  const handleMouseEnter = (date) => {
    if (selectingRange && tempRange.start) {
      const start = tempRange.start < date ? tempRange.start : date;
      const end = tempRange.start < date ? date : tempRange.start;
      setTempRange({ start, end });
    }
  };

  const isDateInRange = (date, range) => {
    return date >= range.start && date <= range.end;
  };

  const isDateRangeStart = (date, range) => {
    return isSameDay(date, range.start);
  };

  const isDateRangeEnd = (date, range) => {
    return isSameDay(date, range.end);
  };

  const handleApply = () => {
    onDateRangeChange(tempRange);
    onClose();
  };

  const handleCancel = () => {
    setTempRange(selectedDateRange);
    setSelectingRange(false);
    onClose();
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  const handleQuickSelect = (type) => {
    const today = new Date();
    let start, end;

    switch (type) {
      case "week":
        start = new Date(today);
        start.setDate(start.getDate() - start.getDay());
        end = new Date(start);
        end.setDate(end.getDate() + 6);
        break;
      case "month":
        start = new Date(today.getFullYear(), today.getMonth(), 1);
        end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        break;
      case "nextWeek":
        start = new Date(today);
        start.setDate(start.getDate() - start.getDay() + 7);
        end = new Date(start);
        end.setDate(end.getDate() + 6);
        break;
      default:
        return;
    }

    setTempRange({ start, end });
    setSelectingRange(false);
  };

  const days = getDaysInMonth();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl p-[24px] max-w-md w-full mx-[16px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-[16px]">
          <h3 className="text-lg font-semibold text-gray-900">
            {t("SelectDateRange")}
          </h3>
          <button
            onClick={handleCancel}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Quick select buttons */}
        <div className="flex gap-[8px] mb-[16px]">
          <button
            onClick={() => handleQuickSelect("week")}
            className="px-[12px] py-[4px] text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            {t("ThisWeek")}
          </button>
          <button
            onClick={() => handleQuickSelect("nextWeek")}
            className="px-[12px] py-[4px] text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            {t("NextWeek")}
          </button>
          <button
            onClick={() => handleQuickSelect("month")}
            className="px-[12px] py-[4px] text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            {t("ThisMonth")}
          </button>
        </div>

        {/* Selected range display */}
        <div className="mb-[16px] p-[12px] bg-gray-50 rounded">
          <p className="text-sm text-gray-600">
            Selected: {format(tempRange.start, "MMM dd, yyyy")} -{" "}
            {format(tempRange.end, "MMM dd, yyyy")}
          </p>
        </div>

        {/* Calendar navigation */}
        <div className="flex items-center justify-between mb-[16px]">
          <button
            onClick={handlePrevMonth}
            className="p-[8px] hover:bg-gray-100 rounded"
          >
            ←
          </button>
          <h4 className="text-lg font-medium">
            {format(currentMonth, "MMMM yyyy")}
          </h4>
          <button
            onClick={handleNextMonth}
            className="p-[8px] hover:bg-gray-100 rounded"
          >
            →
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-[4px] mb-[8px]">
          {dayNames.map((day) => (
            <div
              key={day}
              className="p-[8px] text-center text-sm font-medium text-gray-500"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-[4px] mb-[16px]">
          {days.map((day) => {
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isTodayDate = isToday(day);
            const isInRange = isDateInRange(day, tempRange);
            const isRangeStart = isDateRangeStart(day, tempRange);
            const isRangeEnd = isDateRangeEnd(day, tempRange);

            return (
              <button
                key={day.toISOString()}
                onClick={() => handleDateClick(day)}
                onMouseEnter={() => handleMouseEnter(day)}
                className={`
              p-[8px] text-sm relative
              ${!isCurrentMonth ? "text-gray-300" : "text-gray-900"}
              ${isTodayDate ? "font-bold" : ""}
              ${isInRange ? "bg-blue-100" : "hover:bg-gray-100"}
              ${isRangeStart || isRangeEnd ? "bg-blue-500 text-white" : ""}
              ${isRangeStart && isRangeEnd ? "rounded" : ""}
              ${isRangeStart && !isRangeEnd ? "rounded-l" : ""}
              ${isRangeEnd && !isRangeStart ? "rounded-r" : ""}
            `}
              >
                {format(day, "d")}
              </button>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex gap-[12px] justify-end">
          <button
            onClick={handleCancel}
            className="px-[16px] py-[8px] text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
          >
            {t("Cancel")}
          </button>
          <button
            onClick={handleApply}
            className="px-[16px] py-[8px] bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {t("Apply")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarPicker;
