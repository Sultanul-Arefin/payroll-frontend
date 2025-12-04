import React, { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslation } from "react-i18next";

const ShiftModal = ({ employee, selectedDate, shift, onClose, onShiftCreated, fetchRotaData }) => {
  const accessToken = localStorage.getItem("accessToken");
  const { t } = useTranslation();
  const isEditMode = Boolean(shift);

  const [loading, setLoading] = useState({ submit: false, delete: false });
  const [error, setError] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [shiftForm, setShiftForm] = useState({
    employee_id: "",
    date: "",
    start_time: "09:00",
    end_time: "17:00",
    break: 30,
    notes: "",
    published: 1,
    sent_notification: 0,
  });

  useEffect(() => {
    setShiftForm(isEditMode ? {
      employee_id: shift.employee_id || employee?.id || "",
      date: shift.date || selectedDate || "",
      start_time: shift.start_time || "09:00",
      end_time: shift.end_time || "17:00",
      break: shift.break || 30,
      notes: shift.notes || "",
      published: shift.published !== undefined ? shift.published : 1,
      sent_notification: shift.sent_notification !== undefined ? shift.sent_notification : 0,
    } : {
      employee_id: employee?.id || "",
      date: selectedDate || "",
      start_time: "09:00",
      end_time: "17:00",
      break: 30,
      notes: "",
      published: 1,
      sent_notification: 0,
    });
  }, [isEditMode, shift, employee, selectedDate]);

  const makeAPIRequest = async (url, method, body) => {
    const response = await fetch(url, {
      method,
      headers: isEditMode || method === "DELETE" 
        ? { Authorization: `Bearer ${accessToken}` }
        : { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
      body
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
    }

    return response.json();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, submit: true }));
    setError("");

    try {
      if (isEditMode) {
        const formData = new FormData();
        Object.entries(shiftForm).forEach(([key, value]) => formData.append(key, value));
        formData.append('_method', 'PATCH');
        await makeAPIRequest(`${process.env.REACT_APP_API_ROOT}/shift/${shift.id}`, "POST", formData);
      } else {
        await makeAPIRequest(`${process.env.REACT_APP_API_ROOT}/shift`, "POST", JSON.stringify(shiftForm));
      }
      onShiftCreated();
    } catch (error) {
      setError(error.message || `Failed to ${isEditMode ? 'update' : 'create'} shift`);
    } finally {
      setLoading(prev => ({ ...prev, submit: false }));
      fetchRotaData();
    }
  };

  const handleDelete = async () => {
    setLoading(prev => ({ ...prev, delete: true }));
    setError("");

    try {
      const formData = new FormData();
      formData.append('_method', 'DELETE');
      await makeAPIRequest(`${process.env.REACT_APP_API_ROOT}/shift/${shift.id}`, "POST", formData);
      onShiftCreated();
    } catch (error) {
      setError(error.message || 'Failed to delete shift');
    } finally {
      setLoading(prev => ({ ...prev, delete: false }));
      setShowDeleteConfirm(false);
      fetchRotaData();
    }
  };

  const handleInputChange = (field, value) => {
    setShiftForm(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    return shiftForm.start_time && shiftForm.end_time && shiftForm.start_time < shiftForm.end_time;
  };

  const isProcessing = loading.submit || loading.delete;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-[16px]">
      <div className="bg-white rounded-[8px] p-[24px] w-full max-w-[448px] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-[16px]">
          <h2 className="text-[20px] font-semibold">
            {isEditMode ? t('EditShift') : t('CreateNewShift')}
          </h2>
          <div className="flex items-center space-x-[8px]">
            {isEditMode && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="text-red-500 hover:text-red-700 p-[4px]"
                disabled={isProcessing}
              >
                <DeleteIcon className="w-[20px] h-[20px]" />
              </button>
            )}
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-[4px]" disabled={isProcessing}>
              <CloseIcon className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-[16px] p-[12px] bg-red-50 border border-red-200 rounded-[8px]">
            <p className="text-[14px] text-red-600">{error}</p>
          </div>
        )}

        {!isFormValid() && shiftForm.start_time && shiftForm.end_time && (
          <div className="mb-[16px] p-[12px] bg-yellow-50 border border-yellow-200 rounded-[8px]">
            <p className="text-[14px] text-yellow-600">{t("EndTimeMustBeAfterStartTime")}</p>
          </div>
        )}

        {showDeleteConfirm && (
          <div className="mb-[16px] p-[16px] bg-red-50 border border-red-200 rounded-[8px]">
            <h3 className="text-[14px] font-medium text-red-800 mb-[8px]">{t("DeleteShift")}</h3>
            <p className="text-[14px] text-red-600 mb-[12px]">{t("AreYouSureThisActionCannotBeUndone")}</p>
            <div className="flex space-x-[8px]">
              <button
                onClick={handleDelete}
                disabled={loading.delete}
                className="px-[12px] py-[6px] bg-red-600 text-white text-[14px] rounded-[6px] hover:bg-red-700 disabled:opacity-50"
              >
                {loading.delete ? t("Deleting...") : t("Delete")}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-[12px] py-[6px] bg-gray-200 text-gray-700 text-[14px] rounded-[6px] hover:bg-gray-300"
              >
                {t("Cancel")}
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-[16px]">
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">{t("Employee")}</label>
            <input
              type="text"
              value={employee?.name || shift?.employee_name || ""}
              disabled
              className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">{t("Date")} *</label>
            <input
              type="date"
              value={shiftForm.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-[16px]">
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">{t("StartTime")} *</label>
              <input
                type="time"
                value={shiftForm.start_time}
                onChange={(e) => handleInputChange('start_time', e.target.value)}
                className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">{t("EndTime")} *</label>
              <input
                type="time"
                value={shiftForm.end_time}
                onChange={(e) => handleInputChange('end_time', e.target.value)}
                className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">{t("BreakMinutes")}</label>
            <input
              type="number"
              value={shiftForm.break}
              onChange={(e) => handleInputChange('break', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded-[8px] px-[12px] py-[8px] focus:outline-none focus:ring-[2px] focus:ring-blue-500"
              min="0"
              max="480"
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[4px]">{t("Notes")}</label>
            <textarea
              value={shiftForm.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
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
                onChange={(e) => handleInputChange('published', e.target.checked ? 1 : 0)}
                className="h-[16px] w-[16px] text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-[8px] text-[14px] text-gray-700">{t("Published")}</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={shiftForm.sent_notification === 1}
                onChange={(e) => handleInputChange('sent_notification', e.target.checked ? 1 : 0)}
                className="h-[16px] w-[16px] text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-[8px] text-[14px] text-gray-700">{t("SendNotification")}</span>
            </label>
          </div>

          <div className="flex space-x-[12px] pt-[16px]">
            <button
              type="button"
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1 px-[16px] py-[8px] border border-gray-300 rounded-[8px] text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              {t("Cancel")}
            </button>
            <button
              type="submit"
              disabled={isProcessing || !isFormValid()}
              className="flex-1 px-[16px] py-[8px] bg-blue-600 text-white rounded-[8px] hover:bg-blue-700 disabled:opacity-50"
            >
              {loading.submit 
                ? (isEditMode ? t("Updating") : t("Creating")) 
                : (isEditMode ? t("Update") : t("Create"))
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShiftModal;
