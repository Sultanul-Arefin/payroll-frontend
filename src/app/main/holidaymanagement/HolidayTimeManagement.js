import {
  Button,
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
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import PostHeader from "src/helpers/PostHeader";
import DateRangeIcon from '@mui/icons-material/DateRange';

export default function HolidayTimeManagement() {
  const accessToken = localStorage.getItem("accessToken");
  const [leaveMessage, setLeaveMessage] = useState("");
  //get requested leave list
  const { isLoading, isError, data, error, refetch } = useQuery(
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
    return response.json();
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return toast.error(error.message);
  }
  //handle leave approve or deny
  const handleAppproveDenyLeave = (statusId, leaveId) => {
    const user_leave_id = leaveId;
    const action_message = leaveMessage;
    const status = statusId;
    const postData = { user_leave_id, action_message, status}
    const requestOptions = {
      method: "POST",
      headers: PostHeader,
      body: JSON.stringify(postData),
    };
    fetch(`https://tellpe.com/api/v1/leave-status`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setLeaveMessage("")
        } else if (jsonResponse.status === "error") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <div className="p-24">
      <p className="text-xl font-semibold">Holiday Time Management</p>
      <TableContainer component={Paper} className="mt-10">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white">Employee Name</TableCell>
              <TableCell className="text-white">Leave Reason</TableCell>
              <TableCell className="text-white">Dates</TableCell>
              <TableCell className="text-white">Message</TableCell>
              <TableCell className="text-white">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.data.map((d) => (
              <TableRow
                key={d.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {d.employee_email}
                </TableCell>
                <TableCell component="th" scope="row">
                  {d.leave_type_name}
                </TableCell>
                <TableCell component="th" scope="row" className="group relative">
                  <Button variant="contained" color="primary">
                    <DateRangeIcon/> View
                  </Button>
                  <ul className="hidden group-hover:block min-w-[250px] absolute bottom-5 right-5 shadow-xl rounded-xl">
                    {d.leave_details.map((ld) => (
                      <li key={ld.id}>{ld.date}</li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell component="th" scope="row">
                  <TextField size="small" onChange={(e)=> setLeaveMessage(e.target.value)}/>
                </TableCell>
                <TableCell
                  component="th"
                  scope="row"
                  className="flex gap-4 items-center"
                >
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={() => handleAppproveDenyLeave(1, d.id)}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleAppproveDenyLeave(3, d.id)}
                  >
                    Deny
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
