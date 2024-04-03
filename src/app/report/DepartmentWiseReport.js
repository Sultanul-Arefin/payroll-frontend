import {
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

export default function DepartmentWiseReport() {
  const accessToken = localStorage.getItem("accessToken");
  const [loader, setLoader] = useState(false);
  const [reports, setReports] = useState([]);
  // console.log(reports);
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
        const response = await fetch("https://tellpe.com/api/v1/departments", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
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
  //get reports
  useEffect(() => {
    // Check if department and month are not empty
    if (department !== "" && month !== "") {
      setLoader(true); // Show loader while fetching data
      const fetchData = async () => {
        try {
          const response = await fetch(
            `https://tellpe.com/api/v1/department-wise-report?department_id=${department}&month=${month}`,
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
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-xl font-semibold text-navy">Department</h2>
        <FormControl fullWidth className="md:w-1/3 mt-24">
          <InputLabel id="demo-simple-select-label">
            Select Department
          </InputLabel>
          <Select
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
        <FormControl fullWidth className="md:w-1/3">
          <InputLabel id="month-label">Select Month</InputLabel>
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
      </div>
      <h2 className="text-xl font-semibold text-navy">Employee List</h2>
      {loader ? (
        <Loader />
      ) : (
        <>
          {reports?.length === 0 ? (
            <p className="mt-24 text-xl text-center">
              Search with Department and Month
            </p>
          ) : (
            <TableContainer component={Paper} className="mt-12">
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="text-white">Months</TableCell>
                    <TableCell className="text-white">Employee Name</TableCell>
                    <TableCell className="text-white">Department</TableCell>
                    <TableCell className="text-white">Action</TableCell>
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
                      <TableCell>{r?.employee.name}</TableCell>
                      <TableCell>{r?.department}</TableCell>
                      <TableCell>View</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}
    </section>
  );
}
