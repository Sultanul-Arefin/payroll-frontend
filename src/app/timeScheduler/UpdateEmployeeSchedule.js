import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

const daysOfWeek = [
  { key: "sunday_off", label: "Sunday" },
  { key: "monday_off", label: "Monday" },
  { key: "tuesday_off", label: "Tuesday" },
  { key: "wednesday_off", label: "Wednesday" },
  { key: "thursday_off", label: "Thursday" },
  { key: "friday_off", label: "Friday" },
  { key: "saturday_off", label: "Saturday" },
];

export default function UpdateEmployeeSchedule() {
  const { id } = useParams();
  const accessToken = localStorage.getItem("accessToken");
  const [getLoading, setGetLoading] = useState(false);
  const [updateLoader, setUpdateLoader] = useState(false);
  const [schedules, setSchedules] = useState({});
  const navigate = useNavigate();

  const employeeScheduleUrl = `${
    process.env.REACT_APP_API_ROOT
  }/employee_schedule/${id}`;

  useEffect(() => {
    const fetchSchedules = async () => {
      setGetLoading(true);
      try {
        const response = await fetch(employeeScheduleUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonData = await response.json();
        setSchedules(jsonData?.data);
      } catch (error) {
        console.error("Failed to fetch employee schedule:", error);
      } finally {
        setGetLoading(false);
      }
    };

    fetchSchedules();
  }, [accessToken, employeeScheduleUrl]);

  const handleDayChange = (dayKey, value) => {
    setSchedules((prev) => ({
      ...prev,
      [dayKey]: parseInt(value),
    }));
  };

  // update form data
  const handleUpdate = async () => {
    setUpdateLoader(true);

    // Extract only day-off keys from schedules
    const weekdaySchedule = daysOfWeek.reduce((acc, { key }) => {
      const value = schedules[key];
      if (value !== 0 && value !== 1) {
        console.error(`${key} has invalid value:`, value);
        setUpdateLoader(false);
        throw new Error(`${key} must be 0 or 1`);
      }
      acc[key] = value;
      return acc;
    }, {});

    // Add method override
    const payload = {
      ...weekdaySchedule,
      _method: "PATCH",
    };

    const formData = new URLSearchParams(payload).toString();

    try {
      const response = await fetch(employeeScheduleUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to update schedule");
      }
      navigate("/rota_employee_schedule");
      toast.success("Schedule updated successfully.");
    } catch (error) {
      toast.error("Error updating schedule:", error);
    } finally {
      setUpdateLoader(false);
    }
  };

  return (
    <div className="p-24 lg:max-w-4xl lg:mx-auto">
      <p className="mb-16">
        Use the work schedule to set your employee's regular days off. They will
        then display on the rota accordingly. Changes to work schedules will
        apply from the current day forwards.
      </p>
      {getLoading ? (
        <Loader />
      ) : (
        <form className="p-24 bg-white rounded shadow">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {daysOfWeek.map(({ key, label }) => (
              <div key={key} className="flex flex-col">
                <label htmlFor={key} className="font-medium">
                  {label}
                </label>
                <select
                  id={key}
                  value={schedules[key] ?? ""}
                  onChange={(e) => handleDayChange(key, e.target.value)}
                  className="border border-gray-300 rounded px-8 py-8 mt-8 focus:outline-none"
                >
                  <option value="1">Day Off</option>
                  <option value="0">Working</option>
                </select>
              </div>
            ))}
          </div>
          <div className="flex gap-8 mt-16">
            <Button
              onClick={handleUpdate}
              disabled={updateLoader}
              variant="contained"
              color="secondary"
              size="small"
            >
              Update
            </Button>
            <Button variant="contained" color="error" size="small">
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
