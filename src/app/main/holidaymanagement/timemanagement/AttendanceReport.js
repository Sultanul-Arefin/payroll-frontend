import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import React, { useState } from "react";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function AttendanceReport() {
  const accessToken = localStorage.getItem("accessToken");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [loader, setLoader] = useState(false);
  const [data, setData] = useState([]);

  const tableHeads = [
    "NAME",
    "DEPARTMENT",
    "PRESENT DAYS",
    "OVERTIME",
    "EARLY DEPARTURE",
    "DOUBLE OVERTIME",
    "ANNUAL LEAVE",
    "SICK LEAVE",
    "UNPAID SICK LEAVE",
    "RECUPERATED HOUR",
  ];

  //get data
  const handleGetData = () => {
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/attendance-report?from_date=${from}&to_date=${to}`,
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
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  };
  return (
    <section>
      <div className="md:w-1/3 mx-auto flex flex-col gap-16">
        <p>Select from date</p>
        <TextField type="date" onChange={e => setFrom(e.target.value)} />

        <p>Select to date</p>
        <TextField type="date" onChange={e => setTo(e.target.value)} />

        <Button onClick={handleGetData} variant="contained" color="secondary">
          {loader ? (
            <MoonLoader
              color={"#ffffff"}
              size={18}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          ) : (
            "Submit"
          )}
        </Button>
      </div>
      <TableContainer component={Paper} className="mt-24">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              {tableHeads.map((t, i) => (
                <TableCell key={i} className="text-white">
                  {t}{" "}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((d, i) => (
              <TableRow key={i} className="border-b-2">
                <TableCell>{d?.name}</TableCell>
                <TableCell className="border-l-2">{d?.department_name}</TableCell>
                <TableCell className="border-l-2">{d?.present_days}</TableCell>
                <TableCell className="border-l-2">{d?.overtime}</TableCell>
                <TableCell className="border-l-2">{d?.early_departure}</TableCell>
                <TableCell className="border-l-2">{d?.double_overtime}</TableCell>
                <TableCell className="border-l-2">{d?.annual_leave}</TableCell>
                <TableCell className="border-l-2">{d?.sick_leave}</TableCell>
                <TableCell className="border-l-2">{d?.unpaid_sick_leave_absent}</TableCell>
                <TableCell className="border-l-2">{d?.recuperated_hour}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </section>
  );
}
