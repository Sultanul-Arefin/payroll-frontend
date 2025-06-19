import React from "react";
import { Droppable, Draggable } from "react-beautiful-dnd";
import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CoffeeIcon from "@mui/icons-material/Coffee";
import AddIcon from "@mui/icons-material/Add";
import FlightIcon from '@mui/icons-material/Flight';

const RotaGrid = ({
  rotaData,
  dates,
  onEmployeeClick,
  onShiftClick,
  onAddShift,
  formatDate,
  isDragDisabled = false,
}) => {
  const getDayName = (date) => {
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const getDateNumber = (date) => {
    return date.getDate();
  };

  const getShiftsForEmployeeAndDate = (employee, date) => {
    const dateStr = formatDate(date);
    const dateObj = employee.dates.find((d) => d[dateStr]);
    if (!dateObj || !dateObj[dateStr])
      return { shifts: [], isHoliday: false, isLeave: false };

    return {
      shifts: dateObj[dateStr].shifts || [],
      isHoliday: dateObj[dateStr].is_holiday === 1,
      isLeave: dateObj[dateStr].is_leave === 1,
    };
  };

  const handleShiftClick = (e, shift, employee, dateStr) => {
    e.stopPropagation();
    if (!isDragDisabled) {
      onShiftClick(shift, employee, dateStr);
    }
  };

  const handleAddShiftClick = (e, employee, dateStr) => {
    e.stopPropagation();
    if (!isDragDisabled) {
      onAddShift(employee, dateStr);
    }
  };

  const renderCellContent = (
    employee,
    date,
    dateStr,
    shifts,
    isHoliday,
    isLeave
  ) => {
    if (isHoliday) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-blue-500 font-semibold">
          <FlightIcon className="h-[36px] w-[36px]" />
          <p>Holiday</p>
        </div>
      );
    }

    if (isLeave) {
      return (
        <div className="flex items-center justify-center h-full text-orange-500 font-semibold">
          Leave
        </div>
      );
    }

    return (
      <Droppable 
        droppableId={`${employee.id}-${dateStr}`}
        isDropDisabled={isDragDisabled}
      >
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[80px] min-w-full rounded p-[4px] transition-colors ${
              snapshot.isDraggingOver && !isDragDisabled
                ? "bg-blue-100 border-2 border-blue-300 border-dashed"
                : ""
            } ${isDragDisabled ? "opacity-60 cursor-not-allowed" : ""}`}
            data-testid={`drop-zone-${employee.id}-${dateStr}`}
          >
            {shifts.length > 0 ? (
              <div className="space-y-[4px]">
                {shifts.map((shift, index) => (
                  <Draggable
                    key={shift.id}
                    draggableId={`${employee.id}-${dateStr}-${shift.id}`}
                    index={index}
                    isDragDisabled={isDragDisabled}
                  >
                    {(provided, snapshot) => (
                      <div
                        onClick={(e) =>
                          handleShiftClick(e, shift, employee, dateStr)
                        }
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`bg-white rounded p-[8px] shadow transition-all relative group ${
                          isDragDisabled 
                            ? "cursor-not-allowed opacity-60" 
                            : "cursor-move hover:shadow-md"
                        } ${
                          snapshot.isDragging && !isDragDisabled
                            ? "shadow-lg transform rotate-2 z-10"
                            : ""
                        }`}
                        title={isDragDisabled ? "Processing..." : "Drag to move or click to edit"}
                      >
                        <div className="flex items-center mb-[2px] gap-[4px]">
                          <div className="p-[6px] rounded-full flex justify-center items-center bg-blue-50">
                            <AccessTimeIcon className="w-[16px] h-[16px] text-blue-500" />
                          </div>
                          <span className="text-[14px] font-semibold text-gray-800">
                            {shift.start_time} - {shift.end_time}
                          </span>
                        </div>

                        {shift.break && shift.break > 0 && (
                          <div className="flex items-center gap-[4px] mt-[6px]">
                            <div className="p-[4px] rounded-full flex justify-center items-center bg-green-50">
                              <CoffeeIcon className="w-[14px] h-[14px] text-green-500" />
                            </div>
                            <span className="text-[12px] text-gray-600">
                              {shift.break}min break
                            </span>
                          </div>
                        )}

                        {/* Status indicators */}
                        <div className="flex gap-1 mt-[6px]">
                          {shift.published === 1 && (
                            <span className="px-[6px] py-[4px] bg-green-100 text-green-700 text-[10px] rounded">
                              Published
                            </span>
                          )}
                          {shift.sent_notification === 1 && (
                            <span className="px-[6px] py-[4px] bg-blue-100 text-blue-700 text-[10px] rounded">
                              Notified
                            </span>
                          )}
                        </div>
                        {/* Processing overlay */}
                        {isDragDisabled && (
                          <div className="absolute inset-0 bg-white bg-opacity-50 rounded flex items-center justify-center">
                            <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        )}
                      </div>
                    )}
                  </Draggable>
                ))}
                
                {/* Add more shift button */}
                <div
                  onClick={(e) => handleAddShiftClick(e, employee, dateStr)}
                  className={`w-full py-[6px] border-2 border-dashed border-gray-300 rounded flex items-center justify-center transition-colors ${
                    isDragDisabled 
                      ? "text-gray-300 cursor-not-allowed" 
                      : "text-gray-400 hover:text-blue-500 hover:border-blue-300 cursor-pointer"
                  }`}
                  title={isDragDisabled ? "Processing..." : "Add another shift"}
                >
                  <AddIcon className="w-[16px] h-[16px]" />
                  <span className="text-[10px] ml-1">Add Shift</span>
                </div>
              </div>
            ) : (
              <div
                onClick={() => 
                  !isDragDisabled && onEmployeeClick(employee, dateStr)
                }
                className={`flex flex-col items-center justify-center h-full transition-colors ${
                  isDragDisabled 
                    ? "text-gray-300 cursor-not-allowed" 
                    : "text-gray-400 hover:text-gray-600 cursor-pointer hover:bg-gray-50"
                } rounded-lg py-[12px]`}
                title={isDragDisabled ? "Processing..." : "Click to add shift"}
              >
                <AddIcon className="w-[24px] h-[24px] mb-1" />
                <span className="text-[10px] text-center">Add Shift</span>
              </div>
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-gray-50">
            <tr>
              <th className="sticky left-0 bg-gray-50 px-[24px] py-[12px] text-left text-sm font-medium text-gray-900 border-b border-gray-200 min-w-[200px]">
                Employee
              </th>
              {dates.map((date) => (
                <th
                  key={formatDate(date)}
                  className="px-[12px] py-[12px] text-center text-sm font-medium text-gray-900 border-b border-gray-200 min-w-[160px]"
                >
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-500 uppercase">
                      {getDayName(date)}
                    </span>
                    <span className="text-base font-semibold">
                      {getDateNumber(date)}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-white divide-y divide-gray-200">
            {rotaData.map((employee) => (
              <tr
                key={employee.id}
                className={`transition-colors ${
                  isDragDisabled ? "opacity-75" : "hover:bg-gray-50"
                }`}
              >
                <td className="sticky left-0 bg-white px-[24px] py-[12px] text-sm font-medium text-gray-900 border-r border-gray-200">
                  <div className="flex items-center space-x-[12px]">
                    <div className="w-[36px] h-[36px] bg-blue-100 rounded-full flex items-center justify-center">
                      <PersonIcon className="w-[18px] h-[18px] text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {employee?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {employee?.total_shifts || 0} hrs
                      </p>
                    </div>
                  </div>
                </td>
                {dates.map((date) => {
                  const dateStr = formatDate(date);
                  const { shifts, isHoliday, isLeave } =
                    getShiftsForEmployeeAndDate(employee, date);

                  // Debug logging to verify date formatting
                  console.log('Rendering cell for:', {
                    employeeId: employee.id,
                    date: date,
                    dateStr: dateStr,
                    droppableId: `${employee.id}-${dateStr}`
                  });

                  return (
                    <td
                      key={dateStr}
                      className={`px-[4px] py-[8px] border-r border-gray-100 transition-colors min-h-[100px] align-top ${
                        isDragDisabled ? "cursor-not-allowed opacity-60" : ""
                      }`}
                    >
                      {renderCellContent(
                        employee,
                        date,
                        dateStr,
                        shifts,
                        isHoliday,
                        isLeave
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RotaGrid;