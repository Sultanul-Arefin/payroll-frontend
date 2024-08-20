import {
  Button,
  CircularProgress,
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
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function QuickpayslipSettings() {
  const [editCompany, setEditCompany] = useState(true);
  const [editLeave, setEditLeave] = useState(true);
  const [editRegulated, setEditRegulated] = useState(true);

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
    fetch(`https://tellpe.com/api/v1/add-payslip-settings`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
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
    fetch(`https://tellpe.com/api/v1/add-leave-days`, requestOptions)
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
          "https://tellpe.com/api/v1/view-payslip-settings",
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
          "https://tellpe.com/api/v1/view-leave-days",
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

  return (
    <>
      {loader ? (
        <Loader />
      ) : (
        <Paper className="m-24 p-24">
          <section>
            <div className="flex justify-between items-center">
              <Typography variant="h6" className="font-semibold mb-16">
                Company Payslip Settings
              </Typography>
              <Button
                onClick={() => setEditCompany(!editCompany)}
                variant="contained"
                color="secondary"
                size="small"
              >
                {editCompany ? "Edit" : "Cancel"}
              </Button>
            </div>
            <div className="mt-24 grid sm:grid-cols-2 gap-24">
              <TextField
                label="NUMBER OF WORKING DAYS (PER WEEK)"
                value={workingDayPerWeek}
                fullWidth
                disabled={editCompany}
                onChange={(e) => setWorkingDayPerWeek(e.target.value)}
              />
              <TextField
                label="WORKING HOURS PER DAY"
                value={workingHoursPerDay}
                fullWidth
                disabled={editCompany}
                onChange={(e) => setWorkingHoursPerDay(e.target.value)}
              />
              <TextField
                label="LUNCH & OTHERS PER DAY"
                value={lunchHoursPerDay}
                fullWidth
                disabled={editCompany}
                onChange={(e) => setLunchHoursPerDay(e.target.value)}
              />
              <TextField
                label="WORKING HOURS PER WEEK"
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
                  workingHoursPerWeek === ""
                }
              >
                Update
                {updateCompanyLoader && (
                  <CircularProgress size={16} color="inherit" />
                )}
              </Button>
            )}
          </section>
          <section className="mt-48">
            <div className="flex justify-between items-center">
              <Typography variant="h6" className="font-semibold mb-16">
                Leave Settings
              </Typography>
              <Button
                onClick={() => setEditLeave(!editLeave)}
                variant="contained"
                color="secondary"
                size="small"
              >
                {editLeave ? "Edit" : "Cancel"}
              </Button>
            </div>
            <div className="mt-24 grid sm:grid-cols-2 gap-24">
              <TextField
                label="NUMBER OF SICK LEAVES"
                value={sickLeave}
                fullWidth
                disabled={editLeave}
                onChange={(e) => setSickLeave(e.target.value)}
              />
              <TextField
                label="NUMBER OF ANNUAL LEAVES"
                value={annualLeave}
                fullWidth
                disabled={editLeave}
                onChange={(e) => setAnnualLeave(e.target.value)}
              />
              <TextField
                label="NUMBER OF COMPASSION LEAVES"
                value={annualLeave}
                fullWidth
                disabled={editLeave}
                onChange={(e) => setAnnualLeave(e.target.value)}
              />
            </div>
            {!editLeave && (
              <Button
                onClick={handleLeaveSettings}
                variant="contained"
                color="secondary"
                className="mt-16 flex items-center gap-8"
              >
                Update
                {updateLeaveLoader && (
                  <CircularProgress size={16} color="inherit" />
                )}
              </Button>
            )}
          </section>
          {/* <section className="mt-48">
        <div className="flex justify-between items-center">
          <Typography variant="h6" className="font-semibold mb-16">
            REGULATED MINIMUM BASE RATE
          </Typography>
          <Button
            onClick={() => setEditRegulated(!editRegulated)}
            variant="contained"
            color="secondary"
            size="small"
          >
            {editRegulated ? "Edit" : "Cancel"}
          </Button>
        </div>
        <div className="mt-24">
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell key={index}>{column}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell key={index}>
                      <TextField
                        variant="outlined"
                        fullWidth
                        type="number"
                        value={values[column]}
                        disabled={editRegulated}
                        onChange={(e) => handleChange(column, e.target.value)}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        {!editRegulated && (
          <Button
            onClick={() => setEditRegulated(!editRegulated)}
            variant="contained"
            color="secondary"
            className="mt-16"
          >
            Update
          </Button>
        )}
      </section> */}
        </Paper>
      )}
    </>
  );
}
