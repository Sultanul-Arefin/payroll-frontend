import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function UkPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const [viewsData, setViewsData] = useState({});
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
          `${process.env.REACT_APP_API_ROOT}/preview-uk-payslip/${id}`,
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
    <section className="p-12 md:p-24 md:container md:mx-auto">
      {loader ? (
        <Loader />
      ) : (
        <>
          <div className="mx-12 md:mx-24">
            <table className="min-w-full mt-12 overflow-x-scroll">
              <thead className="bg-blue-gray-A700">
                <tr>
                  <td className="text-white p-6 text-center ">
                    {" "}
                    {viewsData?.others?.id}{" "}
                  </td>
                  <td className="text-white p-6 text-center ">
                    {viewsData?.user_info?.name}
                  </td>
                  <td className="text-white p-6 text-center ">
                    {viewsData?.others?.payment_date}
                  </td>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-b-2">
                  <td className="p-6 text-center border-l-2">
                    {viewsData?.company_info?.company_name}
                  </td>
                  <td className="p-6 text-center border-l-2">Tax Week 12</td>
                  <td className="p-6 text-center border-x-2">CN Payroll</td>
                </tr>
              </tbody>
            </table>

            <div className="flex gap-8 mt-12">
              <div className="w-1/2">
                <table className="min-w-full min-h-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-center text-white">Earnings</td>
                      <td className="p-6 text-center text-white">Units</td>
                      <td className="p-6 text-center text-white">Rate</td>
                      <td className="p-6 text-center text-white">Amount</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                      (id, index) => (
                        <tr className="" key={index}>
                          <td className="p-6 text-center">
                            {" "}
                            {id?.pay_details}{" "}
                          </td>
                          <td className="p-6 text-center">
                            {" "}
                            {id?.base_amount_or_hours}{" "}
                          </td>
                          <td className="p-6 text-center"> {id?.rate} </td>
                          <td className="p-6 text-center"> {id?.rate} </td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 text-center font-semibold">
                        Total Earnings
                      </td>
                      <td className="p-6 text-center"></td>
                      <td className="p-6 text-center">
                        {viewsData?.payslip_info?.total_net_pay}
                      </td>
                      <td className="p-6 text-center font-semibold">
                        {viewsData?.payslip_info?.total_net_pay}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="w-1/2">
                <table className="min-w-full min-h-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-center text-white">Deductions</td>
                      <td className="p-6 text-center text-white">Amount</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr className="">
                      <td className="p-6 text-center">Tax(Code 4321A)</td>
                      <td className="p-6 text-center">233.33</td>
                    </tr>
                    <tr className="">
                      <td className="p-6 text-center">NI(Category A)</td>
                      <td className="p-6 text-center">169.40</td>
                    </tr>
                    <tr className="">
                      <td className="p-6 text-center">Pension</td>
                      <td className="p-6 text-center">50</td>
                    </tr>
                    <tr className="">
                      <td className="p-6 text-center">Student Loan Plan X</td>
                      <td className="p-6 text-center">10</td>
                    </tr>
                    <tr className="">
                      <td className="p-6 text-center font-semibold">
                        Total Deductions
                      </td>
                      <td className="p-6 text-center font-semibold">
                        {
                          viewsData?.payslip_info?.deduction_details
                            ?.total_deduction_value
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-8 mt-12">
              <div className="w-2/3 shadow p-6 bg-white">
                <p className="font-semibold text-center text-3xl">
                  Running Totals
                </p>
                <div className="grid grid-cols-2 mt-12 gap-8">
                  <table>
                    <tr>
                      <td colSpan={2} className="font-semibold text-center">
                        Tax Year to Date
                      </td>
                    </tr>
                    <tr>
                      <td>Gross Pay</td>
                      <td>
                        {
                          viewsData?.payslip_info?.overall_calculation
                            ?.monthly[0]?.total_gross_pay
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>Taxable Pay</td>
                      <td>
                        {
                          viewsData?.payslip_info?.overall_calculation
                            ?.monthly[0]?.taxable_gross_pay
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>Tax</td>
                      <td>
                        {
                          viewsData?.payslip_info?.overall_calculation
                            ?.monthly[0]?.ytd_tax_paid
                        }
                      </td>
                    </tr>
                  </table>
                  <table>
                    <tr>
                      <td className="font-semibold text-center" colSpan={2}>
                        Accumulations
                      </td>
                    </tr>
                    <tr>
                      <td>Basic Pay</td>
                      <td>{viewsData?.payslip_info?.fixed_pay_details}</td>
                    </tr>
                    <tr>
                      <td>Ers Pension FL</td>
                      <td>NA</td>
                    </tr>
                  </table>
                  <table>
                    <tr>
                      <td className="font-semibold text-center" colSpan={2}>
                        This Employment
                      </td>
                    </tr>
                    <tr>
                      <td>Gross Pay</td>
                      <td>
                        {
                          viewsData?.payslip_info?.overall_calculation
                            ?.yearly[0]?.total_gross_pay
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>Taxable Pay</td>
                      <td>
                        {
                          viewsData?.payslip_info?.overall_calculation
                            ?.yearly[0]?.taxable_gross_pay
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>Tax</td>
                      <td>
                        {
                          viewsData?.payslip_info?.overall_calculation
                            ?.yearly[0]?.ytd_tax_paid
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>Employee's NI</td>
                      <td>NA</td>
                    </tr>
                    <tr>
                      <td>Employer's NI</td>
                      <td>NA</td>
                    </tr>
                    <tr>
                      <td className="font-semibold text-center" colSpan={2}>
                        Previous Employment
                      </td>
                    </tr>
                    <tr>
                      <td>Taxable Pay</td>
                      <td>NA</td>
                    </tr>
                    <tr>
                      <td>Tax</td>
                      <td>NA</td>
                    </tr>
                  </table>
                </div>
              </div>
              <div className="w-1/3 flex flex-col bg-white justify-between">
                <table className="shadow p-6">
                  <tr>
                    <td className="font-semibold text-center" colSpan={2}>
                      Amount Paid
                    </td>
                  </tr>
                  <tr>
                    <td>Earnings</td>
                    <td>
                      {
                        viewsData?.payslip_info?.items_details
                          ?.total_payslip_value
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>Deductions</td>
                    <td>
                      {
                        viewsData?.payslip_info?.deduction_details
                          ?.total_deduction_value
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>Net Pay</td>
                    <td>{viewsData?.payslip_info?.total_net_pay}</td>
                  </tr>
                  <tr>
                    <td>Forward</td>
                    <td>NA</td>
                  </tr>
                </table>

                <table className="shadow p-6">
                  <tr>
                    <td className="font-semibold text-center" colSpan={2}>
                      Employer's Contribution
                    </td>
                  </tr>
                  <tr>
                    <td>NI (Category A)</td>
                    <td>NA</td>
                  </tr>
                </table>

                <table className="shadow p-6">
                  <tr>
                    <td className="font-semibold">Annual Salary</td>
                    <td>NA</td>
                  </tr>
                </table>

                <table className="shadow p-6">
                  <tr>
                    <td className="font-semibold">NI Number</td>
                    <td>NA</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>

          {/* Print View */}
          <div
            ref={componentRef}
            className="mx-12 md:mx-24 hidden print:block"
          ></div>
        </>
      )}
      {/* {!loader && (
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
      )} */}
    </section>
  );
}
