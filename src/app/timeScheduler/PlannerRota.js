import React, { useState, useEffect } from "react";
import { DragDropContext } from "react-beautiful-dnd";
import RotaHeader from "./PlannerComponents/RotaHeader";
import RotaGrid from "./PlannerComponents/RotaGrid";
import ShiftModal from "./PlannerComponents/ShiftModal";
import DepartmentShiftModal from "./PlannerComponents/DepartmentShiftModal";
import CalendarPicker from "./PlannerComponents/CalendarPicker";
import Loader from "src/components/Loader";
import { format } from "date-fns";
import { useTranslation } from "react-i18next";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

const PlannerRota = () => {
  const accessToken = localStorage.getItem("accessToken");

  // State management
  const [loading, setLoading] = useState({ get: false, drag: false });
  const [viewType, setViewType] = useState("week");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState({
    start: new Date(),
    end: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
  });
  const [rotaData, setRotaData] = useState([]);
  const [shiftSummaryData, setShiftSummaryData] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const { t } = useTranslation();
  // manage help docs dialog
      const [openDocs, setOpenDocs] = React.useState(false);
      
      const handleClickOpenDocs = (d) => {
          setOpenDocs(true);
      };
      
      const handleCloseDocs = () => {
          setOpenDocs(false);
      };
  
  // Regular shift modal
  const [modal, setModal] = useState({
    isOpen: false,
    employee: null,
    date: "",
    shift: null,
  });

  // Department shift modal
  const [modalDepartment, setModalDepartment] = useState({
    isOpen: false,
  });

  // Utility functions
  const getDatesInRange = (start, end) => {
    const dates = [];
    const current = new Date(start);
    while (current <= end) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const formatDate = (date) => date.toISOString().split("T")[0];

  const normalizeDate = (dateStr) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;

    if (/^\d{1,2}-\d{1,2}-\d{2}$/.test(dateStr)) {
      const [day, month, year] = dateStr.split("-");
      return `20${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }

    try {
      return format(new Date(dateStr), "yyyy-MM-dd");
    } catch {
      throw new Error(`Invalid date format: ${dateStr}`);
    }
  };

  // API calls
  const fetchRotaData = async () => {
    setLoading((prev) => ({ ...prev, get: true }));
    try {
      const startDate = format(selectedDateRange.start, "yyyy-MM-dd");
      const endDate = format(selectedDateRange.end, "yyyy-MM-dd");

      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/shifts?start_date=${startDate}&end_date=${endDate}&department_id=${departmentId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);

      const jsonData = await response.json();
      setRotaData(jsonData?.data || []);
    } catch (error) {
      console.error("Failed to fetch employee schedule:", error);
    } finally {
      setLoading((prev) => ({ ...prev, get: false }));
    }
  };

  // get shift summary
  const fetchShiftSummaryData = async () => {
    setLoading((prev) => ({ ...prev, get: true }));
    try {
      const startDate = format(selectedDateRange.start, "yyyy-MM-dd");
      const endDate = format(selectedDateRange.end, "yyyy-MM-dd");

      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/shift-summary?start_date=${startDate}&end_date=${endDate}&department_id=${departmentId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);

      const jsonData = await response.json();
      setShiftSummaryData(jsonData?.data || []);
    } catch (error) {
      console.error("Failed to fetch employee schedule:", error);
    } finally {
      setLoading((prev) => ({ ...prev, get: false }));
    }
  };

  // change shift summary
  const changeShiftAPI = async (shiftId, newEmployeeId, newDate) => {
    const formData = new FormData();
    formData.append("shift_id", shiftId.toString());
    formData.append("date", normalizeDate(newDate));
    formData.append("employee_id", newEmployeeId.toString());

    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/change-shift`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! Status: ${response.status}`
      );
    }

    return response.json();
  };

  // Event handlers
  const handleViewChange = (type) => {
    setViewType(type);
    const start =
      type === "week"
        ? new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() - currentDate.getDay()
          )
        : new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);

    const end =
      type === "week"
        ? new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000)
        : new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    setSelectedDateRange({ start, end });
  };

  const handleDateNavigation = (direction) => {
    const newDate = new Date(currentDate);
    viewType === "week"
      ? newDate.setDate(newDate.getDate() + direction * 7)
      : newDate.setMonth(newDate.getMonth() + direction);

    setCurrentDate(newDate);
    handleViewChange(viewType);
  };

  // Regular shift modal handlers
  const openModal = (employee, date, shift = null) => {
    setModal({ isOpen: true, employee, date, shift });
  };

  const closeModal = () => {
    setModal({ isOpen: false, employee: null, date: "", shift: null });
  };

  // Department shift modal handlers
  const openDepartmentModal = () => {
    setModalDepartment({ isOpen: true });
  };

  const closeDepartmentModal = () => {
    setModalDepartment({ isOpen: false });
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    // Parse IDs
    const dragParts = draggableId.split("-");
    const destParts = destination.droppableId.split("-");

    const parseId = (parts) => {
      if (parts.length >= 4) {
        return {
          employeeId: parts[0],
          date: `${parts[1]}-${parts[2]}-${parts[3]}`,
          shiftId: parts[4],
        };
      }
      return { employeeId: parts[0], date: parts[1], shiftId: parts[2] };
    };

    const source = parseId(dragParts);
    const dest = parseId(destParts);

    // Same position check
    if (source.employeeId === dest.employeeId && source.date === dest.date)
      return;

    setLoading((prev) => ({ ...prev, drag: true }));

    try {
      await changeShiftAPI(
        parseInt(source.shiftId),
        parseInt(dest.employeeId),
        dest.date
      );
      await fetchRotaData();
      await fetchShiftSummaryData();
    } catch (error) {
      console.error("Failed to move shift:", error);
      alert("Failed to move shift. Please try again.");
    } finally {
      setLoading((prev) => ({ ...prev, drag: false }));
    }
  };

  // get departments data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/departments`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          // navigate("/sign-in"); // Uncomment if you have navigate
        } else {
          const jsonData = await response.json();
          setDepartments(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [accessToken]);

  // Effects
  useEffect(() => {
    fetchRotaData();
    fetchShiftSummaryData();
  }, [selectedDateRange, departmentId]);

  const dates = getDatesInRange(selectedDateRange.start, selectedDateRange.end);

  return (
    <section className="p-20">
      <RotaHeader
        viewType={viewType}
        selectedDateRange={selectedDateRange}
        showCalendar={showCalendar}
        onViewChange={handleViewChange}
        onDateNavigation={handleDateNavigation}
        onToggleCalendar={() => setShowCalendar(!showCalendar)}
        onAddDepartmentShift={openDepartmentModal}
        departments={departments}
        setDepartmentId={setDepartmentId}
      />

      {showCalendar && (
        <CalendarPicker
          selectedDateRange={selectedDateRange}
          onDateRangeChange={setSelectedDateRange}
          onClose={() => setShowCalendar(false)}
        />
      )}

      {loading.drag && (
        <div className="fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {t("MovingShift...")}
        </div>
      )}

      {loading.get ? (
        <Loader />
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <RotaGrid
            rotaData={rotaData}
            shiftSummaryData={shiftSummaryData}
            dates={dates}
            onEmployeeClick={openModal}
            onShiftClick={(shift, employee, date) =>
              openModal(employee, date, shift)
            }
            onAddShift={openModal}
            formatDate={formatDate}
            isDragDisabled={loading.drag}
          />
        </DragDropContext>
      )}

      {/* Regular Shift Modal */}
      {modal.isOpen && (
        <ShiftModal
          employee={modal.employee}
          selectedDate={modal.date}
          shift={modal.shift}
          onClose={closeModal}
          onShiftCreated={closeModal}
          fetchRotaData={fetchRotaData}
          fetchShiftSummaryData={fetchShiftSummaryData}
        />
      )}

      {/* Department Shift Modal */}
      {modalDepartment.isOpen && (
        <DepartmentShiftModal
          onClose={closeDepartmentModal}
          onShiftCreated={closeDepartmentModal}
          fetchRotaData={fetchRotaData}
          departments={departments}
          preselectedDepartmentId={departmentId}
        />
      )}
    </section>
  );
};

export default PlannerRota;