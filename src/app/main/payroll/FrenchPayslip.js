import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import React from "react";

export default function FrenchPayslip() {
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
      <p className="text-xl font-bold dark:text-white">EMPLOYEE PAYSLIP (FRENCH)</p>
      <div className="mt-24 grid md:grid-cols-2 gap-16">
        <Paper className="p-24">
          <p className="font-semibold">Employee Details</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <p>
              {" "}
              <span className="font-semibold">Name:</span> {employee.name}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Id:</span> {employee.id}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Email:</span> {employee.email}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Contact:</span> {employee.contact}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Address:</span> {employee.address}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Designation:</span>{" "}
              {employee.designation}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Employee Type:</span>{" "}
              {employee.type}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Entry Date: </span>
              {employee.entry_date}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Month:</span> {employee.month}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Pay Period:</span>{" "}
              {employee.pay_period}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Social No:</span>{" "}
              {employee.social_no}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Tax No:</span> {employee.tax_no}
            </p>
          </div>
        </Paper>
        <Paper className="p-24">
          <p className="font-semibold">Company Details</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <p>
              <span className="font-semibold">Name:</span> {company.name}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {company.email}
            </p>
            <p>
              <span className="font-semibold">Website:</span> {company.website}
            </p>
            <p>
              <span className="font-semibold">Registration No:</span>{" "}
              {company.registration_no}
            </p>
            <p>
              <span className="font-semibold">Government No:</span>{" "}
              {company.government_no}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {company.address}
            </p>
          </div>
        </Paper>
      </div>
      <div>
        <p className="font-semibold mt-24 text-xl">
          Government Employment Convention Regulation References:
        </p>
        <TableContainer component={Paper} className="mt-24">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white text-normal text-center">
                Eléments de paie
                </TableCell>
                <TableCell className="text-white text-normal text-center">
                  Base
                </TableCell>
                <TableCell className="text-white text-normal text-center">
                Taux
                </TableCell>
                <TableCell className="text-white text-normal text-center">
                A déduire
                </TableCell>
                <TableCell className="text-white text-normal text-center">
                A payer
                </TableCell>
                <TableCell colSpan={3} className="text-white text-normal text-center">
                Charges patronales
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow className="border-b-4">
                <TableCell className="text-center">Fixed Pay</TableCell>
                <TableCell className="text-center border-l-4">1 month</TableCell>
                <TableCell className="text-center border-l-4">20000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">20000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-center">Gross Pay Before Tax</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">20000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-center">Income Tax</TableCell>
                <TableCell className="text-center border-l-4">0</TableCell>
                <TableCell className="text-center border-l-4">0</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">20000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-center">Gross After Before Tax</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">20000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-center">Transport Bill</TableCell>
                <TableCell className="text-center border-l-4">1 month</TableCell>
                <TableCell className="text-center border-l-4">3000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">3000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-center">Non Taxable Allowance</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">23000</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="text-center">Total social & other deduction:</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">0</TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4"></TableCell>
                <TableCell className="text-center border-l-4">0</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <TableContainer component={Paper} className="mt-24">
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
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell>Yearly</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
                <TableCell className="text-normal text-center border-l-4">100</TableCell>
              </TableRow>
              <TableRow className="border-b-4 bg-blue-gray-A700">
                <TableCell></TableCell>
                <TableCell className="text-normal text-white text-center">
                  HOLIDAY N-1
                </TableCell>
                <TableCell className="text-normal text-white text-center">
                  HOLIDAY N
                </TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-normal text-center">Holiday Due</TableCell>
                <TableCell className="text-normal text-center border-l-4"></TableCell>
                <TableCell className="text-normal text-center border-l-4 border-r-4">9</TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-xl font-semibold" colSpan={4}>
                  Net Pay:18000
                </TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-normal text-center">Taken</TableCell>
                <TableCell className="text-normal text-center border-l-4">1</TableCell>
                <TableCell className="text-normal text-center border-l-4 border-r-4">0</TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
              </TableRow>
              <TableRow className="border-b-4">
                <TableCell className="text-normal text-center">Balance</TableCell>
                <TableCell className="text-normal text-center border-l-4">9</TableCell>
                <TableCell className="text-normal text-center border-l-4 border-r-4">10</TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
                <TableCell className="text-normal text-center"></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <p>
        Dans votre interet, et pour vous aider a faire valoir vos droits,conservez ce bulletin de paie sans limitation de duree.Informations complementaires
        </p>
      </div>
    </section>
  );
}
