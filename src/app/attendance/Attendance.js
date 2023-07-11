import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export default function Attendance() {
  const renderElement = () => {
    const times = 24; // Number of times to render the element
    const elements = [];

    for (let i = 0; i < times; i++) {
      elements.push(<div key={i} className="w-2 h-16 bg-gray-600"></div>);
    }

    return elements;
  };
  return (
    <div className="p-24">
      <p className="font-semibold">Attendance Status</p>
      <div className="mt-16 p-16 rounded-xl flex justify-between items-center w-1/3 bg-white shadow">
        <AccountCircleIcon className="text-[36px] text-navy"/>
        <div>
            <p className="text-gray-600">AVG HRS/DAY</p>
            <p className="mt-8 text-xl font-semibold">05:46 hrs</p>
        </div>
        <div>
            <p className="text-gray-600">ON TIME</p>
            <p className="mt-8 text-xl font-semibold">98%</p>
        </div>
      </div>
      <p className="mt-16 font-semibold">Logs</p>
      <TableContainer component={Paper} className="mt-16">
        <Table sx={{ minWidth: 650 }} aria-label="attaendance table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white font-semibold">Date</TableCell>
              <TableCell className="text-white font-semibold">
                Attendance Visual
              </TableCell>
              <TableCell className="text-white font-semibold">
                Effective Hours
              </TableCell>
              <TableCell className="text-white font-semibold">
                Gross Hours
              </TableCell>
              <TableCell className="text-white font-semibold">
                Arrival
              </TableCell>
              <TableCell className="text-white font-semibold">Log</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              hover
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell>11 july</TableCell>
              <TableCell>
                <div className="flex gap-6">{renderElement()}</div>
              </TableCell>
              <TableCell>6 Hours</TableCell>
              <TableCell>8 Hours</TableCell>
              <TableCell>9:30 am</TableCell>
              <TableCell>6:30 pm</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <div></div>
    </div>
  );
}
