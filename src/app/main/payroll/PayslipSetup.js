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
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function PayslipSetup() {
  const { id } = useParams();
  const accessToken = localStorage.getItem("accessToken");
  const payslipUser = JSON.parse(localStorage.getItem("payslipUser"));
  console.log(payslipUser);
  const [items, setItems] = useState([]);
  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(false);
  // get items data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/employee-salary-items?employee_id=${1}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        setItems(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  // get calculations data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/employee-salary-items-calculation?employee_id=${1}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        setCalculations(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <div className="p-24 min-h-screen">
      <div className="flex justify-between items-center">
        <p className="text-3xl font-bold">Payslip Setup</p>
        <Button variant="contained" color="secondary">
          Run Payslip
        </Button>
      </div>

      <div className="md:flex gap-16">
        <div className="mt-20 md:w-2/5">
          <p className="text-xl font-semibold">Pay Items</p>
          {loading ? (
            <Loader />
          ) : (
            <TableContainer component={Paper} className="mt-20">
              <Table aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="font-semibold text-white">
                      Name
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      Value
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((item, i) => (
                    <TableRow
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {item.name}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {item.value}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>

        <div className="mt-20 md:w-3/5">
          <p className="text-xl font-semibold">Pay Calculation</p>
          {loading ? (
            <Loader />
          ) : (
            <TableContainer component={Paper} className="mt-20">
              <Table aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="font-semibold text-white">
                      Id
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      Categorey Id
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      Name
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      Ammount
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {calculations.map((c, i) => (
                    <TableRow
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {c.id}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {c.category_id}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {c.category_name}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {c.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>
      </div>
    </div>
  );
}
