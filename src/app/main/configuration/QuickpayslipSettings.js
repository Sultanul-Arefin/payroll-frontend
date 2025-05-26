import {
  Button,
  CircularProgress,
  IconButton,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AuthContext } from "src/app/context/AuthProvider";

export default function QuickpayslipSettings() {
  const { t } = useTranslation();
  const [editCompany, setEditCompany] = useState(true);
  const [editLeave, setEditLeave] = useState(true);
  const [editRegulated, setEditRegulated] = useState(true);
  const navigate = useNavigate();

  const [loader, setLoader] = useState(false);
  const [updateCompanyLoader, setUpdateCompanyLoader] = useState(false);
  const [updateLeaveLoader, setUpdateLeaveLoader] = useState(false);

  const [viewPayslipSettings, setViewPayslipSettings] = useState({});
  const [viewLeaveSettings, setViewLeaveSettings] = useState([]);

  const columns = [
    "ORDINARY TIME",
    "MATERNITY LEAVE",
    "PAID SICK LEAVE RATE",
    "DOUBLE OVERTIME RATE",
    "RECUPERATED HOURS",
    "BONUS",
    "HOLIDAY RATE",
    "OVERTIME RATE",
  ];

  const [values, setValues] = useState({
    "ORDINARY TIME": 80,
    "MATERNITY LEAVE": 80,
    "PAID SICK LEAVE RATE": 80,
    "DOUBLE OVERTIME RATE": 160,
    "RECUPERATED HOURS": 80,
    BONUS: 80,
    "HOLIDAY RATE": 80,
    "OVERTIME RATE": 80,
  });

  const handleChange = (columnName, value) => {
    setValues((prevValues) => ({
      ...prevValues,
      [columnName]: value,
    }));
  };

  const [workingDayPerWeek, setWorkingDayPerWeek] = useState(
    viewPayslipSettings?.no_of_working_days_per_week
      ? viewPayslipSettings?.no_of_working_days_per_week
      : ""
  );
  const [workingHoursPerDay, setWorkingHoursPerDay] = useState(
    viewPayslipSettings?.working_hours_per_day
      ? viewPayslipSettings?.working_hours_per_day
      : ""
  );
  const [lunchHoursPerDay, setLunchHoursPerDay] = useState(
    viewPayslipSettings?.lunch_and_others_per_day
      ? viewPayslipSettings?.lunch_and_others_per_day
      : ""
  );
  const [workingHoursPerWeek, setWorkingHoursPerWeek] = useState(
    viewPayslipSettings?.working_hours_per_week
      ? viewPayslipSettings?.working_hours_per_week
      : workingDayPerWeek * workingHoursPerDay
  );

  const [sickLeave, setSickLeave] = useState(
    viewLeaveSettings[0]?.count ? viewLeaveSettings[0]?.count : ""
  );
  const [annualLeave, setAnnualLeave] = useState(
    viewLeaveSettings[1]?.count ? viewLeaveSettings[1]?.count : ""
  );

  useEffect(() => {
    if (workingDayPerWeek !== "" && workingHoursPerDay !== "") {
      setWorkingHoursPerWeek(workingDayPerWeek * workingHoursPerDay);
    }
  }, [workingDayPerWeek, workingHoursPerDay]);

  //handleAddPaySlipSettings
  const handleAddPaySlipSettings = () => {
    setUpdateCompanyLoader(true);
    const formData = new FormData();
    formData.append("no_of_working_days_per_week", workingDayPerWeek);
    formData.append("working_hours_per_day", workingHoursPerDay);
    formData.append("lunch_and_others_per_day", lunchHoursPerDay);
    formData.append("working_hours_per_week", workingHoursPerWeek);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/add-payslip-settings`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          localStorage.setItem(
            "companyInfo",
            JSON.stringify(jsonResponse.data)
          );
          setUpdateCompanyLoader(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        } else if (jsonResponse.status === "warning") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  //handleLeaveSettings
  const handleLeaveSettings = () => {
    setUpdateLeaveLoader(true);
    const formData = new FormData();
    formData.append("no_of_sick_leaves", sickLeave);
    formData.append("no_of_annual_leaves", annualLeave);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/add-leave-days`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setUpdateLeaveLoader(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        } else if (jsonResponse.status === "warning") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  //get payslip settings data
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/view-payslip-settings`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }

        setViewPayslipSettings(jsonData?.data);
        setWorkingDayPerWeek(
          jsonData?.data?.no_of_working_days_per_week || workingDayPerWeek || ""
        );
        setWorkingHoursPerDay(
          jsonData?.data?.working_hours_per_day || workingHoursPerDay || ""
        );
        setLunchHoursPerDay(
          jsonData?.data?.lunch_and_others_per_day || lunchHoursPerDay || ""
        );
        setWorkingHoursPerWeek(
          jsonData?.data?.working_hours_per_week ||
            workingDayPerWeek * workingHoursPerDay ||
            ""
        );
        setLoader(false);
      } catch (error) {
        console.error(error);
        setLoader(false);
      }
    };

    fetchData();
  }, []);
  //get leave days data
  useEffect(() => {
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/view-leave-days`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        // if (response.status === 409) {
        //   navigate("/company/company_payslip_settings");
        //   toast.error(jsonData.message);
        //   return;
        // }
        setViewLeaveSettings(jsonData?.data);
        setAnnualLeave(jsonData?.data[0]?.count || annualLeave || "");
        setSickLeave(jsonData?.data[1]?.count || sickLeave || "");
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  const { videos } = useContext(AuthContext);
  return (
    <>
      {loader ? (
        <Loader />
      ) : (
        <Paper className="m-24 p-24">
          <section>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-8 mb-16">
                <Typography variant="h6" className="font-semibold">
                  {t("CompanyPayslipSettings")}
                </Typography>
                {videos !== null && (
                  <MenuItem
                    target="_blank"
                    component={Link}
                    to={videos[1]?.video_link}
                  >
                    <YouTubeIcon color="error" />
                  </MenuItem>
                )}
              </div>
              <Button
                onClick={() => setEditCompany(!editCompany)}
                variant="contained"
                color="secondary"
                size="small"
              >
                {editCompany ? t("EditCompany") : t("CancelEditCompany")}
              </Button>
            </div>

            <div className="mt-24 grid sm:grid-cols-2 gap-24">
              <TextField
                label={t("NumberOfWorkingDays")}
                type="number"
                value={workingDayPerWeek}
                fullWidth
                disabled={editCompany}
                onChange={(e) => setWorkingDayPerWeek(e.target.value)}
                inputProps={{ min: 1 }}
                error={workingDayPerWeek <= 0}
                helperText={
                  workingDayPerWeek <= 0 ? t("ValueMustBeGreaterThanZero") : ""
                }
              />
              <TextField
                label={t("WorkingHoursPerDay")}
                type="number"
                value={workingHoursPerDay}
                fullWidth
                disabled={editCompany}
                onChange={(e) => setWorkingHoursPerDay(e.target.value)}
                inputProps={{ min: 1 }}
                error={workingHoursPerDay <= 0}
                helperText={
                  workingHoursPerDay <= 0 ? t("ValueMustBeGreaterThanZero") : ""
                }
              />
              <TextField
                label={t("LunchAndOthersPerDay")}
                type="number"
                value={lunchHoursPerDay}
                fullWidth
                disabled={editCompany}
                onChange={(e) => setLunchHoursPerDay(e.target.value)}
              />
              <TextField
                label={t("WorkingHoursPerWeek")}
                type="number"
                value={workingHoursPerWeek}
                fullWidth
                disabled
              />
            </div>

            {!editCompany && (
              <Button
                onClick={handleAddPaySlipSettings}
                variant="contained"
                color="secondary"
                className="mt-16 flex items-center gap-8"
                disabled={
                  workingDayPerWeek === "" ||
                  workingHoursPerDay === "" ||
                  lunchHoursPerDay === "" ||
                  workingHoursPerWeek === "" ||
                  updateCompanyLoader
                }
              >
                {t("UpdateButton")}
              </Button>
            )}
          </section>
          <section className="mt-48">
            <div className="flex justify-between items-center">
              <Typography variant="h6" className="font-semibold mb-16">
                {t("LeaveSettings")}
              </Typography>
              <Button
                onClick={() => setEditLeave(!editLeave)}
                variant="contained"
                color="secondary"
                size="small"
              >
                {editLeave ? t("EditLeave") : t("CancelEditLeave")}
              </Button>
            </div>
            <div className="mt-24 grid sm:grid-cols-2 gap-24">
              <TextField
                label={t("NumberOfSickLeaves")}
                value={sickLeave}
                fullWidth
                disabled={editLeave}
                onChange={(e) => setSickLeave(e.target.value)}
              />
              <TextField
                label={t("NumberOfAnnualLeaves")}
                value={annualLeave}
                fullWidth
                disabled={editLeave}
                onChange={(e) => setAnnualLeave(e.target.value)}
              />
              <TextField
                label={t("NumberOfCompassionLeaves")}
                value={annualLeave}
                fullWidth
                disabled={editLeave}
                onChange={(e) => setCompassionLeave(e.target.value)}
              />
            </div>
            {!editLeave && (
              <Button
                onClick={handleLeaveSettings}
                variant="contained"
                color="secondary"
                className="mt-16 flex items-center gap-8"
                disabled={updateLeaveLoader}
              >
                {t("UpdateButton")}
              </Button>
            )}
          </section>
        </Paper>
      )}
    </>
  );
}
