import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "src/components/Loader";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useTranslation } from "react-i18next";
import HolidayDetailsDialogue from "../main/holidaymanagement/HolidayDetailsDialogue";

export default function LeaveReport() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const id = localStorage.getItem("userId");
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
  //get leave request
  const { isLoading, isError, data } = useQuery(["leaves"], fetchGetData);
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/leave-list?user_id=${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      },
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
  return (
    <>
      {data.data.length > 0 ? (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white">{t("Name")}</TableCell>
                <TableCell className="text-white">{t("Email")}</TableCell>
                <TableCell className="text-white">{t("LeaveReason")}</TableCell>
                <TableCell className="text-white">{t("Status")}</TableCell>
                <TableCell className="text-white">{t("Leave Dates")}</TableCell>
                <TableCell className="text-white">{t("Action")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.data.map((d) => (
                <TableRow key={d.id} className="border-b-2">
                  <TableCell component="th" scope="row">
                    {d.employee_name}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.employee_email}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.leave_type_name}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.leave_status}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.leave_details
                      .map((item) => (
                        <span className="ml-4 px-8 py-4 rounded-full border border-creamline">
                          {item.date}
                        </span>
                      ))
                      }
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    <Button
                      variant="contained"
                      color="secondary"
                      startIcon={<VisibilityIcon />}
                      onClick={() => handleClickOpen(d)}
                      size="small"
                    >
                      {t("View")}
                    </Button>
                    <HolidayDetailsDialogue
                      leaveDetails={leaveDetails}
                      handleClose={handleClose}
                      open={open}
                      leaveMessage={leaveMessage}
                      setLeaveMessage={setLeaveMessage}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <div>No request yet!</div>
      )}
    </>
  );
}
