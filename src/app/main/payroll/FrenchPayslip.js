import {
  Button,
  Paper,
  Table,
  TableBody,
  td,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import Loader from "src/components/Loader";

export default function FrenchPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const [viewsData, setViewsData] = useState({});
  const { payslip_info, user_info, company_info } = viewsData;
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  // get views data
  useEffect(() => {
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/preview-french-payslip/${id}`,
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
  return (
    <section className="p-12 md:p-24 md:mx-auto md:max-w-[70%]">
      {loader ? (
        <Loader />
      ) : (
        <div ref={componentRef}>
          <p className="text-xl font-bold dark:text-white">
            EMPLOYEE PAYSLIP (FRENCH)
          </p>
          <div className="mt-24 flex gap-16">
            <Paper className="p-24">
              <p className="font-semibold">Employee Details</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <p>
                  {" "}
                  <span className="font-semibold">Name:</span> {user_info?.name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Id:</span> {user_info?.id}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Email:</span>{" "}
                  {user_info?.email}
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
              <table className="mt-24 min-w-full" aria-label="simple table">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white text-normal text-center">
                      Eléments de paie
                    </td>
                    <td className="text-white text-normal text-center">
                      Base
                    </td>
                    <td className="text-white text-normal text-center">
                      Taux
                    </td>
                    <td className="text-white text-normal text-center">
                      A déduire
                    </td>
                    <td className="text-white text-normal text-center">
                      A payer
                    </td>
                    <td
                      colSpan={3}
                      className="text-white text-normal text-center"
                    >
                      Charges patronales
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="text-center border-l-2">Fixed Pay</td>
                    <td className="  border-l-2">
                      1 month
                    </td>
                    <td className="  border-l-2">
                      20000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">
                      20000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-center border-l-2">
                      Gross Pay Before Tax
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">
                      20000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2"></td>
                  </tr>
                  <tr className="border-b-2 border-l-2">
                    <td className="text-center">Income Tax</td>
                    <td className="text-center border-l-2">0</td>
                    <td className="text-center border-l-2">0</td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">
                      20000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-center border-l-2">
                      Gross After Before Tax
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">
                      20000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-center border-l-2">
                      Transport Bill
                    </td>
                    <td className="text-center border-l-2">
                      1 month
                    </td>
                    <td className="text-center border-l-2">
                      3000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">
                      3000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-center border-l-2">
                      Non Taxable Allowance
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">
                      23000
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-center border-l-2">
                      Total social & other deduction:
                    </td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2">0</td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-l-2"></td>
                    <td className="text-center border-x-2">0</td>
                  </tr>
                </tbody>
              </table>

              <table className="mt-24" aria-label="simple table">
                <thead className="bg-navy">
                  <tr>
                    <td></td>
                    <td className="text-white text-center">
                      Hours
                    </td>
                    <td className="text-white text-center">
                      Overtime Hours
                    </td>
                    <td className="text-white text-center">
                      Total Fixed Pay
                    </td>
                    <td className="text-white text-center">
                      Taxable Allowances
                    </td>
                    <td className="text-white text-center">
                      Non Taxable Allowances
                    </td>
                    <td className="text-white text-center">
                      Total Gross Pay
                    </td>
                    <td className="text-white text-center">
                      Taxable Gross Pay
                    </td>
                    <td className="text-white text-center">
                      Y.T.D Tax Paid
                    </td>
                    <td className="text-white text-center">
                      Total Staff Contribution
                    </td>
                    <td className="text-white text-center">
                      Total Company Contribution
                    </td>
                    <td className="text-white text-center">
                      Total Staff Cost
                    </td>
                    <td className="text-white text-center">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2">Monthly</td>
                    <td className="text-normal text-center border-l-2">
                      {payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-normal text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="border-l-2">Yearly</td>
                    <td className="text-normal text-center border-l-2">
                      {payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-normal text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-normal text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2 bg-blue-gray-A700">
                    <td></td>
                    <td className="text-normal text-white text-center">
                      HOLIDAY N-1
                    </td>
                    <td className="text-normal text-white text-center">
                      HOLIDAY N
                    </td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-normal text-center border-l-2">
                      Holiday Due
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2 border-r-4">
                      9
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td
                      className="text-xl font-semibold border-x-2"
                      colSpan={4}
                    >
                      Net Pay: {payslip_info?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-normal text-center border-l-2">
                      Taken
                    </td>
                    <td className="text-normal text-center border-l-2">
                      1
                    </td>
                    <td className="text-normal text-center border-l-2 border-r-4">
                      0
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center"></td>
                    <td className="text-normal text-center border-r-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-normal text-center border-l-2">
                      Balance
                    </td>
                    <td className="text-normal text-center border-l-2">
                      9
                    </td>
                    <td className="text-normal text-center border-l-2 border-r-4">
                      10
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal border-r-2" colSpan={4}>
                      <span className="font-semibold">Payment Date:</span>{" "}
                      {payslip_info?.payment_date}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-normal text-center border-x-2" colSpan={12}>
                      Dans votre interet, et pour vous aider a faire valoir vos
                      droits,conservez ce bulletin de paie sans limitation de
                      duree.Informations complementaires
                    </td>
                  </tr>
                </tbody>
              </table>
          </div>
        </div>
      )}

      {!loader && (
        <div className="mt-24 flex flex-wrap justify-center gap-8">
          <Link to={"/payroll/payslip"}>
            <Button color="error" variant="contained" size="small">
              Back
            </Button>
          </Link>
          <Button
            onClick={handlePrint}
            color="success"
            variant="contained"
            size="small"
          >
            Print
          </Button>
          <Button color="secondary" variant="contained" size="small">
            Email Payslip Version
          </Button>
          <Button color="success" variant="contained" size="small">
            Email Staff Payslip in Dashboard
          </Button>
        </div>
      )}
    </section>
  );
}
