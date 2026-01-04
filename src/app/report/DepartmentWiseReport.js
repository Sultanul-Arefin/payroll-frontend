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
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";

export default function DepartmentWiseReport() {
  const{t}=useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const [loader, setLoader] = useState(false);
  const [reports, setReports] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [department, setDepartment] = useState("");
  const [month, setMonth] = useState("");
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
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
  //get reports
  useEffect(() => {
    // Check if department and month are not empty
    if (department !== "" && month !== "") {
      setLoader(true); // Show loader while fetching data
      const fetchData = async () => {
        try {
          const response = await fetch(
            `${process.env.REACT_APP_API_ROOT}/department-wise-report?department_id=${department}&month=${month}`,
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
  }, [department, month]);

  return (
    <section className="m-24 p-24">
      <div className="md:flex justify-center">
        <Paper className="flex flex-col md:w-1/3 gap-12 p-24 rounded-xl">
          <h2 className="text-xl font-semibold text-navy">
            {t("DepartmentWiseReport")}
          </h2>
          {/* <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">
              {t("SelectDepartment")}
            </InputLabel>
            <Select
              labelId="department-label"
              id="department_id"
              label={t("SelectDepartment")}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {departments.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl> */}

          <FormControl fullWidth>
            <InputLabel id="department-label">
              {t("SelectDepartment")}
            </InputLabel>

            <Select
              labelId="department-label"
              id="department_id"
              label={t("SelectDepartment")}
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {/* ✅ All option */}
              <MenuItem value="all">
                All
              </MenuItem>

              {/* ✅ Department list */}
              {departments.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="month-label">{t("SelectMonth")}</InputLabel>
            <Select
              labelId="month-label"
              id="month_id"
              label="Select Month"
              onChange={(e) => setMonth(e.target.value)}
            >
              {months.map((m, i) => (
                <MenuItem value={m} key={i}>
                  {m}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>
      </div>

      {loader ? (
        <Loader />
      ) : (
        <>
          {reports?.length === 0 ? (
            <p className="mt-24 text-xl font-semibold text-red text-center">
              {t("SearchWithDepartmentAndMonth")}
            </p>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-navy mt-24">
                {t("EmployeeList")}
              </h2>
              <TableContainer component={Paper} className="mt-12">
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead className="bg-navy">
                    <TableRow>
                      <TableCell className="text-white">{t("Months")}</TableCell>
                      <TableCell className="text-white">
                        {t("EmployeeName")}
                      </TableCell>
                      <TableCell className="text-white">{t("Department")}</TableCell>
                      <TableCell className="text-white">{t("Action")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {reports?.map((r, i) => (
                      <TableRow
                        key={i}
                        // sx={{ "&:last-child td, &:last-child th": { border: 1 } }}
                        className="border-t-2 border-navy"
                      >
                        <TableCell>{r?.month}</TableCell>
                        <TableCell className="border-l-2">
                          {r?.employee.name}
                        </TableCell>
                        <TableCell className="border-l-2">
                          {r?.department}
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
    </section>
  );
}
