import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function ViewPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const [viewsData, setViewsData] = useState({});
  const { payslip_info, user_info, company_info } = viewsData;
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  // total amount
  let totalEmployeeAmount = 0;
  let totalCompanyAmount = 0;
  let totalEmployeeAmountOtherDeduction = 0;
  let totalCompanyAmountOtherDeduction = 0;

  // get views data
  useEffect(() => {
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/preview-payslip/${id}`,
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
    <section className="p-12 md:p-24 md:mx-auto md:max-w-[70%]">
      {loader ? (
        <Loader />
      ) : (
        <>
          <div className="mx-12 md:mx-24">
            <p className="font-semibold dark:text-white">EMPLOYEE PAYSLIP</p>
            <div className="mt-24 flex gap-16">
              <div className="p-12 md:p-24 sm:w-2/3 shadow">
                <p className="font-semibold">Employee Details</p>
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  <p>
                    {" "}
                    <span className="font-semibold">Name:</span>{" "}
                    {user_info?.name}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Id:</span>{" "}
                    {user_info?.customer_id}
                  </p>

                  <p>
                    {" "}
                    <span className="font-semibold">Email:</span>{" "}
                    {user_info?.email}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Phone:</span>{" "}
                    {user_info?.user_phone}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Address:</span>{" "}
                    {user_info?.user_area}, {user_info?.user_city}
                  </p>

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
                  <p>
                    {" "}
                    <span className="font-semibold">Employee Type:</span>{" "}
                    {user_info?.employee_type}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Joining Date:</span>{" "}
                    {user_info?.joining_date}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Month:</span>{" "}
                    {user_info?.month}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Pay Period:</span>{" "}
                    {user_info?.pay_period}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Social No:</span>{" "}
                    {user_info?.social_security_number}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Tax No:</span>{" "}
                    {user_info?.tax_number}
                  </p>
                </div>
              </div>
              <div className="p-12 md:p-24 sm:w-1/3 shadow">
                <p className="font-semibold">Company Details</p>
                <div className="mt-8 grid gap-4">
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
              </div>
            </div>
            <div>
              <p className="font-semibold mt-24">
                Government Employment Convention Regulation References:
              </p>
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="text-white text-sm text-center p-6">
                      Pay Details
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Base Amount / Hours
                    </td>
                    <td className="text-white text-sm text-center p-6">Rate</td>
                    <td className="text-white text-sm text-center p-6">
                      Fixed Pay Details
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Additional Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Wage Deductions
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Fixed Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Taxable Allowances
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Non-Taxable Allowances
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Gross Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Taxable Gross Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Tax Ammount
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Pay due before deductions
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Staff Social Charges
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {payslip_info?.items_details.map((row, i) => (
                    <tr
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                      className="border-b-2 p-6"
                    >
                      <td component="th" scope="row" className="border-l-2 p-6">
                        {row?.pay_details}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.base_amount_or_hours}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.rate}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 1 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 2 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 3 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 4 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td
                        align="right"
                        className="border-l-2 border-r-2 p-6"
                      ></td>
                    </tr>
                  ))}
                  <tr className="bg-blue-gray-A700">
                    <td className="p-6 text-white text-sm text-center">
                      Total
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.fixed_pay_details}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      0
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.wage_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_fixed_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.non_taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.tax_amount}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.pay_due_before_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.staff_social_charges}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_net_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* social deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      SOCIAL DEDUCTIONS
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Amount
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2 border-r-2">
                      Amount
                    </td>
                  </tr>
                  {payslip_info?.social_decution?.map((s, i) => {
                    totalEmployeeAmount += s?.employee_amount || 0;
                    totalCompanyAmount += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td>{s?.title}</td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">Total</td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-l-2 border-r-2">
                      {totalEmployeeAmount}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-r-2">
                      {totalCompanyAmount}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductibles:
                    </td>
                    <td className="p-6 text-white text-center" colSpan={3}>
                      0
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* other deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      OTHERS DEDUCTIONS
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Amount
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-r-2">
                      Amount
                    </td>
                  </tr>
                  {payslip_info?.other_decution?.map((s, i) => {
                    totalEmployeeAmountOtherDeduction +=
                      s?.employee_amount || 0;
                    totalCompanyAmountOtherDeduction += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td>{s?.title}</td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-r-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">Total</td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-l-2 border-r-2">
                      {totalEmployeeAmountOtherDeduction}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalCompanyAmountOtherDeduction}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductibles:
                    </td>
                    <td className="p-6 text-white text-center border-r-2" colSpan={3}>
                      0
                    </td>
                  </tr>
                </tbody>
              </table>

              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td></td>
                    <td className="p-6 text-white text-sm text-center">
                      Hours
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Overtime Hours
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Fixed Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Taxable Allowances
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Non Taxable Allowances
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Gross Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Taxable Gross Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Y.T.D Tax Paid
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Staff Contribution
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Company Contribution
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Staff Cost
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">Monthly</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">Yearly</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2 bg-blue-gray-A700">
                    <td></td>
                    <td className="text-sm p-6 text-white text-center">
                      HOLIDAY N-1
                    </td>
                    <td className="text-sm p-6 text-white text-center">
                      HOLIDAY N
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">Holiday Due</td>
                    <td className="text-sm text-center border-l-2">
                    {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                    {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm font-semibold border-r-2" colSpan={4}>
                      Net Pay:{payslip_info?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">Taken</td>
                    <td className="text-sm p-6 text-center border-l-2">
                    {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                    {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center border-r-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">Balance</td>
                    <td className="text-sm p-6 text-center border-l-2">
                    {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                    {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm border-r-2" colSpan={4}>
                      <span className="font-semibold">Payment Date:</span>{" "}
                      {payslip_info?.payment_date}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Print View */}
          <div ref={componentRef} className="mx-12 md:mx-24 hidden print:block">
            <p className="font-semibold dark:text-white">EMPLOYEE PAYSLIP</p>
            <div className="mt-24 flex gap-16">
              <div className="p-12 md:p-24 sm:w-2/3 shadow">
                <p className="font-semibold">Employee Details</p>
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  <p>
                    {" "}
                    <span className="font-semibold">Name:</span>{" "}
                    {user_info?.name}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Id:</span>{" "}
                    {user_info?.customer_id}
                  </p>

                  <p>
                    {" "}
                    <span className="font-semibold">Email:</span>{" "}
                    {user_info?.email}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Phone:</span>{" "}
                    {user_info?.user_phone}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Address:</span>{" "}
                    {user_info?.user_area}, {user_info?.user_city}
                  </p>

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
                  <p>
                    {" "}
                    <span className="font-semibold">Employee Type:</span>{" "}
                    {user_info?.employee_type}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Joining Date:</span>{" "}
                    {user_info?.joining_date}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Month:</span>{" "}
                    {user_info?.month}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Pay Period:</span>{" "}
                    {user_info?.pay_period}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Social No:</span>{" "}
                    {user_info?.social_security_number}
                  </p>
                  <p>
                    {" "}
                    <span className="font-semibold">Tax No:</span>{" "}
                    {user_info?.tax_number}
                  </p>
                </div>
              </div>
              <div className="p-12 md:p-24 sm:w-1/3 shadow">
                <p className="font-semibold">Company Details</p>
                <div className="mt-8 grid gap-4">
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
              </div>
            </div>
            <div>
              <p className="font-semibold mt-24">
                Government Employment Convention Regulation References:
              </p>
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="text-white text-sm text-center p-6">
                      Pay Details
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Base Amount / Hours
                    </td>
                    <td className="text-white text-sm text-center p-6">Rate</td>
                    <td className="text-white text-sm text-center p-6">
                      Fixed Pay Details
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Additional Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Wage Deductions
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Fixed Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Taxable Allowances
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Non-Taxable Allowances
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Gross Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Taxable Gross Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Tax Ammount
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Pay due before deductions
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Staff Social Charges
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {payslip_info?.items_details.map((row, i) => (
                    <tr
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                      className="border-b-2 p-6"
                    >
                      <td component="th" scope="row" className="border-l-2 p-6">
                        {row?.pay_details}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.base_amount_or_hours}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.rate}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 1 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 2 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 3 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 4 ? row?.rate : 0}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td
                        align="right"
                        className="border-l-2 border-r-2 p-6"
                      ></td>
                    </tr>
                  ))}
                  <tr className="bg-blue-gray-A700">
                    <td className="p-6 text-white text-sm text-center">
                      Total
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.fixed_pay_details}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      0
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.wage_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_fixed_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.non_taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.tax_amount}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.pay_due_before_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.staff_social_charges}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_net_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* social deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      SOCIAL DEDUCTIONS
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Amount
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2 border-r-2">
                      Amount
                    </td>
                  </tr>
                  {payslip_info?.social_decution?.map((s, i) => {
                    totalEmployeeAmount += s?.employee_amount || 0;
                    totalCompanyAmount += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td>{s?.title}</td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">Total</td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-l-2 border-r-2">
                      {totalEmployeeAmount}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-r-2">
                      {totalCompanyAmount}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductibles:
                    </td>
                    <td className="p-6 text-white text-center" colSpan={3}>
                      0
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* other deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      OTHERS DEDUCTIONS
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Amount
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-r-2">
                      Amount
                    </td>
                  </tr>
                  {payslip_info?.other_decution?.map((s, i) => {
                    totalEmployeeAmountOtherDeduction +=
                      s?.employee_amount || 0;
                    totalCompanyAmountOtherDeduction += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td>{s?.title}</td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-r-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">Total</td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-l-2 border-r-2">
                      {totalEmployeeAmountOtherDeduction}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalCompanyAmountOtherDeduction}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductibles:
                    </td>
                    <td className="p-6 text-white text-center border-r-2" colSpan={3}>
                      0
                    </td>
                  </tr>
                </tbody>
              </table>

              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td></td>
                    <td className="p-6 text-white text-sm text-center">
                      Hours
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Overtime Hours
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Fixed Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Taxable Allowances
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Non Taxable Allowances
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Gross Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Taxable Gross Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Y.T.D Tax Paid
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Staff Contribution
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Company Contribution
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Staff Cost
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">Monthly</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">Yearly</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2 bg-blue-gray-A700">
                    <td></td>
                    <td className="text-sm p-6 text-white text-center">
                      HOLIDAY N-1
                    </td>
                    <td className="text-sm p-6 text-white text-center">
                      HOLIDAY N
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">Holiday Due</td>
                    <td className="text-sm text-center border-l-2">
                    {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                      {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm font-semibold border-r-2" colSpan={4}>
                      Net Pay:{payslip_info?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">Taken</td>
                    <td className="text-sm p-6 text-center border-l-2">{payslip_info?.annual_leave?.annual_leave_taken}</td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                    {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center border-r-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">Balance</td>
                    <td className="text-sm p-6 text-center border-l-2">{payslip_info?.annual_leave?.remaining_annual_leave}</td>
                    <td className="text-sm p-6 text-center border-x-2">
                    {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm border-r-2" colSpan={4}>
                      <span className="font-semibold">Payment Date:</span>{" "}
                      {payslip_info?.payment_date}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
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
