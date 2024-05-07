import React, { useContext, useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Loader from "src/components/Loader";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { useQuery } from "@tanstack/react-query";
import { MoonLoader } from "react-spinners";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Attendance() {
  const [loader, setLoader] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  //progress bar
  const percentage = 50;
  //update current date and time
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

  const [officeType, setOfficeType] = React.useState("");

  // console.log(officeType);

  const handleChange = (event) => {
    setOfficeType(event.target.value);
  };

  const handleClickOpen = (index) => {
    setSelectedRowIndex(index);
  };

  const handleClose = () => {
    setSelectedRowIndex(null);
  };

  //time schedule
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

  //get tasks information
  const { isLoading, isError, data, refetch } = useQuery(
    ["attendance"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/attendance`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    if (response.status === 401) {
      navigate("/sign-in");
    }
    return response.json();
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return console.error(isError.message);
  }

  //add attendance
  const handleAddAttendance = (e) => {
    setLoader(true);
    e.preventDefault();
    const dates = currentDate;
    const in_time = e.target.in_time.value;
    const out_time = e.target.out_time.value;
    const postData = { dates: dates, in_time: in_time, out_time: out_time, office_type: officeType };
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
          refetch();
          toast.success(jsonResponse.message);
          setLoader(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setLoader(false);
          }
        } else if (jsonResponse.status === "warning") {
          toast.error(jsonResponse.message);
          setLoader(false);
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <div className="p-24">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-16">
        <div>
          <p className="font-semibold">{t("AttendanceStatus")}</p>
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
          <p className="font-semibold">{t("Timings")}</p>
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
        {data?.meta?.attendance_type_key === 1 ? (
          <div>
            <p className="font-semibold">{t("Action")}</p>
            <form
              onSubmit={handleAddAttendance}
              className="min-h-[180px] mt-16 p-16 rounded-xl bg-white shadow"
            >
              <div className="flex justify-between">
                <p className="text-xl font-semibold text-navy">{currentTime}</p>
                <p className="text-xl font-semibold text-navy">{currentDate}</p>
              </div>
              <div className="mt-16">
                <FormControl fullWidth required>
                  <InputLabel id="office-type">Select Office Type</InputLabel>
                  <Select
                    labelId="office-type"
                    id="demo-simple-select"
                    value={officeType}
                    label="Select Office Type"
                    onChange={handleChange}
                  >
                    <MenuItem value={1}>From Office</MenuItem>
                    <MenuItem value={2}>From Home</MenuItem>
                  </Select>
                </FormControl>
                <div className="flex gap-8 my-16">
                  <div className="w-full">
                    <TextField type="time" fullWidth name="in_time" required />
                    <p className="mt-4 ml-4 font-semibold">In Time</p>
                  </div>
                  <div className="w-full">
                    <TextField type="time" fullWidth name="out_time" required />
                    <p className="mt-4 ml-4 font-semibold">Out Time</p>
                  </div>
                </div>
                <Button type="submit" variant="contained" color="secondary">
                  {loader ? (
                    <MoonLoader
                      color={"#ffffff"}
                      size={18}
                      aria-label="Loading Spinner"
                      data-testid="loader"
                    />
                  ) : (
                    "Add Attendance"
                  )}
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <div>
            <p className="font-semibold">Machine Attendance</p>
            <div className="min-h-[180px] mt-16 p-16 rounded-xl bg-white shadow list-decimal text-red font-semibold text-justify">
              <p>* You're assigned to give attendance from machine.</p>
              <p>* Please, give machine attendance.</p>
              <p>
                * If you don't have machine access, please contact with HR - HR
                will change your attendance to regular/web attendance.
              </p>
            </div>
          </div>
        )}
      </div>
      <p className="mt-16 font-semibold">{t("Log")}</p>
      <TableContainer component={Paper} className="mt-16">
        <Table sx={{ minWidth: 650 }} aria-label="attaendance table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white font-semibold">
                {t("Date")}
              </TableCell>
              <TableCell className="text-white font-semibold">Time</TableCell>
              <TableCell className="text-white font-semibold">Status</TableCell>
              <TableCell className="text-white font-semibold">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.data?.map((a, i) => (
              <TableRow
                key={i}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell>{a?.date}</TableCell>
                <TableCell>{a?.created_at}</TableCell>
                <TableCell className="uppercase">{a.status}</TableCell>
                <TableCell>
                  <Button
                    onClick={() => handleClickOpen(i)}
                    size="small"
                    variant="contained"
                    color="secondary"
                  >
                    Details
                  </Button>
                  <Dialog
                    open={selectedRowIndex === i}
                    TransitionComponent={Transition}
                    keepMounted
                    onClose={handleClose}
                    aria-describedby="alert-dialog-slide-description"
                    fullWidth={true}
                    maxWidth={"md"}
                  >
                    <DialogTitle>Details</DialogTitle>
                    <DialogContent>
                      <Table className="rounded shadow">
                        <TableHead className="bg-navy">
                          <TableRow>
                            <TableCell className="text-white">
                              Office Type
                            </TableCell>
                            <TableCell className="text-white">
                              In Time
                            </TableCell>
                            <TableCell className="text-white">
                              Out Time
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {a.details.map((ad, i) => (
                            <TableRow key={i}>
                              <TableCell>{ad.office_type}</TableCell>
                              <TableCell>{ad.in_time}</TableCell>
                              <TableCell>{ad.out_time}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </DialogContent>
                    <DialogActions>
                      <Button
                        onClick={handleClose}
                        size="small"
                        variant="contained"
                        color="error"
                      >
                        Close
                      </Button>
                    </DialogActions>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
