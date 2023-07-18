import React from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button } from "@mui/material";

export default function Payslip() {
  return (
    <div className="p-24 min-h-screen">
      <p className="text-xl font-bold dark:text-white">General Payslip List</p>
      <TableContainer component={Paper} className="mt-10">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="font-semibold text-white">Name</TableCell>
              <TableCell className="font-semibold text-white">Month</TableCell>
              <TableCell className="font-semibold text-white">Payment Date</TableCell>
              <TableCell className="font-semibold text-white">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* {data.map((d) => ( */}
            <TableRow
            //   key={d.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {/* {d.name} */}Nashed Shah Roni
              </TableCell>
              <TableCell component="th" scope="row">
                {/* {d.id} */} July
              </TableCell>
              <TableCell component="th" scope="row">
                {/* {d.email} */} 2023-07-14
              </TableCell>
              <TableCell component="th" scope="row">
                <Button variant="contained" color="secondary">
                    View
                </Button>
              </TableCell>
            </TableRow>
            {/* ))} */}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
