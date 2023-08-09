import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React from "react";

export default function ViewPayslip() {
  const employee = {
    name: "Nashed",
    id: "EMP-63",
    email: "nashed@gmail.com",
    contact: "+8801318214398",
    address: "ECB Chattar, Dhaka 1206",
    designation: "React Js Developer",
    type: "Full Time",
    entry_date: "14-05-23",
    month: "July",
    pay_period: "01-07-23 to 31-07-23",
    social_no: "No NID",
    tax_no: "No Tax No",
  };
  const company = {
    name: "BFIN IT PVT LTD",
    address: "2/23 Rajia Sultana road,mohammadpur,Dhaka.",
    website: " https://www.bfin.company",
    email: "finbco@gmail.com",
    registration_no: "C-150397/2019",
    government_no: "53521773100012",
  };
  return (
    <section className="p-24">
      <p className="text-xl font-bold dark:text-white">EMPLOYEE PAYSLIP</p>
      <div className="mt-16 grid md:grid-cols-2 gap-16">
        <Paper className="p-24">
          <p className="font-semibold">Employee Details</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <p>Name: {employee.name}</p>
            <p>Id: {employee.id}</p>
            <p>Email: {employee.email}</p>
            <p>Contact: {employee.contact}</p>
            <p>Address: {employee.address}</p>
            <p>Designation: {employee.designation}</p>
            <p>Employee Type: {employee.type}</p>
            <p>Entry Date{employee.entry_date}</p>
            <p>Month: {employee.month}</p>
            <p>Pay Period: {employee.pay_period}</p>
            <p>Social No: {employee.social_no}</p>
            <p>Tax No: {employee.tax_no}</p>
          </div>
        </Paper>
        <Paper className="p-24">
          <p className="font-semibold">Company Details</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <p>Name: {company.name}</p>
            <p>Email: {company.email}</p>
            <p>Website: {company.website}</p>
            <p>Registration No: {company.registration_no}</p>
            <p>Government No: {company.government_no}</p>
            <p>Address: {company.address}</p>
          </div>
        </Paper>
      </div>
      <div>
        <p className="font-semibold mt-16">
          Government Employment Convention Regulation References:
        </p>
        <TableContainer component={Paper} className="mt-16">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white text-center text-sm">
                  Pay Details
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Base Amount / Hours
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Rate
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Fixed Pay Details
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Additional Pay
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Wage Deductions
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Total Fixed Pay
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Taxable Allowances
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Non-Taxable Allowances
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Total Gross Pay
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Taxable Gross Pay
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Tax Ammount
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Pay due before deductions
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Staff Social Charges
                </TableCell>
                <TableCell className="text-white text-center text-sm">
                  Total Net Pay
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {/* {rows.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="right">{row.calories}</TableCell>
                  <TableCell align="right">{row.fat}</TableCell>
                  <TableCell align="right">{row.carbs}</TableCell>
                  <TableCell align="right">{row.protein}</TableCell>
                </TableRow>
              ))} */}
              <TableRow className="bg-blue-gray-A700">
                <TableCell className="text-white text-sm">Total</TableCell>
                <TableCell className="text-white text-sm"></TableCell>
                <TableCell className="text-white text-sm"></TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
                <TableCell className="text-white text-sm">5040</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <TableContainer component={Paper} className="mt-16">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white text-sm">
                  SOCIAL DEDUCTIONS
                </TableCell>
                <TableCell className="text-white text-sm">
                  Employee (Staff) Social Charges
                </TableCell>
                <TableCell className="text-white text-sm">
                  Company Contribution
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow className="border-b-4">
                <TableCell></TableCell>
                <TableCell>
                  {/* <TableRow> */}
                    <TableCell className="text-sm">Base</TableCell>
                    <TableCell className="text-sm">Rate/Percentage</TableCell>
                    <TableCell className="text-sm">Amount</TableCell>
                  {/* </TableRow> */}
                </TableCell>
                <TableCell>
                  {/* <TableRow> */}
                    <TableCell className="text-sm">Base</TableCell>
                    <TableCell className="text-sm">Rate/Percentage</TableCell>
                    <TableCell className="text-sm">Amount</TableCell>
                  {/* </TableRow> */}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="text-sm">Total</TableCell>
                <TableCell>
                  {/* <TableRow> */}
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell className="text-sm">0</TableCell>
                  {/* </TableRow> */}
                </TableCell>
                <TableCell>
                  {/* <TableRow> */}
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell className="text-sm">0</TableCell>
                  {/* </TableRow> */}
                </TableCell>
              </TableRow>
              <TableRow className="bg-blue-gray-A700">
                <TableCell className="text-white text-sm" colSpan={2}>
                  Total Employee (Staff) Contributions & Deductibles:
                </TableCell>
                <TableCell className="text-white text-sm">0</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <TableContainer component={Paper} className="mt-16">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell></TableCell>
                <TableCell className="text-white text-center">Hours</TableCell>
                <TableCell className="text-white text-center">
                  Overtime Hours
                </TableCell>
                <TableCell className="text-white text-center">
                  Total Fixed Pay
                </TableCell>
                <TableCell className="text-white text-center">
                  Taxable Allowances
                </TableCell>
                <TableCell className="text-white text-center">
                  Non Taxable Allowances
                </TableCell>
                <TableCell className="text-white text-center">
                  Total Gross Pay
                </TableCell>
                <TableCell className="text-white text-center">
                  Taxable Gross Pay
                </TableCell>
                <TableCell className="text-white text-center">
                  Y.T.D Tax Paid
                </TableCell>
                <TableCell className="text-white text-center">
                  Total Staff Contribution
                </TableCell>
                <TableCell className="text-white text-center">
                  Total Company Contribution
                </TableCell>
                <TableCell className="text-white text-center">
                  Total Staff Cost
                </TableCell>
                <TableCell className="text-white text-center">
                  Total Net Pay
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow className="border-b-4">
                <TableCell>Mounthly</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell>Yearly</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
                <TableCell className="text-sm">100</TableCell>
              </TableRow>
              <TableRow className="border-b-4 bg-gray-A700">
                <TableCell></TableCell>
                <TableCell className="text-sm text-white text-center">
                  HOLIDAY N-1
                </TableCell>
                <TableCell className="text-sm text-white text-center">
                  HOLIDAY N
                </TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-sm">Holiday Due</TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm">9</TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-xl font-semibold" colSpan={4}>Net Pay:18000</TableCell>
                {/* <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell> */}
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-sm">Taken</TableCell>
                <TableCell className="text-sm">1</TableCell>
                <TableCell className="text-sm">0</TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-sm">Balance</TableCell>
                <TableCell className="text-sm">9</TableCell>
                <TableCell className="text-sm">10</TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
                <TableCell className="text-sm"></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </section>
  );
}
