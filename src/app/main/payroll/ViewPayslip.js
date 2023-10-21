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

export default function ViewPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  // const employee = {
  //   name: "Nashed",
  //   id: "EMP-63",
  //   email: "nashed@gmail.com",
  //   contact: "+8801318214398",
  //   address: "ECB Chattar, Dhaka 1206",
  //   designation: "React Js Developer",
  //   type: "Full Time",
  //   entry_date: "14-05-23",
  //   month: "July",
  //   pay_period: "01-07-23 to 31-07-23",
  //   social_no: "No NID",
  //   tax_no: "No Tax No",
  // };
  // const company = {
  //   name: "BFIN IT PVT LTD",
  //   address: "2/23 Rajia Sultana road,mohammadpur,Dhaka.",
  //   website: " https://www.bfin.company",
  //   email: "finbco@gmail.com",
  //   registration_no: "C-150397/2019",
  //   government_no: "53521773100012",
  // };
  const [viewsData, setViewsData] = useState({});
  const { payslip_info, user_info, company_info } = viewsData;
  console.log(viewsData);
  // get views data
  useEffect(() => {
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/preview-payslip/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setViewsData(jsonData.data);
          setLoader(false);
        }
      } catch (error) {
        console.error(error);
        setLoader(false);
      }
    };

    fetchData();
  }, []);
  return (
    <section className="p-24 sm:container sm:mx-auto">
      <p className="text-xl font-bold dark:text-white">EMPLOYEE PAYSLIP</p>
      <div className="mt-24 grid md:grid-cols-2 gap-16">
        <Paper className="p-24">
          <p className="font-semibold">Employee Details</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <p>
              {" "}
              <span className="font-semibold">Name:</span> {user_info?.name}
            </p>
            {/* <p>
              {" "}
              <span className="font-semibold">Id:</span> {user_info?.id}
            </p> */}
            <p>
              {" "}
              <span className="font-semibold">Email:</span> {user_info?.email}
            </p>
            {/* <p>
              {" "}
              <span className="font-semibold">Contact:</span> {employee.contact}
            </p> */}
            {/* <p>
              {" "}
              <span className="font-semibold">Address:</span> {employee.address}
            </p> */}
            <p>
              {" "}
              <span className="font-semibold">Designation:</span>{" "}
              {user_info?.designation}
            </p>
            <p>
              {" "}
              <span className="font-semibold">Department:</span>{" "}
              {user_info?.department}
            </p>
            {/* <p>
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
            </p> */}
          </div>
        </Paper>
        <Paper className="p-24">
          <p className="font-semibold">Company Details</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <p>
              <span className="font-semibold">Name:</span>{" "}
              {company_info?.company_name}
            </p>
            <p>
              <span className="font-semibold">Email:</span>{" "}
              {company_info?.company_email}
            </p>
            <p>
              <span className="font-semibold">Registration No:</span>{" "}
              {company_info?.company_registration_no}
            </p>
            <p>
              <span className="font-semibold">Government No:</span>{" "}
              {company_info?.government_employee_no}
            </p>
            <p>
              <span className="font-semibold">Website:</span>{" "}
              {company_info?.company_website}
            </p>
            <p>
              <span className="font-semibold">Address:</span>{" "}
              {company_info?.company_address}
            </p>
          </div>
        </Paper>
      </div>
      <div>
        <p className="font-semibold mt-24 text-xl">
          Government Employment Convention Regulation References:
        </p>
        {loader ? (
          <Loader />
        ) : (
          <>
            <TableContainer component={Paper} className="mt-24">
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="text-white text-normal text-center">
                      Pay Details
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Base Amount / Hours
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Rate
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Fixed Pay Details
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Additional Pay
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Wage Deductions
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Total Fixed Pay
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Taxable Allowances
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Non-Taxable Allowances
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Total Gross Pay
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Taxable Gross Pay
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Tax Ammount
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Pay due before deductions
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Staff Social Charges
                    </TableCell>
                    <TableCell className="text-white text-normal text-center">
                      Total Net Pay
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {payslip_info?.items_details.map((row) => (
                    <TableRow
                      key={row.id}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                      className="border-b-4"
                    >
                      <TableCell component="th" scope="row">
                        {row.id}
                      </TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell align="right" className="border-l-4">
                        {row.amount}
                      </TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                      <TableCell
                        align="right"
                        className="border-l-4"
                      ></TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-blue-gray-A700">
                    <TableCell className="text-white text-normal text-center">
                      Total
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      0
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      0
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      0
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      0
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      0
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      0
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.taxable_allowance}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.non_taxable_allowance}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.total_gross_pay}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.taxable_gross_pay}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.tax_amount}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.pay_due_before_deduction}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.staff_social_charges}
                    </TableCell>
                    <TableCell className="text-white text-normal text-center border-l-4">
                      {payslip_info?.total_net_pay}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <TableContainer component={Paper} className="mt-24">
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="text-white text-normal text-center">
                      OTHERS DEDUCTIONS
                    </TableCell>
                    <TableCell
                      className="text-white text-normal text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </TableCell>
                    <TableCell
                      className="text-white text-normal text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow className="border-b-4">
                    <TableCell></TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Base
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Rate/Percentage
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Amount
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Base
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Rate/Percentage
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Amount
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="text-normal text-center">
                      Total
                    </TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell className="text-normal text-center border-l-4 border-r-4">
                      0
                    </TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      0
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-blue-gray-A700">
                    <TableCell
                      className="text-white text-normal text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductibles:
                    </TableCell>
                    <TableCell className="text-white text-center" colSpan={3}>
                      0
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <TableContainer component={Paper} className="mt-24">
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="text-white text-normal text-center">
                      SOCIAL DEDUCTIONS
                    </TableCell>
                    <TableCell
                      className="text-white text-normal text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </TableCell>
                    <TableCell
                      className="text-white text-normal text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow className="border-b-4">
                    <TableCell></TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Base
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Rate/Percentage
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Amount
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Base
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Rate/Percentage
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      Amount
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="text-normal text-center">
                      Total
                    </TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell className="text-normal text-center border-l-4 border-r-4">
                      0
                    </TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      0
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-blue-gray-A700">
                    <TableCell
                      className="text-white text-normal text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductibles:
                    </TableCell>
                    <TableCell className="text-white text-center" colSpan={3}>
                      0
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <TableContainer component={Paper} className="mt-24">
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell></TableCell>
                    <TableCell className="text-white text-center">
                      Hours
                    </TableCell>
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
                    <TableCell>Monthly</TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.overtime_hours
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_fixed_pay
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_allowances
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.non_taxable_allowances
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_gross_pay
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_gross_pay
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.ytd_tax_paid
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_company_contribution
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_cost
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
                    </TableCell>
                  </TableRow>
                  <TableRow className="border-b-4">
                    <TableCell>Yearly</TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.overtime_hours
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_fixed_pay
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_allowances
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.non_taxable_allowances
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_gross_pay
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_gross_pay
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_contribution
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_company_contribution
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_cost
                      }
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </TableCell>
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
                    <TableCell className="text-normal text-center">
                      Holiday Due
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4"></TableCell>
                    <TableCell className="text-normal text-center border-l-4 border-r-4">
                      9
                    </TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-xl font-semibold" colSpan={4}>
                      Net Pay:{payslip_info?.total_net_pay}
                    </TableCell>
                  </TableRow>
                  <TableRow className="border-b-4">
                    <TableCell className="text-normal text-center">
                      Taken
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      1
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4 border-r-4">
                      0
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
                    <TableCell className="text-normal text-center">
                      Balance
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4">
                      9
                    </TableCell>
                    <TableCell className="text-normal text-center border-l-4 border-r-4">
                      10
                    </TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    {/* <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell>
                    <TableCell className="text-normal text-center"></TableCell> */}
                    <TableCell className="text-normal" colSpan={4}>
                      <span className="font-semibold">Payment Date:</span>{" "}
                      {payslip_info?.payment_date}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <div className="mt-16 flex justify-center gap-8">
              <Button color="error" variant="contained" size="small">
                Back
              </Button>
              <Button color="success" variant="contained" size="small">
                Print
              </Button>
              <Button color="secondary" variant="contained" size="small">
                Email Payslip Version
              </Button>
              <Button color="success" variant="contained" size="small">
                Email Staff Payslip in Dashboard
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
