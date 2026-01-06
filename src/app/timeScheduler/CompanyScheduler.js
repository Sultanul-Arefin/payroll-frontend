import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import { AuthContext } from "../context/AuthProvider";
import { useTranslation } from "react-i18next";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";

const daysOfWeek = [
  { key: "sunday_off", label: "Sunday" },
  { key: "monday_off", label: "Monday" },
  { key: "tuesday_off", label: "Tuesday" },
  { key: "wednesday_off", label: "Wednesday" },
  { key: "thursday_off", label: "Thursday" },
  { key: "friday_off", label: "Friday" },
  { key: "saturday_off", label: "Saturday" },
];

export default function CompanyScheduler() {
  const { t } = useTranslation();
  const { companyInfo } = useContext(AuthContext);
  const accessToken = localStorage.getItem("accessToken");
  const [getLoading, setGetLoading] = useState(false);
  const [updateLoader, setUpdateLoader] = useState(false);
  const [schedules, setSchedules] = useState({});
  // manage help docs dialog
  const [openDocs, setOpenDocs] = React.useState(false);
  
  const handleClickOpenDocs = (d) => {
      setOpenDocs(true);
  };
  
  const handleCloseDocs = () => {
      setOpenDocs(false);
  };

  const companySchedulerUrl = `${
    process.env.REACT_APP_API_ROOT
  }/company_schedule/${companyInfo?.company_id}`;

  useEffect(() => {
    const fetchSchedules = async () => {
      setGetLoading(true);
      try {
        const response = await fetch(companySchedulerUrl, {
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
  }, [accessToken, companySchedulerUrl]);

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
      const response = await fetch(companySchedulerUrl, {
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
      toast.success(t("ScheduleUpdatedSuccessfully."));
    } catch (error) {
      toast.error(t("ErrorUpdatingSchedule:"), error);
    } finally {
      setUpdateLoader(false);
    }
  };

  return (
    
    <div className="p-24 lg:max-w-4xl lg:mx-auto">
      <div className="flex items-center justify-between mb-16">
        <p>{t("ruta_company_schedule")}</p>

        <Button
          component={Link}
          variant="contained"
          onClick={handleClickOpenDocs}
        >
          <QuestionMarkIcon color="error" />
        </Button>
      </div>
      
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
                  <option value="1">{t("DayOff")}</option>
                  <option value="0">{t("Working")}</option>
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
              {t("Update")}
            </Button>
            <Button variant="contained" color="error" size="small">
              {t("Cancel")}
            </Button>
          </div>
        </form>
      )}
      {/* Help Document Dialog */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="help-dialog-title"
      >
        <DialogTitle id="help-dialog-title">
          Company Schedule Help
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            <p>
              <strong>Purpose:</strong><br />
              To define your company’s regular working days and off days. The schedule
              helps the system automatically display work and off days in the rota and
              time management modules.
            </p>

            <p className="font-semibold mt-6">Procedure</p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Step 1:</strong> Go to <strong>Rota Planner → Company Schedule</strong>.
              </li>
              <li>
                <strong>Step 2:</strong> You will see all seven days of the week
                (Sunday to Saturday).
              </li>
              <li>
                <strong>Step 3:</strong> For each day, select whether it is a
                <strong> Working </strong> day or a <strong> Day Off </strong>
                using the dropdown menu.
              </li>
              <li>
                <strong>Step 4:</strong> Once all days are set correctly:
                <ul className="list-disc pl-5 mt-1">
                  <li>Click <strong>Update</strong> to save the schedule.</li>
                  <li>Click <strong>Cancel</strong> to discard any changes.</li>
                </ul>
              </li>
            </ul>
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDocs}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
