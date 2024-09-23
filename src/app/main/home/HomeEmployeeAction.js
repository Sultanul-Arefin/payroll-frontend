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
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const packageId = localStorage.getItem("packageId");
  return (
    <TableContainer component={Paper} className="mt-24">
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead className="bg-navy">
          <TableRow>
            <TableCell className="text-white">Employee</TableCell>
            <TableCell className="text-white">Line Manager</TableCell>
            <TableCell className="text-white" align="center">
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell className="border-r-4">{userInfo?.user_name}</TableCell>
            <TableCell className="border-r-4">{userInfo?.line_manager}</TableCell>
            <TableCell className="flex gap-4 justify-center">
              <Link to="/profile">
                <Button variant="contained" color="info">
                  Information
                </Button>
              </Link>
              {!(
                packageId === "1" ||
                packageId === "2" ||
                packageId === "3" ||
                packageId === "16" ||
                packageId === "17" ||
                packageId === "18" ||
                packageId === "19" ||
                packageId === "20" ||
                packageId === "21" ||
                packageId === "22"
              ) && (
                <>
                  <Link to="/attandance">
                    <Button variant="contained" color="success">
                      Attendance
                    </Button>
                  </Link>
                  <Link to="/projects">
                    <Button variant="contained" color="warning">
                      Task
                    </Button>
                  </Link>
                </>
              )}

              {!(
                packageId === "23" ||
                packageId === "24" ||
                packageId === "25" ||
                packageId === "26" ||
                packageId === "27"
              ) && (
                <Link to="/payroll/payslip">
                  <Button variant="contained" color="secondary">
                    Payslip
                  </Button>
                </Link>
              )}

              <Link to="/leave">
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
