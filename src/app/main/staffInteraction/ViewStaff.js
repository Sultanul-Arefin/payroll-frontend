import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Loader from "src/components/Loader";

export default function ViewStaff() {
  const [loader, setLoader] = useState(false);
  const [staffs, setStaffs] = useState([]);
  console.log(staffs);
  //get staffs
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          "https://tellpe.com/api/v1/user?is_staff_panel_given=1",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setStaffs(jsonData.data);
        setLoader(false);
      } catch (error) {
        console.error(error);
        setLoader(false);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="p-24">
      <Typography variant="h6">Staff Panel</Typography>
      {loader ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} className="mt-10">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white">Name</TableCell>
                <TableCell className="text-white">Role</TableCell>
                <TableCell className="text-white">Email</TableCell>
                <TableCell className="text-white">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {staffs?.map((d) => (
                <TableRow
                  key={d.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {d.name}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    {d.role}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    {d.email}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    <Button variant="contained" color="secondary">
                      Action
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
