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
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

export default function PayslipHistory() {
  const accessToken = localStorage.getItem("accessToken");
  const [loader, setLoader] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState("");
  const [from, setFrom] = useState(""); // State for 'From' date
  const [to, setTo] = useState(""); // State for 'To' date
  const [reports, setReports] = useState([]);
  const { t } = useTranslation();

  //get employee
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user?is_activeated=1`,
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
  }, []);

  //get reports
  useEffect(() => {
    // Check if department and month are not empty
    if (employee !== "" && from !== "" && to !== "") {
      setLoader(true); // Show loader while fetching data
      const fetchData = async () => {
        try {
          const response = await fetch(
            `${process.env.REACT_APP_API_ROOT}/payslips-history?employee_id=${employee}&from_date=${from}&to_date=${to}`,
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
          setReports(jsonData.data);
          setLoader(false); // Hide loader after fetching data
        } catch (error) {
          console.error(error);
          setLoader(false); // Hide loader if an error occurs
        }
      };
      fetchData();
    }
  }, [employee, from, to]);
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
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">
              {t("SelectEmployee")}
            </InputLabel>
            <Select
              labelId="employee-label"
              id="employee_id"
              label={t("SelectEmployee")}
              onChange={(e) => setEmployee(e.target.value)}
            >
              {employees.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* <div className="flex flex-col gap-12"> */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DatePicker"]}>
                <DatePicker
                  label={t("From")}
                  value={from ? dayjs(from) : null} // Set the value if available
                  onChange={(newDate) => {
                    setFrom(newDate ? dayjs(newDate).format("YYYY-MM-DD") : ""); // Update 'from' state with formatted date
                  }}
                  sx={{width: "100%"}}
                />
              </DemoContainer>
            </LocalizationProvider>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DatePicker"]}>
                <DatePicker
                  label={t("To")}
                  value={to ? dayjs(to) : null} // Set the value if available
                  onChange={(newDate) => {
                    setTo(newDate ? dayjs(newDate).format("YYYY-MM-DD") : ""); // Update 'to' state with formatted date
                  }}
                  sx={{width: "100%"}}
                />
              </DemoContainer>
            </LocalizationProvider>
          {/* </div> */}
        </Paper>
      </div>

      {loader ? (
        <Loader />
      ) : (
        <>
          {reports?.length === 0 ? (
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
                      <TableCell className="text-white">
                        {" "}
                        {t("Name")}{" "}
                      </TableCell>
                      <TableCell className="text-white">
                        {" "}
                        {t("Email")}{" "}
                      </TableCell>
                      <TableCell className="text-white">
                        {" "}
                        {t("Department")}{" "}
                      </TableCell>
                      <TableCell className="text-white">
                        {" "}
                        {t("Month")}{" "}
                      </TableCell>
                      <TableCell className="text-white">
                        {" "}
                        {t("PaymentDate")}
                      </TableCell>
                      <TableCell className="text-white">
                        {" "}
                        {t("Action")}{" "}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {reports?.map((r, i) => (
                      <TableRow
                        key={i}
                        // sx={{ "&:last-child td, &:last-child th": { border: 1 } }}
                        className="border-t-2 border-navy"
                      >
                        <TableCell className="border-l-2">
                          {r?.employee.name}
                        </TableCell>
                        <TableCell className="border-l-2">
                          {r?.employee.email}
                        </TableCell>
                        <TableCell className="border-l-2">
                          {r?.department}
                        </TableCell>
                        <TableCell className="border-l-2">{r?.month}</TableCell>
                        <TableCell className="border-l-2">
                          {r?.payment_date}
                        </TableCell>
                        <TableCell className="border-l-2">
                          {r.employee_payslip_type === 2 ? (
                            <Link to={`/payroll/french-payslip/${r.id}`}>
                              <Button variant="contained" color="info">
                                {t("View")}
                              </Button>
                            </Link>
                          ) : (
                            <Link to={`/payroll/view-payslip/${r.id}`}>
                              <Button variant="contained" color="info">
                                {t("View")}
                              </Button>
                            </Link>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}
        </>
      )}
    </div>
  );
}
