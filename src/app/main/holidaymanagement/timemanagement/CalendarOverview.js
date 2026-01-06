import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";

export default function CalendarOverview() {
  const accessToken = localStorage.getItem("accessToken");
  const { t } = useTranslation();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
    
    const handleClickOpenDocs = (d) => {
        setOpenDocs(true);
    };
    
    const handleCloseDocs = () => {
        setOpenDocs(false);
    };

  const [department, setDepartment] = useState("");
  const [employee, setEmployee] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  //get department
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
        setDepartments(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //get employees
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user?department_id=${department}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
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
        setEmployees(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [department]);
  //get data
  const handleGetData = () => {
    if (!department || !employee || !from || !to) {
      toast.error("Please fill in all required fields before fetching data.");
      return;
    }

    setLoader(true);

    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/attendance-calendar-overview-per-person?department_id=${department}&user_id=${employee}&from_date=${from}&to_date=${to}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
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

        setData(jsonData.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoader(false);
      }
    };

    fetchData();
  };
  return (
    <section>
      <div className="flex justify-end mb-16">
              <Button
                component={Link}
                variant="contained"
                onClick={handleClickOpenDocs}
              >
                <QuestionMarkIcon color="error" />
              </Button>
      </div>
      <div className="md:w-1/3 mx-auto flex flex-col gap-16">
        <FormControl fullWidth>
          <InputLabel id="department-label">{t("SelectDepartment")}</InputLabel>
          <Select
            defaultValue={department}
            labelId="department-label"
            id="department_id"
            label={t("SelectDepartment")}
            onChange={(e) => setDepartment(e.target.value)}
          >
            {departments?.map((e, i) => (
              <MenuItem key={i} value={e.id}>
                {e.department_name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {department !== "" && (
          <>
            <FormControl fullWidth>
              <InputLabel id="department-label">
                {t("SelectEmployee")}
              </InputLabel>
              <Select
                defaultValue={employee}
                labelId="department-label"
                id="department_id"
                label={t("SelectEmployee")}
                onChange={(e) => setEmployee(e.target.value)}
              >
                {employees?.map((e, i) => (
                  <MenuItem key={i} value={e.id}>
                    {e.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </>
        )}
        <p>{t("FromDate")}</p>
        <TextField onChange={(e) => setFrom(e.target.value)} type="date" />
        <p>{t("ToDate")}</p>
        <TextField onChange={(e) => setTo(e.target.value)} type="date" />
        <Button onClick={handleGetData} variant="contained" color="secondary">
          {loader ? (
            <MoonLoader
              color={"#ffffff"}
              size={18}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          ) : (
            <>{t("Submit")}</>
          )}
        </Button>
      </div>

      <TableContainer component={Paper} className="mt-24">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white">{t("Date")}</TableCell>
              <TableCell className="text-white">{t("Entry")}</TableCell>
              <TableCell className="text-white">{t("Exit")}</TableCell>
              <TableCell className="text-white">{t("Details")}</TableCell>
              <TableCell className="text-white">{t("OfficeHour")}</TableCell>
              <TableCell className="text-white">{t("HoursWorked")}</TableCell>
              <TableCell className="text-white">{t("LunchHour")}</TableCell>
              <TableCell className="text-white">{t("Description")}</TableCell>
              <TableCell className="text-white">{t("Overtime")}</TableCell>
              <TableCell className="text-white">
                {t("DoubleOvertime")}
              </TableCell>
              <TableCell className="text-white">{t("Recuperated")}</TableCell>
              <TableCell className="text-white">
                {t("EarlyDeparture")}
              </TableCell>
              <TableCell className="text-white">
                {t("AttendanceStatus")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((d, i) => (
              <TableRow key={i} className="border-b-2">
                <TableCell>{d?.date}</TableCell>
                <TableCell className="border-l-2">{d?.entry_time}</TableCell>
                <TableCell className="border-l-2">{d?.exit_time}</TableCell>
                <TableCell className="border-l-2">{d?.details}</TableCell>
                <TableCell className="border-l-2">
                  {d?.total_office_hours}
                </TableCell>
                <TableCell className="border-l-2">{d?.hours_worked}</TableCell>
                <TableCell className="border-l-2">
                  {d?.lunch_and_other_hour}
                </TableCell>
                <TableCell className="border-l-2">{d?.description}</TableCell>
                <TableCell className="border-l-2">
                  {d?.is_overtime === 1 &&
                  d?.overtime_value?.overtime_type === 0
                    ? d?.overtime_value?.hour
                    : 0}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.is_overtime === 1 &&
                  d?.overtime_value?.overtime_type === 1
                    ? d?.overtime_value?.hour
                    : 0}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.is_overtime === 1 &&
                  d?.overtime_value?.overtime_type === 2
                    ? d?.overtime_value?.hour
                    : 0}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.is_overtime === 1 &&
                  d?.overtime_value?.overtime_type === 3
                    ? d?.overtime_value?.hour
                    : 0}
                </TableCell>
                <TableCell className="border-l-2">{d?.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {/* help doc informations */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="alert-dialog-title" className="mt-4">Calendar Overview</DialogTitle>
        <DialogContent dividers>
          <DialogContentText id="alert-dialog-description">
            {/* Purpose Section */}
            <p>
              <strong>Purpose:</strong><br />
              To provide a visual calendar view of specific employee attendance details, including in/out times, leave days, and work type (office or remote).
            </p>

            {/* Procedure Section */}
            <p className="font-semibold mt-4">Procedure:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Go to: <strong>Time Management → Calendar Overview</strong>.
              </li>
              <li>
                Use Filters to select the Department and Employee.
              </li>
              <li>
                Select Date Range: Choose the From Date and To Date.
              </li>
              <li>
                Click <strong>Submit</strong> to view the attendance calendar report.
              </li>
            </ul>
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDocs}>Close</Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
