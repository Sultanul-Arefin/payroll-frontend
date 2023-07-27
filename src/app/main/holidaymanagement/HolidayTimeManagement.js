import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function HolidayTimeManagement() {
  //get requested leave list
  const { isLoading, isError, data, error, refetch } = useQuery(
    ["leaves"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/leave-list`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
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
  console.log(data);
  return (
    <div className="p-24">
      <p className="text-xl font-semibold">Holiday Time Management</p>
      <TableContainer component={Paper} className="mt-10">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white">Name</TableCell>
              <TableCell className="text-white">Employee Id</TableCell>
              <TableCell className="text-white">Leave Reason</TableCell>
              <TableCell className="text-white">Dates</TableCell>
              <TableCell className="text-white">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* {employees.map((d) => (
                  <TableRow
                    key={d.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {d.name}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.email}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.user_details.user_city}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.user_details.user_phone}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      
                    </TableCell>
                  </TableRow>
                ))} */}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
