import React from "react";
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
import { Link } from "react-router-dom";

export default function HomeEmployeeAction() {
  return (
    <TableContainer component={Paper} className="mt-24">
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead className="bg-navy">
          <TableRow>
            <TableCell className="text-white">Employee</TableCell>
            <TableCell className="text-white">Line Manager</TableCell>
            <TableCell className="text-white" align="center" colSpan={6}>
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Mr X</TableCell>
            <TableCell>Mr Y</TableCell>
            <TableCell>
              <Link>
                <Button variant="contained" color="info">
                  Information
                </Button>
              </Link>
            </TableCell>
            <TableCell>
              <Link>
                <Button variant="contained" color="primary">
                  Documents
                </Button>
              </Link>
            </TableCell>
            <TableCell>
              <Link>
                <Button variant="contained" color="success">
                  Attendance
                </Button>
              </Link>
            </TableCell>
            <TableCell>
              <Link>
                <Button variant="contained" color="warning">
                  Task
                </Button>
              </Link>
            </TableCell>
            <TableCell>
              <Link>
                <Button variant="contained" color="secondary">
                  Payslip
                </Button>
              </Link>
            </TableCell>
            <TableCell>
              <Link>
                <Button variant="contained" color="error">
                  Leave
                </Button>
              </Link>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
