import {
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function PayslipSetup() {
  const { id } = useParams();
  const accessToken = localStorage.getItem("accessToken");
  const payslipUser = JSON.parse(localStorage.getItem("payslipUser"));
  const [items, setItems] = useState([]);
  const [calculations, setCalculations] = useState([]);
  const [calculationsTotal, setCalculationsTotal] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // get items data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/employee-salary-items?employee_id=${id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setItems(jsonData.data);
        }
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
          `https://tellpe.com/api/v1/employee-salary-items-calculation?employee_id=${id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setCalculations(jsonData.data);
          setCalculationsTotal(jsonData.meta);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  //handle Run Payslip
  const handleRunPayslip = () => {
    fetch(`https://tellpe.com/api/v1/run-payslip`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payslipUser),
    })
      .then((res) => res.json())
      .then((jsonResponse) => {
        console.log(jsonResponse);
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          navigate(`/payroll/payslip`);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            console.error(jsonResponse.message);
          }
        }
      });
  };
  return (
    <div className="p-24 min-h-screen">
      <div className="flex justify-between items-center">
        <p className="text-3xl font-bold">Payslip Setup</p>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleRunPayslip}
        >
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
            <Paper className="mt-20 flex flex-col gap-6 p-16">
              {/* <div className="p-12 flex justify-between border-b-4 bg-navy text-white rounded">
                <p className="font-semibold">Categorey Name</p>
                <p className="font-semibold">Amount</p>
              </div>
              {calculations.map((c, i) => (
                <div key={i} className="p-12 flex justify-between border-b-4">
                  <p>{c.category_name}</p>
                  <p>{c.amount}</p>
                </div>
              ))}
              <div className="p-12 flex justify-between">
                <p className="font-semibold">Net Pay</p>
                <p className="font-semibold">0000</p>
              </div> */}

              <div className="flex justify-between">
                <p>{calculations[0]?.category_name}</p>
                <p>{calculations[0]?.amount}</p>
              </div>
              {/* <div className="flex justify-between">
                <p>Double Overtime</p>
                <p>4000</p>
              </div>
              <div className="flex justify-between">
                <p>Bonus</p>
                <p>4000</p>
              </div>
              <div className="flex justify-between">
                <p>Overtime</p>
                <p>4000</p>
              </div> */}
              <div className="flex justify-between">
                <p>{calculations[1]?.category_name}</p>
                <p>{calculations[1]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">Total Pay</p>
                <p className="font-semibold">{calculationsTotal?.total_pay}</p>
              </div>
              <Divider className="my-8" />
              <div className="flex justify-between">
                <p>{calculations[2]?.category_name}</p>
                <p>{calculations[2]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">
                  Total Pay +Taxable Allowances (Gross pay before tax)
                </p>
                <p className="font-semibold">
                  {calculationsTotal?.gross_pay_before_tax}
                </p>
              </div>
              <Divider className="my-8" />
              <p className="font-semibold">Tax Deductions</p>
              <div className="flex justify-between">
                <p>{calculations[4]?.category_name}</p>
                <p>{calculations[4]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p>{calculations[5]?.category_name}</p>
                <p>{calculations[5]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p>GROSS PAY AFTER TAXES</p>
                <p>{calculationsTotal?.gross_pay_after_tax}</p>
              </div>
              <div className="flex justify-between">
                <p>{calculations[3]?.category_name}</p>
                <p>{calculations[3]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p>Pay due before deductions</p>
                <p>
                  <p>{calculationsTotal?.pay_due_before_deduction}</p>
                </p>
              </div>
              <Divider className="my-8" />
              <div className="flex justify-between">
                <p className="font-semibold">Deductions</p>
                <p className="font-semibold"></p>
              </div>
              <div className="flex justify-between">
                <p>Total Employee Government Deduction</p>
                <p>0</p>
              </div>
              <div className="flex justify-between">
                <p>Total Other Complimentary Deduction</p>
                <p>0</p>
              </div>
              <div className="flex justify-between">
                <p>Total Employee Deduction</p>
                <p>0</p>
              </div>
              <Divider className="my-8" />
              <div className="flex justify-between">
                <p className="font-semibold">Net Pay</p>
                <p className="font-semibold">{calculationsTotal?.net_pay}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">
                  Total Company Government contribution
                </p>
                <p className="font-semibold">2000</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">
                  Total Company Other Complimentary contribution
                </p>
                <p className="font-semibold">0</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">Total Company contribution</p>
                <p className="font-semibold">0</p>
              </div>
            </Paper>
          )}
        </div>
      </div>
    </div>
  );
}
