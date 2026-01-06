import React, { useEffect, useState } from "react";
import {
  Button,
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
} from "@mui/material";
import { toast } from "react-toastify";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import Loader from "src/components/Loader";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

export default function PayslipHistory() {
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [loader, setLoader] = useState(false);

  // Departments and Employees
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");

  // Dates
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Payslip reports
  const [reports, setReports] = useState([]);

  // Fetch all departments on mount
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await fetch(
          `${process.env.REACT_APP_API_ROOT}/departments`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await res.json();
        setDepartments(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDepartments();
  }, []);

  // Handle department change
  const handleDepartmentChange = (deptId) => {
    setSelectedDepartment(deptId);
    setSelectedEmployee(""); // reset employee selection
    if (deptId === "all") {
      setEmployees([]); // disable employee dropdown
    } else {
      fetchEmployeesByDepartment(deptId);
    }
  };

  // Fetch employees for selected department
  const fetchEmployeesByDepartment = async (departmentId) => {
    try {
      const res = await fetch(
        `${process.env.REACT_APP_API_ROOT}/payslips-employees-by-department?department_id=${departmentId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const json = await res.json();
      setEmployees(json.data || []);
    } catch (e) {
      console.error(e);
      setEmployees([]);
    }
  };

  // Fetch Payslip reports
  useEffect(() => {
    if (selectedDepartment !== "" && from !== "" && to !== "") {
      setLoader(true);
      const fetchReports = async () => {
        try {
          let url = `${process.env.REACT_APP_API_ROOT}/payslips-history?department_id=${selectedDepartment}&from_date=${from}&to_date=${to}`;
          if (selectedEmployee) {
            url += `&employee_id=${selectedEmployee}`;
          }

          const res = await fetch(url, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          const jsonData = await res.json();

          if (res.status === 401) {
            navigate("/sign-in");
            return;
          }
          if (res.status === 403) {
            navigate("/company/details");
            toast.error(jsonData.message);
            return;
          }
          if (res.status === 409) {
            navigate("/company/company_payslip_settings");
            toast.error(jsonData.message);
            return;
          }

          setReports(jsonData.data || []);
          setLoader(false);
        } catch (error) {
          console.error(error);
          setLoader(false);
        }
      };
      fetchReports();
    }
  }, [selectedDepartment, selectedEmployee, from, to]);

  return (
    <div className="m-24 p-24">
      <div className="md:flex justify-center">
        <Paper className="flex flex-col md:w-1/3 gap-12 p-24 rounded-xl">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-navy">
              {t("FindPayslipHistory")}
            </h2>
            <Button
              component={Link}
              variant="contained"
              to="/payroll/payslip-history-docs"
            >
              <QuestionMarkIcon color="error" />
            </Button>
          </div>

          {/* Department Dropdown */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="department-label">{t("SelectDepartment")}</InputLabel>
            <Select
              labelId="department-label"
              label={t("SelectDepartment")}
              value={selectedDepartment}
              onChange={(e) => handleDepartmentChange(e.target.value)}
            >
              <MenuItem value="all">{t("All Department")}</MenuItem>
              {departments.map((d) => (
                <MenuItem key={d.id} value={d.id}>
                  {d.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Employee Dropdown (show only if not All Department) */}
          {selectedDepartment !== "all" && (
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="employee-label">{t("SelectEmployee")}</InputLabel>
              <Select
                labelId="employee-label"
                label={t("SelectEmployee")}
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                disabled={employees.length === 0}
              >
                {employees.map((emp) => (
                  <MenuItem key={emp.id} value={emp.id}>
                    {emp.name}
                  </MenuItem>
                ))}
              </Select>
              <p className="text-sm text-red-500 mt-1">
                ***If no employee is selected, the payslip history will show all employees in this department.
              </p>
            </FormControl>
          )}

          {/* Date Pickers */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                label={t("From")}
                value={from ? dayjs(from) : null}
                onChange={(newDate) =>
                  setFrom(newDate ? dayjs(newDate).format("YYYY-MM-DD") : "")
                }
                sx={{ width: "100%" }}
              />
            </DemoContainer>

            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                label={t("To")}
                value={to ? dayjs(to) : null}
                onChange={(newDate) =>
                  setTo(newDate ? dayjs(newDate).format("YYYY-MM-DD") : "")
                }
                sx={{ width: "100%" }}
              />
            </DemoContainer>
          </LocalizationProvider>
        </Paper>
      </div>

      {loader ? (
        <Loader />
      ) : reports?.length === 0 ? (
        <p className="mt-24 text-xl font-semibold text-red text-center">
          {t("PayslipHistoryContent")}
        </p>
      ) : (
        <>
          <h2 className="text-xl font-semibold text-navy mt-24">
            {t("PayslipList")}
          </h2>
          <TableContainer component={Paper} className="mt-12">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">{t("Name")}</TableCell>
                  <TableCell className="text-white">{t("Email")}</TableCell>
                  <TableCell className="text-white">{t("Department")}</TableCell>
                  <TableCell className="text-white">{t("Month")}</TableCell>
                  <TableCell className="text-white">{t("PaymentDate")}</TableCell>
                  <TableCell className="text-white">{t("Action")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {reports.map((r, i) => (
                  <TableRow key={i} className="border-t-2 border-navy">
                    <TableCell className="border-l-2">{r?.employee.name}</TableCell>
                    <TableCell className="border-l-2">{r?.employee.email}</TableCell>
                    <TableCell className="border-l-2">{r?.department}</TableCell>
                    <TableCell className="border-l-2">{r?.month}</TableCell>
                    <TableCell className="border-l-2">{r?.payment_date}</TableCell>
                    <TableCell className="border-l-2">
                      <Link
                        to={
                          r.employee_payslip_type === 2
                            ? `/payroll/french-payslip/${r.id}`
                            : `/payroll/view-payslip/${r.id}`
                        }
                      >
                        <Button variant="contained" color="info">
                          {t("View")}
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </div>
  );
}
