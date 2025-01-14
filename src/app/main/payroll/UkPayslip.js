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
    <section className="p-12 md:p-24 md:mx-auto md:container">
      {loader ? (
        <Loader />
      ) : (
        <>
          <div className="mx-12 md:mx-24">
            <div className="flex gap-8 mt-12">
              <div className="w-1/2 bg-white  shadow p-16">
                <h5 className="text-xl font-semibold">Company Information</h5>
                <p>
                  {" "}
                  <span className="font-semibold">Company Name:</span>{" "}
                  {viewsData?.company_info?.company_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Company Email:</span>{" "}
                  {viewsData?.company_info?.company_email}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Company Address:</span>{" "}
                  {viewsData?.company_info?.company_address}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Pay Method:</span> BACS
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Pay Date:</span>{" "}
                  {viewsData?.others?.payment_date}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Pay Period:</span>{" "}
                  {viewsData?.user_info?.pay_period}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Tax Code:</span>{" "}
                  {viewsData?.user_info?.tax_number}{" "}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">NI Number:</span>{" "}
                  {viewsData?.user_info?.national_insurance_number}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">NI Categorey:</span>{" "}
                </p>
              </div>
              <div className="w-1/2 bg-white  shadow p-16">
                <h5 className="text-xl font-semibold">Employee Information</h5>
                <p>
                  {" "}
                  <span className="font-semibold">Name:</span>{" "}
                  {viewsData?.user_info?.name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">ID:</span>{" "}
                  {viewsData?.user_info?.customer_id}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Department:</span>{" "}
                  {viewsData?.user_info?.department}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Designation:</span>{" "}
                  {viewsData?.user_info?.designation}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Type:</span>{" "}
                  {viewsData?.user_info?.employee_type}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Email:</span>{" "}
                  {viewsData?.user_info?.email}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Phone:</span>{" "}
                  {viewsData?.user_info?.user_phone}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Area:</span>{" "}
                  {viewsData?.user_info?.user_area}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">City:</span>{" "}
                  {viewsData?.user_info?.user_city}
                </p>
              </div>
            </div>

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
                        {viewsData?.payslip_info?.pay_due_before_deduction}
                      </td>
                      <td className="p-6 text-center font-semibold">
                        {viewsData?.payslip_info?.pay_due_before_deduction}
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
                      <td className="p-6 text-center">Employee Amount</td>
                      <td className="p-6 text-center">
                        {
                          viewsData?.payslip_info?.deduction_details
                            ?.deduction_details[0]?.employee_amount
                        }
                      </td>
                    </tr>
                    {/* <tr className="">
                      <td className="p-6 text-center">Government Amount</td>
                      <td className="p-6 text-center">
                        {
                          viewsData?.payslip_info?.deduction_details
                            ?.deduction_details[0]?.government_or_company_amount
                        }
                      </td>
                    </tr> */}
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
              <div className="w-2/3 shadow p-12 bg-white">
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
                        {viewsData?.payslip_info?.year_to_date?.gross_pay}
                      </td>
                    </tr>
                    <tr>
                      <td>Taxable Pay</td>
                      <td>
                        {viewsData?.payslip_info?.year_to_date?.taxable_gross}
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
                        {viewsData?.payslip_info?.year_to_date?.gross_pay}
                      </td>
                    </tr>
                    <tr>
                      <td>Taxable Pay</td>
                      <td>
                        {viewsData?.payslip_info?.year_to_date?.taxable_gross}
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
              <div className="w-1/3 flex flex-col shadow bg-white justify-between p-12">
                <table className="">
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

                <table className="">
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

                <table className="">
                  <tr>
                    <td className="font-semibold">Annual Salary</td>
                    <td>{viewsData?.payslip_info?.year_to_date?.gross_pay}</td>
                  </tr>
                </table>

                <table className="">
                  <tr>
                    <td className="font-semibold">NI Number</td>
                    <td>{viewsData?.user_info?.national_insurance_number}</td>
                  </tr>
                </table>

                <table className="">
                  <tr>
                    <td className="font-semibold">Amount Piad</td>
                    <td>{viewsData?.payslip_info?.total_net_pay}</td>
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
