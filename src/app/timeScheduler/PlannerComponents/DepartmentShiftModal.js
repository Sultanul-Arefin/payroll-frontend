import React, { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslation } from "react-i18next";

const DepartmentShiftModal = ({
  onClose,
  onShiftCreated,
  fetchRotaData,
  departments,
  preselectedDepartmentId = "",
}) => {
  const { t } = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const [isAllDepartments, setIsAllDepartments] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shiftForm, setShiftForm] = useState({
    department_id: preselectedDepartmentId,
    date: "",
    start_time: "09:00",
    end_time: "17:00",
    break: 30,
    notes: "",
    published: 1,
    sent_notification: 0,
  });

  const makeAPIRequest = async (url, method, body) => {
    const response = await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${accessToken}` },
      body,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! Status: ${response.status}`
      );
    }

    return response.json();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      Object.entries(shiftForm).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });

      await makeAPIRequest(
        `${process.env.REACT_APP_API_ROOT}/department-wise-shift`,
        "POST",
        formData
      );

      onShiftCreated();
      fetchRotaData();
    } catch (error) {
      setError(error.message || "Failed to create department shift");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setShiftForm((prev) => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    return (
      shiftForm.date &&
      shiftForm.start_time &&
      shiftForm.end_time &&
      shiftForm.start_time < shiftForm.end_time
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-[16px]">
      <div className="bg-white rounded-[8px] p-[24px] w-full max-w-[448px] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-[16px]">
          <h2 className="text-[20px] font-semibold">{t("AddDepartmentShift")}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-[4px]"
            disabled={loading}
          >
            <CloseIcon className="w-[20px] h-[20px]" />
          </button>
        </div>

        {error && (
          <div className="mb-[16px] p-[12px] bg-red-50 border border-red-200 rounded-[8px]">
            <p className="text-[14px] text-red-600">{error}</p>
          </div>
        )}

        {!isFormValid() &&
          shiftForm.start_time &&
          shiftForm.end_time &&
          shiftForm.start_time >= shiftForm.end_time && (
            <div className="mb-[16px] p-[12px] bg-yellow-50 border border-yellow-200 rounded-[8px]">
              <p className="text-[14px] text-yellow-600">
                {t("EndTimeMustBeAfterStarttime")}
              </p>
            </div>
          )}

        <form onSubmit={handleSubmit} className="space-y-[16px]">
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={isAllDepartments}
                onChange={(e) => {
                  setIsAllDepartments(e.target.checked);
                }}
                className="h-[16px] w-[16px] text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-[8px] text-[14px] text-gray-700">
                {t("AllDepartments")}
              </span>
            </label>

            {!isAllDepartments && (
              <>
                <label className="block text-[14px] font-medium text-gray-700 my-[4px]">
                  {t("Departments")}
                </label>
                <select
                  value={shiftForm.department_id}
                  onChange={(e) =>
                    handleInputChange("department_id", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
                >
                  <option value="">{t("SelectDepartment")}</option>
                  {departments?.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.department_name}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">
              {t("Date")} *
            </label>
            <input
              type="date"
              value={shiftForm.date}
              onChange={(e) => handleInputChange("date", e.target.value)}
              className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-[16px]">
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">
                {t("StartTime")} *
              </label>
              <input
                type="time"
                value={shiftForm.start_time}
                onChange={(e) =>
                  handleInputChange("start_time", e.target.value)
                }
                className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">
                {t("EndTime")} *
              </label>
              <input
                type="time"
                value={shiftForm.end_time}
                onChange={(e) => handleInputChange("end_time", e.target.value)}
                className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">
              {t("BreakMinutes")}
            </label>
            <input
              type="number"
              value={shiftForm.break}
              onChange={(e) =>
                handleInputChange("break", parseInt(e.target.value) || 0)
              }
              className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
              min="0"
              max="480"
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">
              {t("Notes")}
            </label>
            <textarea
              value={shiftForm.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500 resize-none"
              rows="3"
              placeholder={t("OptionalNotes")}
              maxLength="500"
            />
          </div>

          <div className="grid grid-cols-2 gap-[16px]">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={shiftForm.published === 1}
                onChange={(e) =>
                  handleInputChange("published", e.target.checked ? 1 : 0)
                }
                className="h-[16px] w-[16px] text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-[8px] text-[14px] text-gray-700">
                {t("Published")}
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={shiftForm.sent_notification === 1}
                onChange={(e) =>
                  handleInputChange(
                    "sent_notification",
                    e.target.checked ? 1 : 0
                  )
                }
                className="h-[16px] w-[16px] text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-[8px] text-[14px] text-gray-700">
                {t("SendNotification")}
              </span>
            </label>
          </div>

          <div className="flex space-x-[12px] pt-[16px]">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-[16px] py-[8px] border border-gray-300 rounded-[8px] text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              {t("Cancel")}
            </button>
            <button
              type="submit"
              disabled={loading || !isFormValid()}
              className="flex-1 px-[16px] py-[8px] bg-blue-600 text-white rounded-[8px] hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? t("Creating...") : t("CreateShift")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DepartmentShiftModal;
