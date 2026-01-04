import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  Backdrop,
  Box,
  Button,
  DialogContentText,
  Fade,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Modal,
  Popover,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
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
import { MoonLoader } from "react-spinners";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ebfinitLogo from "../../../src/images/ebfinit.png";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import {
  CheckCircle,
  Close,
  Email,
  MoreVert,
  PeopleAlt,
  Phone,
} from "@mui/icons-material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 4,
  boxShadow: 24,
  p: 4,
};

export default function Attendance() {
  const { t } = useTranslation();
  const [loader, setLoader] = useState(false);
  const [updateLoader, setUpdateLoader] = useState(false);
  const [getLoader, setGetLoader] = useState(false);
  const [edit, setEdit] = useState({
    state: false,
    id: null,
  });
  const accessToken = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const navigate = useNavigate();
  const [openMachineModal, setOpenMachineModal] = React.useState(false);
  const [openDocs, setOpenDocs] = React.useState(false);
  const handleOpenMachineModal = () => setOpenMachineModal(true);
  const handleCloseMachineModal = () => setOpenMachineModal(false);

  const handleClickOpenDocs = (d) => {
    setOpenDocs(true);
  };

  const handleCloseDocs = () => {
    setOpenDocs(false);
  };

  const [modalData, setModalData] = useState({});
  const [attendances, setAttendances] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [officeHours, setOfficeHours] = useState("");
  const [activeOfficeHours, setActiveOfficeHours] = useState("");
  const [inTime, setInTime] = useState("09:00");
  const [outTime, setOutTime] = useState("");
  const [overTimeType, setOverTimeType] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [fromDate, setFromDate] = useState("");
  //manage updated time
  const [updatedInTime, setUpdatedInTime] = useState("");
  const [updatedOutTime, setUpdatedOutTime] = useState("");
  //progress bar
  const percentage = 50;
  //update current date and time
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [officeType, setOfficeType] = React.useState("");

  const [toDate, setToDate] = useState("");
  const handleOverTime = (e) => {
    setOverTimeType(e.target.value);
  };

  const handleFromDateChange = (event) => {
    setFromDate(event.target.value);
  };

  // Function to calculate outTime based on officeHours (as a float)
  useEffect(() => {
    const calculateOutTime = () => {
      const inTimeDate = new Date(`1970-01-01T${inTime}:00`);

      const hours = Math.floor(officeHours);
      const minutes = (officeHours % 1) * 60;

      // Add office hours and minutes to inTime
      inTimeDate.setHours(inTimeDate.getHours() + hours);
      inTimeDate.setMinutes(inTimeDate.getMinutes() + minutes);

      const outTimeString = inTimeDate.toTimeString().slice(0, 5);
      setOutTime(outTimeString);
    };

    calculateOutTime();
  }, [officeHours]);

  // Function to calculate the difference and update state
  const handleTimeChange = (inTime, outTime) => {
    const inDate = new Date(`1970-01-01T${inTime}:00`);
    const outDate = new Date(`1970-01-01T${outTime}:00`);
    const timeDifferenceInMs = outDate - inDate;
    const hours = timeDifferenceInMs / 3600000;
    setActiveOfficeHours(hours);
  };

  useEffect(() => {
    handleTimeChange(inTime, outTime);
  }, [inTime, outTime]);

  // Function to calculate the difference between activeOfficeHours and officeHours
  const [difference, setDifference] = useState(null);
  const calculateDifference = () => {
    let calculatedDifference = 0;

    if (activeOfficeHours > officeHours) {
      calculatedDifference = activeOfficeHours - officeHours;
    } else if (activeOfficeHours < officeHours) {
      calculatedDifference = officeHours - activeOfficeHours;
    }
    setDifference(calculatedDifference);
  };

  useEffect(() => {
    calculateDifference();
  }, [activeOfficeHours, officeHours]);

  useEffect(() => {
    const today = new Date();
    const options = { weekday: "long", day: "numeric", month: "long" };
    const formattedDate = today.toLocaleDateString("en-GB", options); // "en-GB" ensures the day comes before the month
    setToDate(formattedDate);
  }, []);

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
  useEffect(() => {
    const fetchData = async () => {
      setGetLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/attendance`,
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
          setAttendances(jsonData.data);
          setMetaData(jsonData.meta);
          setOfficeHours(jsonData.meta.total_office_hours);
          setGetLoader(false);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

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
      is_overtime: overTimeType,
      hour: difference,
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
          toast.success(jsonResponse.message);
          window.location.reload();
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
    setUpdateLoader(true);
    const payload = {
      in_time: updatedInTime === "" ? modalData?.in_time : updatedInTime,
      out_time: updatedOutTime === "" ? modalData?.out_time : updatedOutTime,
      is_overtime: overTimeType,
      hour: difference,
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
          setSelectedRowIndex(null);
          toast.success(jsonResponse.message);
          window.location.reload();
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setUpdateLoader(false);
          }
        } else if (jsonResponse.status === "warning") {
          toast.error(jsonResponse.message);
          setUpdateLoader(false);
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
          handleCloseModal();
          window.location.reload();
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

  // get employees data for manual attendance
  const getEmployeeMetaData = async () => {
    if (employeeId) {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/get-user-data-for-manual-attendance-by-admin`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ user_id: employeeId }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          setMetaData(data?.data);
          setOfficeHours(data?.data?.total_office_hours);
        } else {
          console.log("Error:", response.statusText);
        }
      } catch (error) {
        console.error("Error during API call:", error);
      } finally {
      }
    }
  };

  useEffect(() => {
    if (employeeId) {
      getEmployeeMetaData();
    }
  }, [employeeId]);

  return (
    <div className="p-24">
      {getLoader ? (
        <Loader />
      ) : (
        <>
          <div className="grid sm:grid-cols-2 gap-16">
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
            {metaData?.attendance_type_key === 1 ? (
              <div>
                <div className="flex justify-between items-center">
                  <p className="font-semibold">{t("Action")}</p>

                  <div className="flex items-center gap-6">
                    {userInfo?.user_role === "ADMIN" && (
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        onClick={handleOpenMachineModal}
                      >
                        Machine Attendance
                      </Button>
                    )}
                    <Button variant="contained" onClick={handleClickOpenDocs}>
                      <QuestionMarkIcon color="error" />
                    </Button>
                  </div>

                  <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={openMachineModal}
                    onClose={handleCloseMachineModal}
                    closeAfterTransition
                    slots={{ backdrop: Backdrop }}
                    slotProps={{
                      backdrop: {
                        timeout: 500,
                      },
                    }}
                  >
                    <Fade in={openMachineModal}>
                      <Box sx={style}>
                        {/* Close button positioned absolutely in top right */}
                        <IconButton
                          aria-label="close"
                          onClick={handleCloseMachineModal}
                          sx={{
                            position: "absolute",
                            right: 8,
                            top: 8,
                            color: (theme) => theme.palette.grey[500],
                          }}
                        >
                          <Close />
                        </IconButton>

                        {/* logo here  */}
                        <div className="flex justify-center mb-8">
                          <img src={ebfinitLogo} className="h-[60px]" />
                        </div>

                        <Typography
                          id="transition-modal-title"
                          variant="h6"
                          component="h2"
                          sx={{ fontWeight: "bold", mb: 2, pr: 4 }}
                        >
                          Machine Attendance System
                        </Typography>
                        <Typography
                          id="transition-modal-description"
                          sx={{ mt: 2 }}
                        >
                          Our automated machine attendance system streamlines
                          your payroll process:
                        </Typography>

                        <List sx={{ mt: 1, pl: 2 }}>
                          <ListItem sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <CheckCircle color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Attendance has two input options, by default manual option to add employee attendance via private dashboard, or machine input option" />
                          </ListItem>
                          <ListItem sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <CheckCircle color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Automatic payslip calculation - no more manual processing" />
                          </ListItem>
                          <ListItem sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <CheckCircle color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Seamless integration with your existing machines" />
                          </ListItem>
                          <ListItem sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <CheckCircle color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Real-time attendance tracking and reporting" />
                          </ListItem>
                          <ListItem sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <CheckCircle color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Connect Your Machine With Omada Payroll & Enjoy the Benefits of Using It" />
                          </ListItem>
                        </List>

                        <Typography
                          variant="body2"
                          sx={{ mt: 3, color: "text.secondary" }}
                        >
                          Need help with setup or have questions?
                        </Typography>
                        <Box
                          sx={{ mt: 1, display: "flex", alignItems: "center" }}
                        >
                          <PeopleAlt sx={{ mr: 1, color: "primary.main" }} />
                          <Typography variant="body2">
                            Team: bfin.ltd
                          </Typography>
                        </Box>
                        <Box
                          sx={{ mt: 1, display: "flex", alignItems: "center" }}
                        >
                          <Email sx={{ mr: 1, color: "primary.main" }} />
                          <Typography variant="body2">
                            Email: finbco@gmail.com
                          </Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Phone sx={{ mr: 1, color: "primary.main" }} />
                          <Typography variant="body2">
                            Help line: +234 803 624 0116
                          </Typography>
                        </Box>
                      </Box>
                    </Fade>
                  </Modal>
                </div>
                <form
                  onSubmit={
                    userInfo?.user_role === "ADMIN"
                      ? handleAddAdminAttendance
                      : handleAddAttendance
                  }
                  className="min-h-[180px] mt-16 p-16 rounded-xl bg-white shadow"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-xl font-semibold text-navy">
                      {currentTime}
                    </p>
                    <p className="font-semibold">
                      {userInfo?.user_role === "ADMIN" &&
                        t("PastAttendanceByAdmin")}
                    </p>

                    <p className="text-xl font-semibold text-navy">
                      {currentDate}
                    </p>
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
                          <MenuItem value={1}>{t("FromOffice")}</MenuItem>
                          <MenuItem value={2}>{t("FromHome")}</MenuItem>
                        </Select>
                      </FormControl>
                      <div className="w-full">
                        <TextField
                          type="time"
                          fullWidth
                          name="in_time"
                          value={inTime}
                          onChange={(e) => setInTime(e.target.value)}
                          required
                        />
                        <p className="mt-4 ml-4 font-semibold">{t("InTime")}</p>
                      </div>
                      <div className="w-full">
                        <TextField
                          type="time"
                          fullWidth
                          name="out_time"
                          value={outTime}
                          onChange={(e) => setOutTime(e.target.value)}
                          required
                        />
                        <p className="mt-4 ml-4 font-semibold">
                          {t("OutTime")}
                        </p>
                      </div>

                      {metaData?.employee_type === "full_time" &&
                        activeOfficeHours !== officeHours &&
                        edit.state === false &&
                        edit.id === null && (
                          <FormControl>
                            <p className="mt-4 ml-4 font-semibold">
                              {t("Total")} {difference} {t("Hours")}
                            </p>
                            <RadioGroup
                              row
                              aria-labelledby="demo-row-radio-buttons-group-label"
                              name="row-radio-buttons-group"
                              onChange={handleOverTime}
                            >
                              <FormControlLabel
                                value={0}
                                control={<Radio />}
                                label={t("Overtime.lan")}
                                disabled={activeOfficeHours < officeHours}
                              />
                              <FormControlLabel
                                value={1}
                                control={<Radio />}
                                label={t("DoubleOvertime.lan")}
                                disabled={activeOfficeHours < officeHours}
                              />
                              <FormControlLabel
                                value={2}
                                control={<Radio />}
                                label={t("RecuperatedHour")}
                                disabled={activeOfficeHours < officeHours}
                              />
                              <FormControlLabel
                                value={3}
                                control={<Radio />}
                                label={t("EarlyDayDeparture")}
                                disabled={activeOfficeHours > officeHours}
                              />
                            </RadioGroup>
                          </FormControl>
                        )}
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
                            <MenuItem value={1}>{t("FromOffice")}</MenuItem>
                            <MenuItem value={2}>{t("FromHome")}</MenuItem>
                          </Select>
                        </FormControl>
                      </div>
                      <div className="flex gap-8 my-16">
                        <div className="w-full">
                          <TextField
                            type="time"
                            fullWidth
                            name="in_time"
                            value={inTime}
                            onChange={(e) => setInTime(e.target.value)}
                            required
                          />
                          <p className="mt-4 ml-4 font-semibold">
                            {t("InTime")}
                          </p>
                        </div>
                        <div className="w-full">
                          <TextField
                            type="time"
                            fullWidth
                            name="out_time"
                            value={outTime}
                            onChange={(e) => setOutTime(e.target.value)}
                            required
                          />
                          <p className="mt-4 ml-4 font-semibold">
                            {t("OutTime")}
                          </p>
                        </div>
                      </div>

                      {metaData?.employee_type === "full_time" &&
                        activeOfficeHours !== officeHours &&
                        edit.state === false &&
                        edit.id === null && (
                          <FormControl>
                            <p className="mt-4 ml-4 font-semibold">
                              {t("Total")} {difference} {t("Hours")}
                            </p>
                            <RadioGroup
                              row
                              aria-labelledby="demo-row-radio-buttons-group-label"
                              name="row-radio-buttons-group"
                              onChange={handleOverTime}
                            >
                              <FormControlLabel
                                value={0}
                                control={<Radio />}
                                label={t("Overtime.lan")}
                                disabled={activeOfficeHours < officeHours}
                              />
                              <FormControlLabel
                                value={1}
                                control={<Radio />}
                                label={t("DoubleOvertime.lan")}
                                disabled={activeOfficeHours < officeHours}
                              />
                              <FormControlLabel
                                value={2}
                                control={<Radio />}
                                label={t("RecuperatedHour")}
                                disabled={activeOfficeHours < officeHours}
                              />
                              <FormControlLabel
                                value={3}
                                control={<Radio />}
                                label={t("EarlyDayDeparture")}
                                disabled={activeOfficeHours > officeHours}
                              />
                            </RadioGroup>
                          </FormControl>
                        )}

                      <p className="text-red my-16 font-semibold">
                        {t("AttendanceText")}
                      </p>
                    </>
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    disabled={loader}
                    size="small"
                    className="flex items-center gap-8"
                  >
                    {t("AddAttendance")}
                    {loader && (
                      <MoonLoader
                        color={"#ffffff"}
                        size={18}
                        aria-label="Loading Spinner"
                        data-testid="loader"
                      />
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
                    {t("Overtime")}
                  </TableCell>
                  <TableCell className="text-white font-semibold">
                    {t("DoubleOvertime")}
                  </TableCell>
                  <TableCell className="text-white font-semibold">
                    {t("RecuperatedHour")}
                  </TableCell>
                  <TableCell className="text-white font-semibold">
                    {t("EarlyDayDeparture")}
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
                {attendances?.map((a, i) => (
                  <TableRow key={i} className="border-b-2">
                    <TableCell>{a?.date}</TableCell>
                    <TableCell className="border-l-2">
                      {a?.created_at}
                    </TableCell>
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
                    <TableCell className="border-l-2">
                      {a?.hours_worked}
                    </TableCell>
                    <TableCell className="border-l-2" key="overtime">
                      {a?.is_overtime === 1 &&
                      a?.overtime_value?.overtime_type === 0
                        ? a?.overtime_value?.hour
                        : 0}
                    </TableCell>
                    <TableCell className="border-l-2" key="double-overtime">
                      {a?.is_overtime === 1 &&
                      a?.overtime_value?.overtime_type === 1
                        ? a?.overtime_value?.hour
                        : 0}
                    </TableCell>
                    <TableCell className="border-l-2" key="recuperated-hour">
                      {a?.is_overtime === 1 &&
                      a?.overtime_value?.overtime_type === 2
                        ? a?.overtime_value?.hour
                        : 0}
                    </TableCell>
                    <TableCell className="border-l-2" key="early-day-departure">
                      {a?.is_overtime === 1 &&
                      a?.overtime_value?.overtime_type === 3
                        ? a?.overtime_value?.hour
                        : 0}
                    </TableCell>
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

                              {edit.state &&
                                activeOfficeHours !== officeHours && (
                                  <TableCell className="text-white">
                                    {t("Overtime.lan")}
                                  </TableCell>
                                )}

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
                                      defaultValue={ad.in_time}
                                      onChange={(e) => {
                                        setUpdatedInTime(e.target.value);
                                        setInTime(e.target.value);
                                      }}
                                      required
                                    />
                                  ) : (
                                    <> {ad.in_time} </>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {edit.state && edit.id === ad?.id ? (
                                    <TextField
                                      type="time"
                                      fullWidth
                                      name="out_time"
                                      defaultValue={ad.out_time}
                                      onChange={(e) => {
                                        setUpdatedOutTime(e.target.value);
                                        setOutTime(e.target.value);
                                      }}
                                      required
                                    />
                                  ) : (
                                    <> {ad.out_time} </>
                                  )}
                                </TableCell>
                                {edit.state &&
                                  edit.id === ad?.id &&
                                  activeOfficeHours !== officeHours && (
                                    <TableCell>
                                      <p className="mt-4 ml-4 font-semibold">
                                        {t("Total")} {difference} {t("Hours")}
                                      </p>
                                      <FormControl>
                                        <RadioGroup
                                          aria-labelledby="demo-radio-buttons-group-label"
                                          name="radio-buttons-group"
                                          onChange={handleOverTime}
                                        >
                                          <FormControlLabel
                                            value={0}
                                            control={<Radio />}
                                            label={t("Overtime.lan")}
                                            disabled={
                                              activeOfficeHours < officeHours
                                            }
                                          />
                                          <FormControlLabel
                                            value={1}
                                            control={<Radio />}
                                            label={t("DoubleOvertime.lan")}
                                            disabled={
                                              activeOfficeHours < officeHours
                                            }
                                          />
                                          <FormControlLabel
                                            value={2}
                                            control={<Radio />}
                                            label={t("RecuperatedHour")}
                                            disabled={
                                              activeOfficeHours < officeHours
                                            }
                                          />
                                          <FormControlLabel
                                            value={3}
                                            control={<Radio />}
                                            label={t("EarlyDayDeparture")}
                                            disabled={
                                              activeOfficeHours > officeHours
                                            }
                                          />
                                        </RadioGroup>
                                      </FormControl>
                                    </TableCell>
                                  )}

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
                                          className="flex items-center gap-8"
                                          disabled={
                                            (updatedInTime === "" &&
                                              updatedOutTime === "") ||
                                            updateLoader
                                          }
                                        >
                                          {t("Update")}
                                          {updateLoader && (
                                            <MoonLoader
                                              color={"#ffffff"}
                                              size={14}
                                              aria-label="Loading Spinner"
                                              data-testid="loader"
                                            />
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
                        <p className="text-xl font-semibold">
                          {t("AreYouSure?")}
                        </p>
                        <p>
                          {t("YouWantToDeleteAttendanceOf")}{" "}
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
        </>
      )}

      {/* help doc informations  */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Attendance</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <p>
              To enable the admin to manage and record attendance for any
              employee, including in/out times, office type, leave schedules,
              and overtime entries
            </p>

            <p className="font-semibold mt-8">Procedure</p>
            <ul>
              <li>
                <span className="font-semibold">Step 1:</span> Navigate to Time
                Management → Individual Request
              </li>
              <li>
                <span className="font-semibold">Step 2:</span> Choose from the
                tabs — Pending, Approved, or Denied — to view relevant leave
                requests
              </li>
              <li>
                <span className="font-semibold">Step 3:</span> Use the filter
                options to locate a specific department or employee.
              </li>
              <li>
                <span className="font-semibold">Step 4:</span> Click the View
                button beside an employee’s name to open full leave details.
              </li>
              <li>
                <span className="font-semibold">Step 5:</span> Enter your
                message or comments in the Employee Message field (optional).
              </li>
              <li>
                <span className="font-semibold">Step 6:</span> Approve or deny
                the request as required
              </li>
            </ul>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDocs}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
