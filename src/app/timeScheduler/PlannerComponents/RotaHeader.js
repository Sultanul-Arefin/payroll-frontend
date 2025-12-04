// components/RotaHeader.jsx
import React from "react";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AddIcon from "@mui/icons-material/Add";
import { useTranslation } from "react-i18next";

const RotaHeader = ({
  viewType,
  selectedDateRange,
  showCalendar,
  onViewChange,
  onDateNavigation,
  onToggleCalendar,
  onAddDepartmentShift,
  departments,
  setDepartmentId,
}) => {
  const { t } = useTranslation();
  return (
    <div className="bg-white rounded-lg shadow-sm p-[24px] mb-[24px]">
      <div className="flex items-center justify-between mb-[16px]">
        <h1 className="text-2xl font-bold text-gray-900">{t("RotaPlanner")}</h1>
        <div className="flex items-center space-x-[16px]">
          {/* Add Department Shift Button */}
          <button
            onClick={onAddDepartmentShift}
            className="flex items-center space-x-[8px] px-[16px] py-[8px] bg-navy text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <AddIcon className="w-[20px] h-[20px]" />
            <span className="text-sm">{t("AddShift")}</span>
          </button>

          {/* Sort Departments  */}
          <select
            defaultValue=""
            labelId="department-name-label"
            id="department_name"
            name="department_name"
            label={t("SelectDepartmentName")}
            onChange={(e) => {
              setDepartmentId(e.target.value);
            }}
            className="border border-gray-100 px-[12px] py-[4px] rounded-md"
          >
            <option value={""}>{t("SelectDepartment")}</option>
            {departments?.map((d, i) => (
              <option key={i} value={d.id}>
                {d.department_name}
              </option>
            ))}
          </select>
          
          {/* View Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-[4px]">
            <button
              onClick={() => onViewChange("week")}
              className={`px-[12px] py-[4px] rounded-md text-sm font-medium transition-colors ${
                viewType === "week"
                  ? "bg-white text-navy shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {t("Week")}
            </button>
            <button
              onClick={() => onViewChange("month")}
              className={`px-[12px] py-[4px] rounded-md text-sm font-medium transition-colors ${
                viewType === "month"
                  ? "bg-white text-navy shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {t("Month")}
            </button>
          </div>

          {/* Calendar Button */}
          <button
            onClick={onToggleCalendar}
            className="flex items-center space-x-[8px] px-[16px] py-[8px] bg-navy text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <CalendarTodayIcon className="w-[20px] h-[20px]" />
            <span className="text-sm">{t("SelectDates")}</span>
          </button>
        </div>
      </div>

      {/* Date Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onDateNavigation(-1)}
          className="p-[8px] hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeftIcon className="w-[20px] h-[20px]" />
        </button>

        <h2 className="text-xl font-semibold text-gray-800">
          {selectedDateRange.start.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
          {viewType === "week" && (
            <span className="text-gray-600 text-base ml-[8px]">
              {t("WeekOf")} {selectedDateRange.start.toLocaleDateString()}
            </span>
          )}
        </h2>

        <button
          onClick={() => onDateNavigation(1)}
          className="p-[8px] hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRightIcon className="w-[20px] h-[20px]" />
        </button>
      </div>
    </div>
  );
};

export default RotaHeader;