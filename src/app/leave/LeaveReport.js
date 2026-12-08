import {
  Button,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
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
  const currentYear = String(new Date().getFullYear());
  const [year, setYear] = useState(currentYear);
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(15);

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
  const datesOf = (leave) => (leave.leave_details || []).map((item) => String(item.date));
  const latestDate = (leave) => datesOf(leave).sort().pop() || "";

  const years = [
    ...new Set([currentYear, ...data.data.flatMap((d) => datesOf(d).map((x) => x.slice(0, 4)))]),
  ].sort().reverse();

  // selected year, newest first
  const leaves = data.data
    .filter((d) => year === "all" || datesOf(d).some((x) => x.startsWith(year)))
    .sort((x, y) => latestDate(y).localeCompare(latestDate(x)));

  return (
    <>
      <div className="flex justify-end mb-16">
        <TextField
          select
          size="small"
          label="Year"
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 140 }}
        >
          <MenuItem value="all">All</MenuItem>
          {years.map((y) => (
            <MenuItem key={y} value={y}>
              {y}
            </MenuItem>
          ))}
        </TextField>
      </div>
      {leaves.length > 0 ? (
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
              {leaves.slice(page * perPage, (page + 1) * perPage).map((d) => (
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
        <div>{year === "all" ? "No request yet!" : `No leave request in ${year}.`}</div>
      )}
      {leaves.length > 0 && (
        <div style={{ marginTop: "20px" }} className="flex justify-center gap-5 items-center">
          <Button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            variant="contained"
            className="bg-navy text-white hover:text-blue"
          >
            Prev
          </Button>
          <Button
            disabled={(page + 1) * perPage >= leaves.length}
            onClick={() => setPage(page + 1)}
            variant="contained"
            className="bg-navy text-white hover:text-blue"
          >
            Next
          </Button>
          <TextField
            select
            size="small"
            label="Per Page"
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(0);
            }}
            sx={{ m: 1, minWidth: 120 }}
          >
            {[5, 10, 15].map((n) => (
              <MenuItem key={n} value={n}>
                {n}
              </MenuItem>
            ))}
          </TextField>
        </div>
      )}
    </>
  );
}