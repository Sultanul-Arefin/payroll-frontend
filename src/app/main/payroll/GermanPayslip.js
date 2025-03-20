import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function GermanPayslip() {
  const{t}=useTranslation();
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const [viewsData, setViewsData] = useState({});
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
    <section className="p-12 md:p-24 md:mx-auto md:max-w-[70%]">
      {loader ? (
        <Loader />
      ) : (
        <>
          <div ref={componentRef} className="mx-12 md:mx-24">
            <PayslipInformation viewsData={viewsData} />
            {/* <div className="flex gap-8 mt-12">
              <div className="w-1/2">
                <table className="min-w-full min-h-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-white">{t("Earnings")}</td>
                      <td className="p-6 text-white">{t("Units")}</td>
                      <td className="p-6 text-white">{t("Rate")}</td>
                      <td className="p-6 text-white">{t("Amount")}</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                      (id, index) => (
                        <tr className="" key={index}>
                          <td className="p-6"> {id?.pay_details} </td>
                          <td className="p-6"> {id?.base_amount_or_hours} </td>
                          <td className="p-6"> {id?.rate} </td>
                          <td className="p-6"> {id?.amount} </td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">{t("TotalEarnings")}</td>
                      <td className="p-6"></td>
                      <td className="p-6"></td>
                      <td className="p-6 font-semibold">
                        {viewsData?.payslip_info?.pay_due_before_deduction}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="w-1/2">
                <table className="min-w-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-white">{t("Deductions")}</td>
                      <td className="p-6 text-white">{t("Units")}</td>
                      <td className="p-6 text-white">{t("Rate")}</td>
                      <td className="p-6 text-white">{t("Amount")}</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.other_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.employee_rate}</td>
                          <td className="p-6">{data?.employee_amount}</td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.social_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.employee_rate}</td>
                          <td className="p-6">{data?.employee_amount}</td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">{t("TotalDeductions")}</td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold">
                        {
                          viewsData?.payslip_info?.total_deductions_all
                            ?.total_employee_amount
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-8 mt-12">
              <div className="w-1/2   shadow p-12 bg-white">
                <p className="font-semibold text-center text-3xl">
                  {t("RunningTotals")}
                </p>
                <div className="grid grid-cols-2 mt-12 gap-8">
                  <table>
                    <tr>
                      <td colSpan={2} className="font-semibold text-center">
                        {t("TaxYearToDate")}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("GrossPay")}</td>
                      <td>
                        {viewsData?.payslip_info?.year_to_date?.gross_pay}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("TaxablePay")}</td>
                      <td>
                        {viewsData?.payslip_info?.year_to_date?.taxable_gross}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("Tax")}</td>
                      <td>{viewsData?.payslip_info?.year_to_date?.tax}</td>
                    </tr>
                  </table>
                  <table>
                    <tr>
                      <td className="font-semibold text-center" colSpan={2}>
                        {t("Accumulations")}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("BasicPay")}</td>
                      <td>{viewsData?.payslip_info?.fixed_pay_details}</td>
                    </tr>
                    <tr>
                      <td>{t("ErsPensionFL")}</td>
                      <td>{t("NA")}</td>
                    </tr>
                  </table>
                  <table>
                    <tr>
                      <td className="font-semibold text-center" colSpan={2}>
                        {t("ThisEmployment")}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("GrossPay")}</td>
                      <td>
                        {viewsData?.payslip_info?.year_to_date?.gross_pay}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("TaxablePay")}</td>
                      <td>
                        {viewsData?.payslip_info?.year_to_date?.taxable_gross}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("Tax")}</td>
                      <td>{viewsData?.payslip_info?.year_to_date?.tax}</td>
                    </tr>
                    <tr>
                      <td>{t("Employee'sNI")}</td>
                      <td>{t("NA")}</td>
                    </tr>
                    <tr>
                      <td>{t("Employee'sNI")}</td>
                      <td>{t("NA")}</td>
                    </tr>
                    <tr>
                      <td className="font-semibold text-center" colSpan={2}>
                        {t("PreviousEmployment")}
                      </td>
                    </tr>
                    <tr>
                      <td>{t("TaxablePay")}</td>
                      <td>{t("NA")}</td>
                    </tr>
                    <tr>
                      <td>{t("Tax")}</td>
                      <td>{t("NA")}</td>
                    </tr>
                  </table>
                </div>
              </div>
              <div className="w-1/2 flex flex-col shadow bg-white justify-between p-12">
                <table className="">
                  <tr>
                    <td className="font-semibold text-center" colSpan={2}>
                      {t("AmountPaid")}
                    </td>
                  </tr>
                  <tr>
                    <td>{t("Earnings")}</td>
                    <td>{viewsData?.payslip_info?.pay_due_before_deduction}</td>
                  </tr>
                  <tr>
                    <td>Deductions</td>
                    <td>{viewsData?.payslip_info?.total_deductions}</td>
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

                <table className="min-w-full my-8">
                  <thead className=" bg-blue-gray-A700">
                    <td className="font-semibold text-center text-white" colSpan={4}>
                      {t("Employer'sContribution")}
                    </td>
                    <tr>
                      <td className="p-6 text-white">{t("Deductions")}</td>
                      <td className="p-6 text-white">{t("Units")}</td>
                      <td className="p-6 text-white">{t("Rate")}</td>
                      <td className="p-6 text-white">{t("Amount")}</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.other_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.company_rate}</td>
                          <td className="p-6">{data?.company_amount}</td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.social_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.company_rate}</td>
                          <td className="p-6">{data?.company_amount}</td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">{t("TotalDeductions")}</td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold">
                        {
                          viewsData?.payslip_info?.total_deductions_all
                            ?.total_company_amount
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>

                <table className="">
                  <tr>
                    <td className="font-semibold p-6">{t("AnnualSalary")}</td>
                    <td className="p-6">{viewsData?.payslip_info?.year_to_date?.gross_pay}</td>
                  </tr>

                  <tr>
                    <td className="font-semibold p-6">{t("NINumber")}</td>
                    <td className="p-6">{viewsData?.user_info?.national_insurance_number}</td>
                  </tr>

                  <tr>
                    <td className="font-semibold p-6">{t("AmountPaid")}</td>
                    <td className="p-6">{viewsData?.payslip_info?.total_net_pay}</td>
                  </tr>
                </table>
              </div>
            </div>

            <div className="mt-12">
              <p className="font-semibold">{t("LeaveBalance")}</p>
              <table className="mt-12 min-w-full">
                <thead className="bg-blue-gray-A700">
                  <tr className="border">
                    <td className="p-6 border-l text-white">{t("SickLeave")}</td>
                    <td className="p-6 border-l text-white">{t("Taken")}</td>
                    <td className="p-6 border-l text-white">{t("Balance")}</td>
                    <td className="p-6 border-l text-white">{t("AnnualLeave")}</td>
                    <td className="p-6 border-l text-white">{t("Taken")}</td>
                    <td className="p-6 border-x text-white">{t("Balance")}</td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-6 border-l bg-white">
                      {viewsData?.payslip_info?.annual_leave?.sick_leave_quota}
                    </td>
                    <td className="p-6 border-l bg-white">
                      {viewsData?.payslip_info?.annual_leave?.sick_leave_taken}
                    </td>
                    <td className="p-6 border-l bg-white">
                      {
                        viewsData?.payslip_info?.annual_leave
                          ?.remaining_sick_leave
                      }
                    </td>
                    <td className="p-6 border-l bg-white">
                      {
                        viewsData?.payslip_info?.annual_leave
                          ?.annual_leave_quota
                      }
                    </td>
                    <td className="p-6 border-l bg-white">
                      {
                        viewsData?.payslip_info?.annual_leave
                          ?.annual_leave_taken
                      }
                    </td>
                    <td className="p-6 border-x bg-white">
                      {
                        viewsData?.payslip_info?.annual_leave
                          ?.remaining_annual_leave
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
            </div> */}
          </div>

          {/* Print View */}
          <div className="mx-12 md:mx-24 hidden print:block">
            <PayslipInformation viewsData={viewsData} />
            <div className="flex gap-8 mt-12">
              <div className="w-1/2">
                <table className="min-w-full min-h-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-white">Earnings</td>
                      <td className="p-6 text-white">Units</td>
                      <td className="p-6 text-white">Rate</td>
                      <td className="p-6 text-white">Amount</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                      (id, index) => (
                        <tr className="" key={index}>
                          <td className="p-6"> {id?.pay_details} </td>
                          <td className="p-6"> {id?.base_amount_or_hours} </td>
                          <td className="p-6"> {id?.rate} </td>
                          <td className="p-6"> {id?.amount} </td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">Total Earnings</td>
                      <td className="p-6"></td>
                      <td className="p-6"></td>
                      <td className="p-6 font-semibold">
                        {viewsData?.payslip_info?.pay_due_before_deduction}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="w-1/2">
                <table className="min-w-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-white">Deductions</td>
                      <td className="p-6 text-white">Amount</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.other_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.employee_amount}</td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.social_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.employee_amount}</td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">Total Deductions</td>
                      <td className="p-6 font-semibold">
                        {
                          viewsData?.payslip_info?.total_deductions_all
                            ?.total_employee_amount
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-8 mt-12">
              <div className="w-1/2   shadow p-12 bg-white">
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
                      <td>{viewsData?.payslip_info?.year_to_date?.tax}</td>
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
                      <td>{viewsData?.payslip_info?.year_to_date?.tax}</td>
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
              <div className="w-1/2 flex flex-col shadow bg-white justify-between p-12">
                <table className="">
                  <tr>
                    <td className="font-semibold text-center" colSpan={2}>
                      Amount Paid
                    </td>
                  </tr>
                  <tr>
                    <td>Earnings</td>
                    <td>{viewsData?.payslip_info?.pay_due_before_deduction}</td>
                  </tr>
                  <tr>
                    <td>Deductions</td>
                    <td>{viewsData?.payslip_info?.total_deductions}</td>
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
                  {viewsData?.payslip_info?.other_deduction?.deductions?.map(
                    (data, index) => (
                      <tr key={index}>
                        <td className="p-6">{data?.title}</td>
                        <td className="p-6">{data?.company_amount}</td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.social_deduction?.deductions?.map(
                    (data, index) => (
                      <tr key={index}>
                        <td className="p-6">{data?.title}</td>
                        <td className="p-6">{data?.company_amount}</td>
                      </tr>
                    )
                  )}

                  {/* <tr className="">
                    <td className="">
                      {viewsData?.payslip_info?.social_deduction[0]?.title}
                    </td>
                    <td className="">
                      {
                        viewsData?.payslip_info?.social_deduction[0]
                          ?.company_amount
                      }
                    </td>
                  </tr> */}
                </table>

                <table className="">
                  <tr>
                    <td className="font-semibold">Annual Salary</td>
                    <td>{viewsData?.payslip_info?.year_to_date?.gross_pay}</td>
                  </tr>

                  <tr>
                    <td className="font-semibold">NI Number</td>
                    <td>{viewsData?.user_info?.national_insurance_number}</td>
                  </tr>

                  <tr>
                    <td className="font-semibold">Amount Piad</td>
                    <td>{viewsData?.payslip_info?.total_net_pay}</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
      {!loader && (
        <div className="mt-24 flex flex-wrap justify-center gap-8">
          <Link to={"/payroll/payslip"}>
            <Button color="error" variant="contained" size="small">
              {t("Back")}
            </Button>
          </Link>
          <Button
            onClick={handlePrint}
            color="success"
            variant="contained"
            size="small"
          >
            {t("Print")}
          </Button>
          <Button color="secondary" variant="contained" size="small">
            {t("EmailPayslipVersion")}
          </Button>
          <Button color="success" variant="contained" size="small">
            {t("EmailStaffPayslipInDashboard")}
          </Button>
        </div>
      )}
    </section>
  );
}
