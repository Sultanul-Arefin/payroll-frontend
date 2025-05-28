import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function JapanesePayslip() {
  const { t } = useTranslation();
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const [viewsData, setViewsData] = useState({});
  console.log("====================================");
  console.log(viewsData);
  console.log("====================================");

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
          `${process.env.REACT_APP_API_ROOT}/preview-japanese-payslip/${id}`,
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
        <div ref={componentRef} className="mx-12 md:mx-24">
          <p className="text-xl font-bold dark:text-white">
            {t("EmployeePayslipJapanese")}
          </p>
          <PayslipInformation viewsData={viewsData} />
          {/* <div className="mt-12">
            <table className="mt-12 min-w-full">
              <thead className="bg-blue-300">
                <tr className="border">
                  <td className="p-6 border-l text-white">{t("HourlyRate")}</td>
                  <td className="p-6 border-l text-white">{t("SickLeave")}</td>
                  <td className="p-6 border-l text-white">{t("Taken")}</td>
                  <td className="p-6 border-l text-white">{t("Balance")}</td>
                  <td className="p-6 border-l text-white">
                    {t("AnnualLeave")}
                  </td>
                  <td className="p-6 border-l text-white">{t("Taken")}</td>
                  <td className="p-6 border-x text-white">{t("Balance")}</td>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.hourly_rate}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_quota}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_taken}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.total_sick_leave_balance_hourly
                    }
                  </td>
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_quota}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_taken}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.total_annual_leave_balance_hourly
                    }
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-12">
            <table className="w-full">
              <thead>
                <tr className="bg-grey-400 text-white text-left">
                  <th className="font-semibold p-8">{t("Entitlements")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                </tr>
                <tr className="bg-blue-300 text-white text-left">
                  <th className="font-semibold p-8">{t("SalaryIncome")}</th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("Amount")}</th>
                </tr>
              </thead>
              <tbody>
                {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.pay_details}</td>
                      <td className="p-8">{data?.base_amount_or_hours}</td>
                      <td className="p-8">{data?.rate}</td>
                      <td className="p-8">{data?.amount}</td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-600 text-white text-left">
                  <th className="font-semibold p-8">
                    {t("TotalGrossPayment")}
                  </th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_gross_pay}
                  </th>
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-grey-400  text-white text-left">
                  <th className="font-semibold p-8">{t("Deductions")}</th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("Amount")}</th>
                </tr>
              </thead>
              <tbody>
                {viewsData?.payslip_info?.income_tax?.filtered_details?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.pay_details}</td>
                      <td className="p-8">{data?.base_amount_or_hours}</td>
                      <td className="p-8">{data?.rate}</td>
                      <td className="p-8">{data?.amount}</td>
                    </tr>
                  )
                )}
                {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.title}</td>
                      <td className="p-8">{data?.base}</td>
                      <td className="p-8">{data?.employee_rate}</td>
                      <td className="p-8">{data?.employee_amount}</td>
                    </tr>
                  )
                )}
                {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.title}</td>
                      <td className="p-8">{data?.base}</td>
                      <td className="p-8">{data?.employee_rate}</td>
                      <td className="p-8">{data?.employee_amount}</td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-600  text-white text-left">
                  <th className="font-semibold p-8">{t("TotalDeduction")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_deduction}
                  </th>
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-grey-400  text-white text-left">
                  <th className="font-semibold p-8">
                    {t("EmployerContribution&Superannuation")}
                  </th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("Amount")}</th>
                </tr>
              </thead>
              <tbody>
                {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.title}</td>
                      <td className="p-8">{data?.base}</td>
                      <td className="p-8">{data?.company_rate}</td>
                      <td className="p-8">{data?.company_amount}</td>
                    </tr>
                  )
                )}
                {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.title}</td>
                      <td className="p-8">{data?.base}</td>
                      <td className="p-8">{data?.company_rate}</td>
                      <td className="p-8">{data?.company_amount}</td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-600 text-white text-left">
                  <th className="font-semibold p-8">
                    {t("TotalContribution")}
                  </th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.overall_calculation?.monthly[0]
                        ?.total_company_contribution
                    }
                  </th>
                </tr>
                <br></br>
                <tr className="bg-blue-gray-A700 text-white text-left">
                  <th className="font-semibold p-8">{t("TotalNetPay")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_net_pay}
                  </th>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-12">
            <p className="p-5">
              {" "}
              {t("BankDetails")}: <span>{viewsData?.user_info?.bank_name}</span>{" "}
            </p>
            <p className="p-5">
              {" "}
              {t("AccountNumber")}:{" "}
              <span>{viewsData?.user_info?.bank_iban_or_account_no}</span>{" "}
            </p>
          </div>

          <table className="w-full mt-12">
            <tbody>
              {viewsData?.payslip_info?.overall_calculation?.monthly?.map(
                (data, index) => (
                  <tr className="bg-blue-gray-A700 text-white text-left">
                    <th className="font-semibold p-8">{t("TotalNetPay")}</th>
                    <th className="font-semibold p-8"></th>
                    <th className="font-semibold p-8"></th>
                    <th className="font-semibold p-8">
                      {viewsData?.payslip_info?.total_net_pay}
                    </th>
                  </tr>
                )
              )}
            </tbody>
          </table> */}
         <div className="p-12 shadow rounded bg-white">
            <div className="my-12 grid grid-cols-4 gap-4">  
              {/* Attendance */}
              <div className="flex flex-col">
                <p className="font-semibold pl-6 mt-6">{t("Attendance")}</p>
                <div className="border-t p-6 border-navy mt-12 flex-1">
                  <p className="p-6">{t("AnnualLeaves")}: {viewsData?.payslip_info?.annual_leave?.annual_leave_taken}</p>
                  <p className="p-6">{t("AnnualLeaveRemaining")}: {viewsData?.payslip_info?.annual_leave?.remaining_annual_leave}</p>
                  <p className="p-6">{t("SickLeaveTakens")}: {viewsData?.payslip_info?.annual_leave?.sick_leave_taken}</p>
                  <p className="p-6">{t("SickLeaveBalance")}: {viewsData?.payslip_info?.annual_leave?.remaining_sick_leave}</p>
                  <p className="p-6">{t("WorkingDay")}: {viewsData?.payslip_info?.attendance?.total_working_days}</p>
                  <p className="p-6">{t("AbsentDays")}: {viewsData?.payslip_info?.attendance?.absent}</p>
                </div>
                <div className="border-t p-6 border-navy  mt-12">
                  <p className="p-2">{t("Payer")}: <span>{viewsData?.company_info?.company_name}</span></p>
                  <p className="p-2">{t("Dependent")}: <span>{viewsData?.user_info?.dependent}</span></p>
                </div>
              </div>

              {/* Earnings */}
              <div className="flex flex-col">
                <p className="font-semibold pl-6 mt-6">{t("Earnings")}</p>
                <div className="border-t border-l p-6 border-navy mt-12 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between border-b p-6 border-navy">
                      <p className="font-semibold">{t("Item")}</p>
                      <p className="font-semibold">{t("Amount")}</p>
                    </div>
                    {viewsData?.payslip_info?.items_details?.payslip_details?.map((data, index) => (
                      <div key={index} className="flex justify-between p-6 py-2">
                        <p>{data?.pay_details}</p>
                        <p>{data?.amount}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between border-t p-6 border-navy">
                    <p className="font-semibold">{t("Total")}</p>
                    <p className="font-semibold">{viewsData?.payslip_info?.total_gross_pay}</p>
                  </div>
                </div>
              </div>

              {/* Deductions */}
              <div className="flex flex-col">
                <p className="font-semibold pl-6 mt-6">{t("Deductions")}</p>
                <div className="border-t border-l p-6 border-navy mt-12 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex border-b p-6 border-navy justify-between">
                      <p className="font-semibold">{t("Item")}</p>
                      <p className="font-semibold">{t("Amount")}</p>
                    </div>
                    {viewsData?.payslip_info?.income_tax?.filtered_details?.map((data, index) => (
                      <div key={index} className="flex justify-between py-2">
                        <p>{data?.pay_details}</p>
                        <p>{data?.amount}</p>
                      </div>
                    ))}
                    {viewsData?.payslip_info?.deduction_details?.deductions?.map((data, index) => (
                      <div key={index} className="flex justify-between py-2">
                        <p>{data?.title}</p>
                        <p>{data?.employee_amount}</p>
                      </div>
                    ))}
                    {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map((data, index) => (
                      <div key={index} className="flex justify-between py-2">
                        <p>{data?.title}</p>
                        <p>{data?.employee_amount}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between border-t p-6 border-navy mt-4">
                    <p className="font-semibold">{t("Total")}</p>
                    <p>{viewsData?.payslip_info?.total_deduction}</p>
                  </div>
                </div>
              </div>

              {/* Other (Employee Contribution) */}
              <div className="flex flex-col">
                <p className="font-semibold pl-6 mt-6">{t("OtherEmployeeContribution")}</p>
                <div className="border-t border-l p-6 border-navy mt-12 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between border-b p-6 border-navy">
                      <p className="font-semibold">{t("Item")}</p>
                      <p className="font-semibold">{t("Amount")}</p>
                    </div>
                    {viewsData?.payslip_info?.deduction_details?.deductions?.map((data, index) => (
                      <div key={index} className="flex justify-between py-2">
                        <p>{data?.title}</p>
                        <p>{data?.company_amount}</p>
                      </div>
                    ))}
                    {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map((data, index) => (
                      <div key={index} className="flex justify-between py-2">
                        <p>{data?.title}</p>
                        <p>{data?.company_amount}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between border-t p-6 border-navy mt-4">
                    <p className="font-semibold">{t("Total")}</p>
                    <p>{viewsData?.payslip_info?.total_contribution}</p>
                  </div>
                </div>
              </div>
              
            </div>
            
             <p className="pl-6 mt-6 border-t p-6 border-navy">
                {t("NetPay")}:{" "}
                  <span>{viewsData?.payslip_info?.total_net_pay}</span>
                </p>
              <p className="pl-6 mt-6"> {t("BankAccount")}:{" "}<span>{viewsData?.user_info?.bank_iban_or_account_no}</span></p>
          </div>
            
        </div>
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
          {/* <Button color="secondary" variant="contained" size="small">
            {t("EmailPayslipVersion")}
          </Button>
          <Button color="success" variant="contained" size="small">
            {t("EmailStaffPayslipInDashboard")}
          </Button>
          */}
        </div>
      )}
    </section>
  );
}
