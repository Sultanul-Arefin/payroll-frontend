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
import React, { useState } from "react";
import Loader from "src/components/Loader";
import VisibilityIcon from "@mui/icons-material/Visibility";
import HolidayDetailsDialogue from "./HolidayDetailsDialogue";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function HolidayTimeManagement() {
  const {t} = useTranslation();
  const [status, setStatus] = useState("Pending")
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const [leaveMessage, setLeaveMessage] = useState("");
  //dialogue manage
  const [leaveDetails, setLeaveDetails] = useState("");
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = (d) => {
    setOpen(true);
    setLeaveDetails(d);
  };

  const handleClose = () => {
    setOpen(false);
    setLeaveMessage("");
  };
  //get requested leave list
  const { isLoading, isError, data, refetch } = useQuery(
    ["leaves"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/leave-list`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    if(response.status === 401){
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
  return (
    <div className="p-24">
      <p className="text-xl font-semibold">{t("HolidayManagement")}</p>
      <div className="my-8 flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div className="flex justify-between sm:justify-normal gap-4">
          <Button variant="contained" className={`${status === "Pending" && "bg-navy text-white"} hover:bg-navy hover:text-white duration-300 ease-linear`} onClick={()=> setStatus("Pending")}>
            Pending
          </Button>
          <Button variant="contained" className={`${status === "Approved" && "bg-navy text-white"} hover:bg-navy hover:text-white duration-300 ease-linear`} onClick={()=> setStatus("Approved")}>
            Approved
          </Button>
          <Button variant="contained" className={`${status === "Denied" && "bg-navy text-white"} hover:bg-navy hover:text-white duration-300 ease-linear`} onClick={()=> setStatus("Denied")}>
            Denied
          </Button>
        </div>
        <div className="flex gap-4 justify-between sm:justify-normal">
          <FormControl sx={{ m: 1, minWidth: 120 }} fullWidth>
            <InputLabel id="demo-simple-select-label">Department</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              label="Department"
            >
              <MenuItem value={10}>IT</MenuItem>
              <MenuItem value={20}>Network</MenuItem>
              <MenuItem value={30}>Software</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={{ m: 1, minWidth: 120 }} fullWidth>
            <InputLabel id="demo-simple-select-label">Employee</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              label="Employee"
            >
              <MenuItem value={10}>IT</MenuItem>
              <MenuItem value={20}>Network</MenuItem>
              <MenuItem value={30}>Software</MenuItem>
            </Select>
          </FormControl>
        </div>
      </div>
      <TableContainer component={Paper} className="mt-10">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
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
            {data.data.filter(d => d.leave_status === status).map((d) => (
              <TableRow
                key={d.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {d.employee_name}
                </TableCell>
                <TableCell component="th" scope="row">
                  {d.employee_email}
                </TableCell>
                <TableCell component="th" scope="row">
                  {d.employee_department ? d.employee_department : ""}
                </TableCell>
                <TableCell component="th" scope="row">
                  {d.leave_status}
                </TableCell>
                <TableCell component="th" scope="row">
                  {d.leave_type_name}
                </TableCell>
                <TableCell
                  component="th"
                  scope="row"
                  className="flex gap-4 items-center"
                >
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<VisibilityIcon />}
                    onClick={() => handleClickOpen(d)}
                    size="small"
                  >
                    View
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
    </div>
  );
}
