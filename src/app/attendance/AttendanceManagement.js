import React, { useEffect, useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import {
  Button,
  DialogContentText,
  FormControl,
  FormControlLabel,
  MenuItem,
  Popover,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import Loader from "src/components/Loader";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import MoreVert from "@mui/icons-material/MoreVert";
import { CheckBox, Visibility } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslation } from "react-i18next";
import { MoonLoader } from "react-spinners";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function AttendanceManagement() {
  const { t } = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const [updateLoader, setUpdateLoader] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [isEditable, setIsEditable] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  const [inTime, setInTime] = useState("09:00");
  const [outTime, setOutTime] = useState("");
  //manage updated time
  const [updatedInTime, setUpdatedInTime] = useState("");
  const [updatedOutTime, setUpdatedOutTime] = useState("");
  const [officeHours, setOfficeHours] = useState("");
  const [overTimeType, setOverTimeType] = useState(null);
  const [activeOfficeHours, setActiveOfficeHours] = useState("");
  const [openDocs, setOpenDocs] = React.useState(false);

  //manage docs modal
  const handleClickOpenDocs = (d) => {
    setOpenDocs(true);
  };

  const handleCloseDocs = () => {
    setOpenDocs(false);
  };

  const [edit, setEdit] = useState({
    state: false,
    id: null,
  });
  const handleOverTime = (e) => {
    setOverTimeType(e.target.value);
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

  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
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

  const handleClickOpen = (index) => {
    setSelectedRowIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setSelectedRowIndex(null);
  };

  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handlePopoverClick = (event, data, is_editable, time, type) => {
    setAnchorEl(event.currentTarget);
    setModalData(data);
    setIsEditable(is_editable);
    setOfficeHours(time);
    setEmployeeType(type);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const { isLoading, isError, data, refetch } = useQuery(
    ["requestedAttendance"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/requested-attendance`,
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

  //accept all request
  const handleAcceptAttendance = (date) => {
    const postData = { date };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/approve-all-attendance-by-date`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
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

  //accept individual request
  const handleAcceptAttendanceIndividual = (id) => {
    const postData = { id };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/approve-individual-attendance/${id} `,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setAnchorEl(null);
          refetch();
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
  //delete attendance
  const handleDeleteAttendance = (id) => {
    const payload = { _method: "DELETE" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/attendance/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setAnchorEl(null);
          refetch();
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
  //update attendance
  const handleUpdateAttendance = () => {
    setUpdateLoader(true);
    const payload = {
      in_time: updatedInTime === "" ? modalData[0]?.in_time : updatedInTime,
      out_time: updatedOutTime === "" ? modalData[0]?.out_time : updatedOutTime,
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
      `${process.env.REACT_APP_API_ROOT}/update-attendance-details/${modalData[0]?.id}`,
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
  return (
    <div className="p-24">
      <div className="flex justify-between items-center mb-16">
        <p className="text-xl font-semibold mb-16">
          {t("AttendanceManagement")}
        </p>
        <Button variant="contained" onClick={handleClickOpenDocs}>
          <QuestionMarkIcon color="error" />
        </Button>
      </div>
      <div>
        {data?.data?.map((r, i) => (
          <Accordion key={i}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
            >
              <Typography>{r?.date}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer className="shadow rounded">
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead className="bg-navy">
                    <TableRow>
                      <TableCell className="text-white">{t("Name")}</TableCell>
                      <TableCell className="text-white">{t("Email")}</TableCell>
                      <TableCell className="text-white">
                        {t("AttendanceTime")}
                      </TableCell>
                      <TableCell className="text-white">
                        {t("InTime")}
                      </TableCell>
                      <TableCell className="text-white">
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
                      <TableCell className="text-white">
                        {t("Details")}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {r?.details?.map((row, i) => (
                      <TableRow
                        key={i}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.user_name}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.user_email}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.custom_given_time}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.attendance_details[0]?.in_time}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.attendance_details[0]?.out_time}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {row?.attendance_details[0]?.office_type}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {r?.working_hours_per_day}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {r?.lunch_and_others_per_day}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {r?.total_office_hours}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {row?.is_overtime === 1 &&
                          row?.overtime_value?.overtime_type === 0
                            ? row?.overtime_value?.hour
                            : 0}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {row?.is_overtime === 1 &&
                          row?.overtime_value?.overtime_type === 1
                            ? row?.overtime_value?.hour
                            : 0}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {row?.is_overtime === 1 &&
                          row?.overtime_value?.overtime_type === 2
                            ? row?.overtime_value?.hour
                            : 0}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {row?.is_overtime === 1 &&
                          row?.overtime_value?.overtime_type === 3
                            ? row?.overtime_value?.hour
                            : 0}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          <button
                            aria-describedby={id}
                            variant="contained"
                            onClick={(e) =>
                              handlePopoverClick(
                                e,
                                row?.attendance_details,
                                row?.is_editable,
                                row?.total_office_hours,
                                row?.employee_type
                              )
                            }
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
                              horizontal: "right",
                            }}
                          >
                            <>
                              <MenuItem
                                onClick={() => handleClickOpen(i)}
                                className="p-8"
                              >
                                <Visibility className="mr-5 text-navy" />{" "}
                                {t("Details")}
                              </MenuItem>
                              <MenuItem
                                onClick={() =>
                                  handleDeleteAttendance(
                                    modalData[0]?.attendance_id
                                  )
                                }
                                className="p-8"
                              >
                                <DeleteIcon className="mr-5 text-red-500" />{" "}
                                {t("Delete")}
                              </MenuItem>
                              <MenuItem
                                onClick={() =>
                                  handleAcceptAttendanceIndividual(
                                    modalData[0]?.attendance_id
                                  )
                                }
                                className="p-8"
                              >
                                <CheckBox className="mr-5 text-green-500" />{" "}
                                {t("Approve")}
                              </MenuItem>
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
                                  {isEditable == 1 && (
                                    <TableCell className="text-white">
                                      {t("Action")}
                                    </TableCell>
                                  )}
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {modalData?.map((m, i) => (
                                  <TableRow key={i}>
                                    <TableCell>{m?.office_type}</TableCell>
                                    <TableCell>
                                      {edit.state && edit.id === i ? (
                                        <TextField
                                          type="time"
                                          fullWidth
                                          name="in_time"
                                          defaultValue={m.in_time}
                                          onChange={(e) => {
                                            setUpdatedInTime(e.target.value);
                                            setInTime(e.target.value);
                                          }}
                                          required
                                        />
                                      ) : (
                                        <> {m.in_time} </>
                                      )}
                                    </TableCell>
                                    <TableCell>
                                      {edit.state && edit.id === i ? (
                                        <TextField
                                          type="time"
                                          fullWidth
                                          name="out_time"
                                          defaultValue={m.out_time}
                                          onChange={(e) => {
                                            setUpdatedOutTime(e.target.value);
                                            setOutTime(e.target.value);
                                          }}
                                          required
                                        />
                                      ) : (
                                        <> {m.out_time} </>
                                      )}
                                    </TableCell>
                                    {edit.state &&
                                      edit.id === i &&
                                      activeOfficeHours !== officeHours && (
                                        <FormControl>
                                          <p className="mt-4 ml-4 font-semibold">
                                            {t("Total")} {difference}{" "}
                                            {t("Hours")}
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
                                      )}
                                    {isEditable === 1 && (
                                      <TableCell>
                                        {edit.state && edit.id === i ? (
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
                                                id: i,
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
                          <DialogActions>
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
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Button
                onClick={() => handleAcceptAttendance(r?.date)}
                className="mt-16"
                variant="contained"
                color="secondary"
              >
                {t("AcceptAll")}
              </Button>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>

      {/* Help Document Dialog: Attendance Management & Staff Interaction */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="alert-dialog-title">Attendance Management</DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description" className="space-y-4">
            {/* Attendance Management Purpose */}
            <p>
              <strong>Purpose:</strong><br />
              To allow the admin or manager to review, approve, or delete employee attendance requests submitted through the system.
            </p>

            {/* Attendance Management Procedure */}
            <p className="font-semibold mt-4">Procedure:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Step 1:</strong> Go to <strong>Appearance → Attendance Management</strong>.</li>
              <li><strong>Step 2:</strong> Select a date and click <strong>Accept All</strong> to approve all pending attendance requests for that date.</li>
              <li>
                <strong>Step 3:</strong> In the table, each record shows:
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Attendance Time</li>
                  <li>In Time / Out Time</li>
                  <li>Office Type</li>
                  <li>Work Time / Lunch Time / Office Hour</li>
                  <li>Overtime / Double Overtime / Recuperated Hour</li>
                  <li>Early Day Departure</li>
                  <li>Details</li>
                </ul>
              </li>
              <li><strong>Step 4:</strong> Click <strong>Details</strong> to edit or delete a specific attendance record.</li>
            </ul>
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDocs} variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
