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
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import Loader from "src/components/Loader";
import VisibilityIcon from "@mui/icons-material/Visibility";
import HolidayDetailsDialogue from "./HolidayDetailsDialogue";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function HolidayTimeManagement() {
  const { t } = useTranslation();
  const [status, setStatus] = useState("Pending");
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const [leaveMessage, setLeaveMessage] = useState("");
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState(null);
  //dialogue manage
  const [leaveDetails, setLeaveDetails] = useState("");
  const [open, setOpen] = React.useState(false);
  const [openDocs, setOpenDocs] = React.useState(false);

  const handleClickOpen = (d) => {
    setOpen(true);
    setLeaveDetails(d);
  };

  const handleClose = () => {
    setOpen(false);
    setLeaveMessage("");
  };

  const handleClickOpenDocs = (d) => {
    setOpenDocs(true);
  };

  const handleCloseDocs = () => {
    setOpenDocs(false);
  };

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

  //get employees data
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
        .then((res) => res.json())
        .then((data) => setEmployees(data.data));
    }
  }, [departmentId]);

  //get requested leave list
  let url = `${process.env.REACT_APP_API_ROOT}/leave-list`;
  if (employeeId !== null && departmentId !== null) {
    // If both employeeId and departmentId are present
    url = `${process.env.REACT_APP_API_ROOT}/leave-list?user_id=${employeeId}&department_id=${departmentId}`;
  } else if (employeeId !== null) {
    // If only employeeId is present
    url = `${process.env.REACT_APP_API_ROOT}/leave-list?user_id=${employeeId}`;
  } else if (departmentId !== null) {
    // If only departmentId is present
    url = `${process.env.REACT_APP_API_ROOT}/leave-list?department_id=${departmentId}`;
  }

  const fetchGetData = async () => {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    if (response.status === 401) {
      navigate("/sign-in");
    }
    return response.json();
  };

  const { isLoading, isError, data, refetch } = useQuery(
    ["leaves"],
    fetchGetData
  );

  useEffect(() => {
    refetch();
  }, [departmentId, employeeId]);

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return console.error(isError.message);
  }

  return (
    <div>
      <div className="flex justify-between mb-16">
        <p className="text-xl font-semibold">{t("HolidayManagement")}</p>
        <Button component={Link} variant="contained" onClick={handleClickOpenDocs}>
          <QuestionMarkIcon color="error" />
        </Button>
      </div>
      <div className="my-8 flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div className="flex justify-between sm:justify-normal gap-4">
          <Button
            variant="contained"
            className={`${
              status === "Pending" && "bg-navy text-white"
            } hover:bg-navy hover:text-white duration-300 ease-linear`}
            onClick={() => setStatus("Pending")}
          >
            {t("Pending")}
          </Button>
          <Button
            variant="contained"
            className={`${
              status === "Approved" && "bg-navy text-white"
            } hover:bg-navy hover:text-white duration-300 ease-linear`}
            onClick={() => setStatus("Approved")}
          >
            {t("Approved")}
          </Button>
          <Button
            variant="contained"
            className={`${
              status === "Denied" && "bg-navy text-white"
            } hover:bg-navy hover:text-white duration-300 ease-linear`}
            onClick={() => setStatus("Denied")}
          >
            {t("Denied")}
          </Button>
        </div>
        <div className="flex gap-16 flex-1 justify-end">
          <FormControl className="w-1/5">
            <InputLabel id="department-name-label">
              {t("SelectDepartmentName")}
            </InputLabel>
            <Select
              defaultValue=""
              labelId="department-name-label"
              id="department_name"
              name="department_name"
              label={t("SelectDepartmentName")}
              onChange={(e) => {
                setDepartmentId(e.target.value);
                setEmployeeId(null);
              }}
            >
              {departments.map((d, i) => (
                <MenuItem key={i} value={d.id}>
                  {d.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl className="w-1/5">
            <InputLabel id="employee-label">
              {t("SelectEmployeeName")}
            </InputLabel>
            <Select
              defaultValue=""
              labelId="employee-label"
              id="employee_name"
              name="employee_id"
              label="Select Employee Name"
              onChange={(e) => setEmployeeId(e.target.value)}
              disabled={employees.length === 0}
            >
              {employees.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      </div>
      <TableContainer component={Paper} className="mt-10">
        <Table aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white">{t("Name")}</TableCell>
              <TableCell className="text-white">{t("Email")}</TableCell>
              <TableCell className="text-white">{t("Department")}</TableCell>
              <TableCell className="text-white">{t("Status")}</TableCell>
              <TableCell className="text-white">{t("LeaveReason")}</TableCell>
              <TableCell className="text-white">{t("Action")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.data
              .filter((d) => d.leave_status === status)
              .map((d) => (
                <TableRow key={d.id} className="border-b-2">
                  <TableCell component="th" scope="row">
                    {d.employee_name}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.employee_email}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.employee_department ? d.employee_department : ""}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.leave_status}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.leave_type_name}
                  </TableCell>
                  <TableCell
                    component="th"
                    scope="row"
                    className="flex gap-4 items-center border-l-2"
                  >
                    <Button
                      variant="contained"
                      color="secondary"
                      startIcon={<VisibilityIcon />}
                      onClick={() => handleClickOpen(d)}
                      size="small"
                    >
                      {t("View")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <HolidayDetailsDialogue
        leaveDetails={leaveDetails}
        handleClose={handleClose}
        open={open}
        leaveMessage={leaveMessage}
        setLeaveMessage={setLeaveMessage}
        refetch={refetch}
      />

      {/* help doc informations  */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Individual Request</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <p>
              To manage all employee leave requests efficiently and track their
              approval status.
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
                <span className="font-semibold">Step 3:</span> Use the filter options to locate a specific department or employee.
              </li>
              <li>
                <span className="font-semibold">Step 4:</span>   Click the View button beside an employee’s name to open full leave details.
              </li>
              <li>
                <span className="font-semibold">Step 5:</span>  Enter your message or comments in the Employee Message field (optional).
              </li>
              <li>
                <span className="font-semibold">Step 6:</span> Approve or deny the request as required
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
