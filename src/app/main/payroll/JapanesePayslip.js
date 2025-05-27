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
            {t("EmployeePayslip(Japanese)")}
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
            <div className="my-12 grid grid-cols-4">
              <div>
                <p>Attendance</p>
                <div className="border-t p-6 border-navy mt-12">
                  <p>
                    Annual Leave Taken:
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_taken}
                  </p>
                  <p>
                    Annual Leave Remain:
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_annual_leave
                    }
                  </p>
                  <p>
                    Sick Leave Taken:{" "}
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_taken}
                  </p>
                  <p>
                    Sick Leave Remain:{" "}
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_sick_leave
                    }
                  </p>
                  <p>
                    Working Day:{" "}
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_sick_leave
                    }
                  </p>
                </div>
                <div className="border-t p-6 border-navy mt-12">
                  <p>Payer</p>
                  <p>Dependent</p>
                </div>
              </div>
              <div>
                <p>Earnings</p>
                <div className="border-t border-l p-6 border-navy mt-12">
                  <div className="flex justify-between">
                    <p>Item</p>
                    <p>Amount</p>
                  </div>
                </div>
              </div>
              <div>
                <p>Deductions</p>
                <div className="border-t border-l p-6 border-navy mt-12">
                  <div className="flex justify-between">
                    <p>Item</p>
                    <p>Amount</p>
                  </div>
                </div>
              </div>
              <div>
                <p>Other</p>
                <div className="border-t border-l p-6 border-navy mt-12">
                  <div className="flex justify-between">
                    <p>Item</p>
                    <p>Amount</p>
                  </div>
                </div>
              </div>
            </div>
            <p>Net Pay:</p>
            <p>Other Note: Bank Account</p>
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
