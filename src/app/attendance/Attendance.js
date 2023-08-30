import React, { useContext, useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Attendance() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  //progress bar
  const percentage = 50;
  //update current date and time
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();

      // Update the current date
      const formattedDate = now.toISOString().substring(0, 10);
      setCurrentDate(formattedDate);

      // Update the current time
      const formattedTime = now.toLocaleTimeString();
      setCurrentTime(formattedTime);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  // Get the current day (0 - Sunday, 1 - Monday, ..., 6 - Saturday)
  const currentDay = new Date().getDay();

  // Array of day names
  const days = ["S", "M", "T", "W", "T", "F", "S"];

  //add attendance
  const handleAddAttendance = (e) => {
    e.preventDefault();
    const dates = currentDate;
    const in_time = e.target.in_time.value;
    const out_time = e.target.out_time.value;
    const postData = { dates: dates, in_time: in_time, out_time: out_time };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(`https://tellpe.com/api/v1/attendance`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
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

  return (
    <div className="p-24">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-16">
        <div>
          <p className="font-semibold">
            {t("AttendanceStatus")}
          </p>
          <div className="min-h-[180px] flex items-center justify-between gap-16 mt-16 p-16">
            <div className="flex flex-col gap-8 items-center ">
              <div style={{ width: 120, height: 120 }}>
                <CircularProgressbar
                  value={percentage}
                  text={`${percentage}%`}
                  background
                  backgroundPadding={6}
                  styles={buildStyles({
                    backgroundColor: "#3730A3",
                    textColor: "#fff",
                    pathColor: "#fff",
                    trailColor: "transparent",
                  })}
                />
              </div>
              <p className="text-gray-600 font-semibold">ON TIME</p>
            </div>
            <div className="flex flex-col gap-8 items-center">
              <div style={{ width: 120, height: 120 }}>
                <CircularProgressbar
                  value={percentage}
                  text={`${percentage}%`}
                  background
                  backgroundPadding={6}
                  styles={buildStyles({
                    backgroundColor: "#3730A3",
                    textColor: "#fff",
                    pathColor: "#fff",
                    trailColor: "transparent",
                  })}
                />
              </div>
              <p className="text-gray-600 font-semibold">Average Time</p>
            </div>
          </div>
        </div>
        <div>
          <p className="font-semibold">
            {t("Timings")}
          </p>
          <div className="min-h-[180px] mt-16 p-16 rounded-xl flex flex-col gap-16 justify-center bg-white shadow">
            <div className="flex justify-between items-center space-x-4">
              {days.map((day, index) => (
                <div
                  key={index}
                  className={`w-[40px] h-[40px] font-semibold rounded-full flex justify-center items-center text-white ${
                    currentDay === index ? "bg-navy" : "bg-gray-400"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
            <p>Today (10 AM - 8 PM)</p>
            <div className="h-8 w-full bg-navy rounded-full"></div>
            <p className="text-gray-600">Shift change on Monday, 11 July</p>
          </div>
        </div>
        <div>
          <p className="font-semibold">
            {t("Action")}
          </p>
          <form
            onSubmit={handleAddAttendance}
            className="min-h-[180px] mt-16 p-16 rounded-xl bg-white shadow"
          >
            <div className="flex justify-between">
              <p className="text-xl font-semibold text-navy">{currentTime}</p>
              <p className="text-xl font-semibold text-navy">{currentDate}</p>
            </div>
            <div className="mt-8">
              <div className="flex gap-8 mb-8">
                <TextField type="time" fullWidth name="in_time" />
                <TextField type="time" fullWidth name="out_time" />
              </div>
              <Button type="submit" variant="contained" color="secondary">
                {t("AddAttendance")}
              </Button>
            </div>
          </form>
        </div>
      </div>
      <p className="mt-16 font-semibold">
      {t("Log")}
      </p>
      <TableContainer component={Paper} className="mt-16">
        <Table sx={{ minWidth: 650 }} aria-label="attaendance table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white font-semibold">
                {t("Date")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("AttendanceVisual")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("EffectiveHours")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("GrossHours")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("Arrival")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("Log")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell>11 july</TableCell>
              <TableCell>
                <div className="h-12 w-12 rounded-full bg-navy relative">
                </div>
              </TableCell>
              <TableCell>8 Hours</TableCell>
              <TableCell>8 Hours</TableCell>
              <TableCell>9:00 am</TableCell>
              <TableCell>6:00 pm</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <div></div>
    </div>
  );
}
