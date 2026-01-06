// components/RotaHeader.jsx
import React from "react";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AddIcon from "@mui/icons-material/Add";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Button } from "@mui/base";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";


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
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
    
    const handleClickOpenDocs = (d) => {
        setOpenDocs(true);
    };
    
    const handleCloseDocs = () => {
        setOpenDocs(false);
    };
  return (
    <div className="bg-white rounded-lg shadow-sm p-[24px] mb-[24px]">
      <div className="flex items-center justify-between mb-[16px]">
        <div className="flex items-center space-x-[8px]">
          <h1 className="text-2xl font-bold text-gray-900">{t("RotaPlanner")}</h1>
          {/* Help Button */}
          <Button
            component={Link}
            variant="contained"
            onClick={handleClickOpenDocs}
          >
            <QuestionMarkIcon color="error" />
          </Button>
        </div>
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

      {/* Help Document Dialog */}
            {/* Help Document Dialog */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="help-dialog-title"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="help-dialog-title">
          Rota Planner
        </DialogTitle>

        <DialogContent>
          <DialogContentText className="space-y-4">
            <p>
              <strong>Purpose:</strong><br />
              The Planner module allows administrators or managers to create, view, and manage
              employee work shifts on a weekly calendar. It provides an easy drag-and-drop interface
              to assign or reassign shifts when employees are busy or on leave.
            </p>

            <p className="font-semibold mt-4">Procedure:</p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Step 1:</strong> Go to <strong>Rota Planner → Planner</strong>.
              </li>
              <li>
                <strong>Step 2:</strong> The page displays a weekly calendar view, showing:
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Each day of the week (Sunday–Saturday)</li>
                  <li>Employees listed in rows</li>
                  <li>Department-wise filter is available</li>
                </ul>
              </li>
              <li>
                <strong>Step 3: Add a New Shift</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Click <strong>+ Add Shift</strong> under the desired employee and date.</li>
                  <li>Enter shift details:
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>Date (e.g., MM/DD/YY)</li>
                      <li>Start Time (e.g., 09:00)</li>
                      <li>End Time (e.g., 17:00)</li>
                      <li>Break Time (e.g., 30 minutes)</li>
                    </ul>
                  </li>
                  <li>Click <strong>Save</strong> or <strong>Publish</strong> to confirm the shift.</li>
                  <li>Published shifts will show a green <strong>“Published”</strong> label.</li>
                </ul>
              </li>
              <li>
                <strong>Step 4: Edit or Delete Shift</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Hover over an existing shift to edit its time, break, or other details.</li>
                  <li>Click <strong>Delete</strong> to remove a shift if it’s no longer needed.</li>
                </ul>
              </li>
              <li>
                <strong>Step 5: Drag & Drop Shifts</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>If an employee is busy, on leave, or unavailable, you can drag and drop the existing shift to:</li>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>Another time slot on the same employee’s schedule</li>
                    <li>Another employee’s row to reassign the shift</li>
                  </ul>
                  <li>The system automatically updates the schedule accordingly.</li>
                </ul>
              </li>
              <li>
                <strong>Step 6: Open Shifts</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Use the Open Shifts section at the top to create unassigned shifts.</li>
                  <li>These shifts can later be assigned manually or filled automatically by available employees.</li>
                </ul>
              </li>
            </ul>
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDocs} variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default RotaHeader;