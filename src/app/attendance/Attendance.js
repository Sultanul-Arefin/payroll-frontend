import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  TextField,
} from "@mui/material";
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
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { MoreVert } from "@mui/icons-material";
import Typography from "@mui/material/Typography";
import { truncate } from "lodash";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Attendance() {
  const [loader, setLoader] = useState(false);
  const [edit, setEdit] = useState({
    state: false,
    id: null,
  });
  const accessToken = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [modalData, setModalData] = useState({});
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [fromDate, setFromDate] = useState("");

  const handleFromDateChange = (event) => {
    setFromDate(event.target.value);
  };
  //manage updated time
  const [updatedInTime, setUpdatedInTime] = useState("");
  const [updatedOutTime, setUpdatedOutTime] = useState("");
  //progress bar
  const percentage = 50;
  //update current date and time
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

  const [toDate, setToDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const options = { weekday: "long", day: "numeric", month: "long" };
    const formattedDate = today.toLocaleDateString("en-GB", options); // "en-GB" ensures the day comes before the month
    setToDate(formattedDate);
  }, []);

  const [officeType, setOfficeType] = React.useState("");

  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handlePopoverClick = (event, data) => {
    setAnchorEl(event.currentTarget);
    setModalData(data);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleChange = (event) => {
    setOfficeType(event.target.value);
  };

  const handleClickOpen = (index) => {
    setSelectedRowIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setSelectedRowIndex(null);
  };

  // manage confirm modal
  const [openModal, setOpenModal] = useState(false);
  const [confirmBoxData, setConfirmBoxData] = useState({});
  const handleOpenModal = (data) => {
    setOpenModal(true);
    setConfirmBoxData(data);
    setAnchorEl(null);
  };
  const handleCloseModal = () => setOpenModal(false);

  // get departments data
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

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setDepartments(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // get employees data
  useEffect(() => {
    if (departmentId) {
      fetch(
        `${process.env.REACT_APP_API_ROOT}/user?department_id=${departmentId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )
        .then((res) => {
          if (res.status === 401) {
            // Handle 401 Unauthorized
            navigate("/sign-in");
          } else {
            return res.json();
          }
        })
        .then((data) => {
          if (data) {
            setEmployees(data.data);
          }
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [departmentId]);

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

  //get attendance
  const { isLoading, isError, data, refetch } = useQuery(
    ["attendance"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/attendance`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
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
    const postData = {
      dates: dates,
      in_time: in_time,
      out_time: out_time,
      office_type: officeType,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/attendance`, requestOptions)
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
  //add admin attendance
  const handleAddAdminAttendance = (e) => {
    setLoader(true);
    e.preventDefault();
    const in_time = e.target.in_time.value;
    const out_time = e.target.out_time.value;
    const postData = {
      dates: fromDate,
      in_time: in_time,
      out_time: out_time,
      office_type: officeType,
      user_id: employeeId,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/manual-attendance-by-admin`,
      requestOptions
    )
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

  //update attendance
  const handleUpdateAttendance = () => {
    setLoader(true);
    const payload = {
      in_time: updatedInTime,
      out_time: updatedOutTime,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payload),
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-attendance-details/${edit.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          refetch();
          setSelectedRowIndex(null);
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

  //delete attendance
  const handleDeleteAttendance = (id) => {
    const payload = { _method: "DELETE" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/attendance/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleCloseModal();
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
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
              <p className="text-gray-600 font-semibold">{t("OnTime")}</p>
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
              <p className="text-gray-600 font-semibold">{t("AverageTime")}</p>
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
            <div className="h-8 w-full bg-navy rounded-full"></div>
            <p className="text-gray-600">{toDate}</p>
          </div>
        </div>
        {data?.meta?.attendance_type_key === 1 ? (
          <div>
            <p className="font-semibold">{t("Action")}</p>
            <form
              onSubmit={
                userInfo?.user_role === "ADMIN"
                  ? handleAddAdminAttendance
                  : handleAddAttendance
              }
              className="min-h-[180px] mt-16 p-16 rounded-xl bg-white shadow"
            >
              <div className="flex justify-between items-center">
                <p className="text-xl font-semibold text-navy">{currentTime}</p>
                <p className="font-semibold">
                  {userInfo?.user_role === "ADMIN" &&
                    "Past Attendance by Admin"}
                </p>

                <p className="text-xl font-semibold text-navy">{currentDate}</p>
              </div>

              {userInfo?.user_role === "ADMIN" ? (
                <div className="grid grid-cols-2 gap-8 my-16">
                  <FormControl fullWidth>
                    <InputLabel id="select-department-label">
                      {t("SelectDepartment")}
                    </InputLabel>
                    <Select
                      labelId="select-department-label"
                      id="select-department"
                      label={t("SelectDepartment")}
                      defaultValue=""
                      onChange={(e) => setDepartmentId(e.target.value)}
                    >
                      {departments.map((d, i) => (
                        <MenuItem key={i} value={d.id}>
                          {d.department_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl fullWidth>
                    <InputLabel id="select-employee-label">
                      {t("SelectEmployee")}
                    </InputLabel>
                    <Select
                      labelId="select-employee-label"
                      id="select-employee"
                      label={t("SelectEmployee")}
                      defaultValue=""
                      disabled={employees.length === 0}
                      onChange={(e) => setEmployeeId(e.target.value)}
                    >
                      {employees.map((e, i) => (
                        <MenuItem key={i} value={e.id}>
                          {e.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <TextField
                    type="date"
                    fullWidth
                    value={fromDate}
                    onChange={handleFromDateChange}
                  />
                  <FormControl fullWidth>
                    <InputLabel id="office-type">
                      {t("SelectOfficeType")}
                    </InputLabel>
                    <Select
                      labelId="office-type"
                      id="demo-simple-select"
                      value={officeType}
                      label={t("SelectOfficeType")}
                      onChange={handleChange}
                    >
                      <MenuItem value={1}>From Office</MenuItem>
                      <MenuItem value={2}>From Home</MenuItem>
                    </Select>
                  </FormControl>
                  <div className="w-full">
                    <TextField type="time" fullWidth name="in_time" required />
                    <p className="mt-4 ml-4 font-semibold">{t("InTime")}</p>
                  </div>
                  <div className="w-full">
                    <TextField type="time" fullWidth name="out_time" required />
                    <p className="mt-4 ml-4 font-semibold">{t("OutTime")}</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="my-16">
                    <FormControl fullWidth>
                      <InputLabel id="office-type">
                        {t("SelectOfficeType")}
                      </InputLabel>
                      <Select
                        labelId="office-type"
                        id="demo-simple-select"
                        value={officeType}
                        label={t("SelectOfficeType")}
                        onChange={handleChange}
                      >
                        <MenuItem value={1}>From Office</MenuItem>
                        <MenuItem value={2}>From Home</MenuItem>
                      </Select>
                    </FormControl>
                  </div>
                  <div className="flex gap-8 my-16">
                    <div className="w-full">
                      <TextField
                        type="time"
                        fullWidth
                        name="in_time"
                        required
                      />
                      <p className="mt-4 ml-4 font-semibold">{t("InTime")}</p>
                    </div>
                    <div className="w-full">
                      <TextField
                        type="time"
                        fullWidth
                        name="out_time"
                        required
                      />
                      <p className="mt-4 ml-4 font-semibold">{t("OutTime")}</p>
                    </div>
                  </div>
                  <p className="text-red my-16 font-semibold">
                    {t("AttendanceText")}
                  </p>
                </>
              )}

              <Button type="submit" variant="contained" color="secondary">
                {loader ? (
                  <MoonLoader
                    color={"#ffffff"}
                    size={18}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                  />
                ) : (
                  <>{t("AddAttendance")}</>
                )}
              </Button>
            </form>
          </div>
        ) : (
          <div>
            <p className="font-semibold">{t("MachineAttendance")}</p>
            <div className="min-h-[180px] mt-16 p-16 rounded-xl bg-white shadow list-decimal text-red font-semibold text-justify">
              <p>* {t("MachineAttendanceText1")}</p>
              <p>* {t("MachineAttendanceText2")}</p>
              <p>* {t("MachineAttendanceText3")}</p>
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
              <TableCell className="text-white font-semibold">
                {t("GivenTime")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("InTime")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("OutTime")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("OfficeType")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("WorkTime")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("LunchTime")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("OfficeHour")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("WorkedHour")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("Status")}
              </TableCell>
              <TableCell className="text-white font-semibold">
                {t("Action")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.data?.map((a, i) => (
              <TableRow key={i} className="border-b-2">
                <TableCell>{a?.date}</TableCell>
                <TableCell className="border-l-2">{a?.created_at}</TableCell>
                <TableCell className="border-l-2">
                  {a?.details[0]?.in_time}
                </TableCell>
                <TableCell className="border-l-2">
                  {a?.details[0]?.out_time}
                </TableCell>
                <TableCell className="border-l-2">
                  {a?.details[0]?.office_type}
                </TableCell>
                <TableCell className="border-l-2">
                  {a?.working_hours_per_day}
                </TableCell>
                <TableCell className="border-l-2">
                  {a?.lunch_and_others_per_day}
                </TableCell>
                <TableCell className="border-l-2">
                  {a?.total_office_hours}
                </TableCell>
                <TableCell className="border-l-2">{a?.hours_worked}</TableCell>
                <TableCell className="uppercase border-l-2">
                  {a?.status}
                </TableCell>
                <TableCell className="border-l-2">
                  <button
                    aria-describedby={id}
                    variant="contained"
                    onClick={(e) => handlePopoverClick(e, a)}
                  >
                    <MoreVert />
                  </button>
                  <Popover
                    id={id}
                    open={open}
                    anchorEl={anchorEl}
                    onClose={handlePopoverClose}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "left",
                    }}
                  >
                    <>
                      <MenuItem onClick={() => handleClickOpen(i)}>
                        <VisibilityIcon className="text-navy mr-5" />
                        {t("Details")}
                      </MenuItem>
                      {modalData?.is_deletable === 1 && (
                        <MenuItem
                          onClick={() => {
                            handleOpenModal(modalData);
                          }}
                        >
                          <DeleteIcon className="text-red-500 mr-5" />
                          {t("Delete")}
                        </MenuItem>
                      )}
                    </>
                  </Popover>
                </TableCell>
                <Dialog
                  open={selectedRowIndex === i}
                  TransitionComponent={Transition}
                  keepMounted
                  onClose={handleClose}
                  aria-describedby="alert-dialog-slide-description"
                  fullWidth={true}
                  maxWidth={"md"}
                >
                  <DialogTitle>{t("Details")}</DialogTitle>
                  <DialogContent>
                    <Table className="rounded shadow">
                      <TableHead className="bg-navy">
                        <TableRow>
                          <TableCell className="text-white">
                            {t("OfficeType")}
                          </TableCell>
                          <TableCell className="text-white">
                            {t("InTime")}
                          </TableCell>
                          <TableCell className="text-white">
                            {t("OutTime")}
                          </TableCell>
                          {modalData?.is_editable === 1 && (
                            <TableCell className="text-white">
                              {t("Action")}
                            </TableCell>
                          )}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {modalData?.details?.map((ad, i) => (
                          <TableRow key={i}>
                            <TableCell>{ad.office_type}</TableCell>
                            <TableCell>
                              {edit.state && edit.id === ad?.id ? (
                                <TextField
                                  type="time"
                                  fullWidth
                                  name="in_time"
                                  onChange={(e) =>
                                    setUpdatedInTime(e.target.value)
                                  }
                                  required
                                />
                              ) : (
                                <>{ad.in_time}</>
                              )}
                            </TableCell>
                            <TableCell>
                              {edit.state && edit.id === ad?.id ? (
                                <TextField
                                  type="time"
                                  fullWidth
                                  name="out_time"
                                  onChange={(e) =>
                                    setUpdatedOutTime(e.target.value)
                                  }
                                  required
                                />
                              ) : (
                                <>{ad.out_time}</>
                              )}
                            </TableCell>
                            {modalData?.is_editable === 1 && (
                              <TableCell>
                                {edit.state && edit.id === ad?.id ? (
                                  <div className="flex gap-4">
                                    <Button
                                      onClick={() =>
                                        setEdit({
                                          state: false,
                                          id: null,
                                        })
                                      }
                                      size="small"
                                      variant="contained"
                                      color="error"
                                    >
                                      {t("Cancel")}
                                    </Button>
                                    <Button
                                      onClick={handleUpdateAttendance}
                                      size="small"
                                      variant="contained"
                                      color="secondary"
                                      disabled={
                                        updatedInTime === "" ||
                                        updatedOutTime === ""
                                      }
                                    >
                                      {loader ? (
                                        <MoonLoader
                                          color={"#ffffff"}
                                          size={14}
                                          aria-label="Loading Spinner"
                                          data-testid="loader"
                                        />
                                      ) : (
                                        "Update"
                                      )}
                                    </Button>
                                  </div>
                                ) : (
                                  <Button
                                    onClick={() =>
                                      setEdit({
                                        state: true,
                                        id: ad?.id,
                                      })
                                    }
                                    size="small"
                                    variant="contained"
                                    color="secondary"
                                  >
                                    {" "}
                                    {t("Edit")}
                                  </Button>
                                )}
                              </TableCell>
                            )}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </DialogContent>
                  <DialogActions className="p-24">
                    <Button
                      onClick={handleClose}
                      size="small"
                      variant="contained"
                      color="error"
                    >
                      {t("Close")}
                    </Button>
                  </DialogActions>
                </Dialog>
                {/* confirm box  */}
                <Dialog
                  open={openModal}
                  TransitionComponent={Transition}
                  onClose={handleCloseModal}
                  aria-labelledby="modal-modal-title"
                  aria-describedby="modal-modal-description"
                >
                  <DialogContent className="flex flex-col items-center gap-16">
                    <p className="text-xl font-semibold">Are you sure?</p>
                    <p>
                      You want to delete attendance of{" "}
                      <span className="font-semibold">
                        {confirmBoxData?.date}
                      </span>
                    </p>
                    <div className="flex gap-4">
                      <Button
                        onClick={() =>
                          handleDeleteAttendance(confirmBoxData?.id)
                        }
                        size="small"
                        variant="contained"
                        color="secondary"
                      >
                        {t("Confirm")}
                      </Button>
                      <Button
                        onClick={handleCloseModal}
                        size="small"
                        variant="contained"
                        color="error"
                      >
                        {t("Cancel")}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
