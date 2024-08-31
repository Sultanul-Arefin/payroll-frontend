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
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function InternalReport() {
  const [loader, setLoader] = useState(false);
  const [type, setType] = useState("all");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [department, setDepartment] = useState("");
  const [employee, setEmployee] = useState("");

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [reports, setReports] = useState([]);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 15 }, (_, index) => currentYear - index);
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
        const response = await fetch(`${process.env.REACT_APP_API_ROOT}/departments`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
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

  //get employee data
  useEffect(() => {
    if (department !== "") {
      let url = `${process.env.REACT_APP_API_ROOT}/user?is_activated=1&department_id=${department}`;
      const fetchData = async () => {
        try {
          const response = await fetch(url, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          });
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
    }
  }, [department]);

  //get reports
  const fetchData = async () => {
    setLoader(true);
    let url = `${process.env.REACT_APP_API_ROOT}/internal-report?type=${type}&department_id=${department}&employee_id=${employee}`;
    if (type === "yearly") {
      url = `${process.env.REACT_APP_API_ROOT}/internal-report?type=${type}&department_id=${department}&employee_id=${employee}&year=${year}`;
    } else if (type === "monthly") {
      url = `${process.env.REACT_APP_API_ROOT}/internal-report?type=${type}&department_id=${department}&employee_id=${employee}&month=${month}`;
    }
    try {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      const jsonData = await response.json();
      if (response.status === 401) {
        // Handle unauthorized access
        return;
      }
      if (response.status === 403) {
        // Handle forbidden access
        return;
      }
      if (response.status === 409) {
        // Handle conflict
        return;
      }
      // Set the reports state with the fetched data
      setReports(jsonData.data);
      setLoader(false);
    } catch (error) {
      // Handle errors
      console.error(error);
    }
  };

  // Handle button click
  const handleButtonClick = () => {
    // Call the fetchData function
    fetchData();
  };

  return (
    <section className="m-24 p-24">
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-xl font-semibold text-navy">
          Company Internal Report
        </h2>
        <FormControl fullWidth className="md:w-1/3 mt-24">
          <InputLabel id="demo-simple-select-label">Select Type</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={type}
            label="Select Type"
            onChange={(e) => setType(e.target.value)}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="monthly">Monthly</MenuItem>
            <MenuItem value="yearly">Yearly</MenuItem>
          </Select>
        </FormControl>
        {type === "monthly" && (
          <FormControl fullWidth className="md:w-1/3">
            <InputLabel id="month-label">Select Month</InputLabel>
            <Select
              labelId="month-label"
              id="month_id"
              value={month}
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
        )}
        {type === "yearly" && (
          <FormControl fullWidth className="md:w-1/3">
            <InputLabel id="month-label">Select Year</InputLabel>
            <Select
              labelId="year-label"
              id="year_id"
              value={year}
              label="Select Year"
              onChange={(e) => setYear(e.target.value)}
            >
              {years.map((y, i) => (
                <MenuItem value={y} key={i}>
                  {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {type !== "all" && (
          <FormControl fullWidth className="md:w-1/3">
            <InputLabel id="department-label">Select Department</InputLabel>
            <Select
              defaultValue={department}
              labelId="department-label"
              id="department_id"
              label="Select Department"
              onChange={(e) => setDepartment(e.target.value)}
            >
              {departments.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
        {employees.length > 0 && (
          <FormControl fullWidth className="md:w-1/3">
            <InputLabel id="employee-label">Select Employee</InputLabel>
            <Select
              defaultValue={employee}
              labelId="employee-label"
              id="employee_id"
              label="Select Employee"
              onChange={(e) => setEmployee(e.target.value)}
            >
              {employees.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        <Button
          onClick={handleButtonClick}
          variant="contained"
          color="secondary"
        >
          Get Report
        </Button>
      </div>
      {loader ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} className="mt-12">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white">Name</TableCell>
                <TableCell className="text-white">Hours</TableCell>
                <TableCell className="text-white">Total Hourly Pay</TableCell>
                <TableCell className="text-white">Taxable Allowances</TableCell>
                <TableCell className="text-white">
                  Non Taxable Allowances
                </TableCell>
                <TableCell className="text-white">Total Gross Pay</TableCell>
                <TableCell className="text-white">Taxable Gross Pay</TableCell>
                <TableCell className="text-white">Y.T.D. Tax Paid</TableCell>
                <TableCell className="text-white">
                  Total Staff Contribution (S+O)
                </TableCell>
                <TableCell className="text-white">
                  Total Company Contribution (S+O)
                </TableCell>
                <TableCell className="text-white">Total Staff Cost</TableCell>
                <TableCell className="text-white">Total Net Pay</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports?.map((r, i) => (
                <TableRow key={i}>
                  <TableCell>{r?.employee}</TableCell>
                  <TableCell>{r?.hours_worked}</TableCell>
                  <TableCell>{r?.wages}</TableCell>
                  <TableCell>{r?.taxable_allowances}</TableCell>
                  <TableCell>{r?.non_taxable_allowance}</TableCell>
                  <TableCell>{r?.total_gross_pay}</TableCell>
                  <TableCell>{r?.taxable_gross_pay}</TableCell>
                  <TableCell>{r?.y_t_d_tax_paid}</TableCell>
                  <TableCell>{r?.total_staff_contribution}</TableCell>
                  <TableCell>{r?.total_company_contribution}</TableCell>
                  <TableCell>{r?.total_staff_cost}</TableCell>
                  <TableCell>{r?.total_net_pay}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </section>
  );
}
