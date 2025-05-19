import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function GermanPayslip() {
  const { t } = useTranslation();
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const [viewsData, setViewsData] = useState({});
  // console.log(viewsData);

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
          `${process.env.REACT_APP_API_ROOT}/preview-german-payslip/${id}`,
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
          console.log(jsonData);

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
            <p className="text-xl font-bold dark:text-white">
            {t("EmployeePayslip(GERMAN)")}
          </p>
            <PayslipInformation viewsData={viewsData} />
            <div className="mt-12">
              <div className="flex justify-between">
                <h5 className="font-semibold">
                  {t("PayAdviceFor")} {viewsData?.user_info?.month}
                </h5>
                <h5 className="font-semibold">
                  {t("PaymentDate")}: {viewsData?.payslip_info?.payment_date}
                </h5>
              </div>

              <div className="flex justify-between space-x-4 mt-12">
                <div className="w-1/2">
                  <table className="min-w-full border-collapse table-auto">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2">{t("PersNo")}</th>
                        <th className="border px-4 py-2">{t("DateOfBirth")}</th>
                        <th className="border px-4 py-2">{t("Religion")}</th>
                        <th className="border px-4 py-2">
                          {t("TaxAllowAnnual")}
                        </th>
                        <th className="border px-4 py-2">
                          {t("TaxAllowMonthly")}
                        </th>
                        <th className="border px-4 py-2">{t("TxDys")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.customer_id}
                        </td>
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.date_of_birth}
                        </td>
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.religion}
                        </td>
                        <td className="border px-4 py-2">
                          {viewsData?.payslip_info?.tax_allow_annual}
                        </td>
                        <td className="border px-4 py-2">
                          {viewsData?.payslip_info?.tax_allow_monthly}
                        </td>
                        <td className="border px-4 py-2"></td>
                      </tr>
                    </tbody>
                  </table>

                  <table className="min-w-full border-collapse table-auto mt-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2">
                          {t("SocialSecurityNumber")}
                        </th>
                        <th className="border px-4 py-2">
                          {t("HealthInsurance")}
                        </th>
                        <th className="border px-4 py-2">
                          {t("HIPercentage")}
                        </th>
                        <th className="border px-4 py-2">{t("HRGrp")}</th>
                        <th className="border px-4 py-2">{t("ContrGrp")}</th>
                        <th className="border px-4 py-2">{t("EC")}</th>
                        <th className="border px-4 py-2">{t("SoDys")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.social_security_number}
                        </td>
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.health_insurance}
                        </td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.employee_type}
                        </td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                      </tr>
                    </tbody>
                  </table>

                  <table className="min-w-full border-collapse table-auto mt-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2">{t("StartDate")}</th>
                        <th className="border px-4 py-2">{t("LeavingDate")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.joining_date}
                        </td>
                        <td className="border px-4 py-2">NA</td>
                      </tr>
                    </tbody>
                  </table>

                  <table className="min-w-full border-collapse table-auto mt-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2"></th>
                        <th className="border px-4 py-2">{t("TaxID")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2"></td>
                        <td className="border px-4 py-2">
                          {viewsData?.user_info?.tax_number}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="w-1/2">
                  <table className="min-w-full border-collapse table-auto mt-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2">{t("DaysPres")}</th>
                        <th className="border px-4 py-2">{t("DaysHolid")}</th>
                        <th className="border px-4 py-2">{t("DaysSick")}</th>
                        <th className="border px-4 py-2">{t("DaysAbsent")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.days_present
                              ?.total_present_days
                          }
                        </td>
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.annual_leave
                              ?.annual_leave_taken
                          }
                        </td>
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.annual_leave
                              ?.sick_leave_taken
                          }
                        </td>
                        <td className="border px-4 py-2">
                          {viewsData?.payslip_info?.annual_leave?.Absent}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <table className="min-w-full border-collapse table-auto mt-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2">{t("HoursPres")}</th>
                        <th className="border px-4 py-2">{t("HoursHolid")}</th>
                        <th className="border px-4 py-2">{t("HoursSick")}</th>
                        <th className="border px-4 py-2">{t("HoursAbsent")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.days_present
                              ?.total_present_hour
                          }
                        </td>
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.annual_leave
                              ?.total_annual_leave_hour
                          }
                        </td>
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.annual_leave
                              ?.total_sick_leave_hour
                          }
                        </td>
                        <td className="border px-4 py-2">
                          {
                            viewsData?.payslip_info?.annual_leave
                              ?.total_absent_leave_hour
                          }
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-12">
                <p className="font-semibold">{t("Payments")}</p>
                <table className="min-w-full border-collapse table-auto mt-6">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-4 py-2">{t("Description")}</th>
                      <th className="border px-4 py-2">{t("Unit")}</th>
                      <th className="border px-4 py-2">{t("Rate")}</th>
                      <th className="border px-4 py-2">{t("Amount")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                      (row, index) => (
                        <tr key={index} className="bg-white">
                          <td className="border px-4 py-2">
                            {row?.pay_details}
                          </td>
                          <td className="border px-4 py-2">
                            {row?.base_amount_or_hours}
                          </td>
                          <td className="border px-4 py-2">{row?.rate}</td>
                          <td className="border px-4 py-2">{row?.amount}</td>
                        </tr>
                      )
                    )}
                    <tr className="bg-white">
                      <td className="border px-4 py-2 font-semibold">
                        {t("TotalGrossIncome")}
                      </td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2 font-semibold">
                        {viewsData?.payslip_info?.total_gross_pay}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-12">
                <p className="font-semibold">{t("TaxDeduction")}</p>
                <table className="min-w-full border-collapse table-auto mt-6">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-4 py-2">{t("Title")}</th>
                      <th className="border px-4 py-2">{t("Base")}</th>
                      <th className="border px-4 py-2">{t("Rate")}</th>
                      <th className="border px-4 py-2">{t("Amount")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewsData?.payslip_info?.income_tax?.filtered_details?.map(
                      (row, index) => (
                        <tr key={index} className="bg-white">
                          <td className="border px-4 py-2">
                            {row?.pay_details}
                          </td>
                          <td className="border px-4 py-2">
                            {row?.base_amount_or_hours}
                          </td>
                          <td className="border px-4 py-2">{row?.rate}</td>
                          <td className="border px-4 py-2">{row?.amount}</td>
                        </tr>
                      )
                    )}
                    <tr className="bg-white">
                      <td className="border px-4 py-2 font-semibold">
                        {t("TotalAmount")}
                      </td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2 font-semibold">
                        {viewsData?.payslip_info?.income_tax?.total_amount}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-12">
                <p className="font-semibold">{t("SocialOtherDeduction")}</p>
                <table className="min-w-full border-collapse table-auto mt-6">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-4 py-2">{t("Title")}</th>
                      <th className="border px-4 py-2">{t("Base")}</th>
                      <th className="border px-4 py-2">{t("Rate")}</th>
                      <th className="border px-4 py-2">{t("Amount")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                      (row, index) => (
                        <tr key={index} className="bg-white">
                          <td className="border px-4 py-2">{row?.title}</td>
                          <td className="border px-4 py-2">{row?.base}</td>
                          <td className="border px-4 py-2">
                            {row?.employee_rate}
                          </td>
                          <td className="border px-4 py-2">
                            {row?.employee_amount}
                          </td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                      (row, index) => (
                        <tr key={index} className="bg-white">
                          <td className="border px-4 py-2">{row?.title}</td>
                          <td className="border px-4 py-2">{row?.base}</td>
                          <td className="border px-4 py-2">
                            {row?.employee_rate}
                          </td>
                          <td className="border px-4 py-2">
                            {row?.employee_amount}
                          </td>
                        </tr>
                      )
                    )}

                    <tr className="bg-white">
                      <td className="border px-4 py-2 font-semibold">
                        {t("TotalDeductions")}
                      </td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2 font-semibold">
                        {
                          viewsData?.payslip_info?.total_deductions
                            ?.total_deductions
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-12">
                <p className="font-semibold">{t("CompanyContribution")}</p>
                <table className="min-w-full border-collapse table-auto mt-6">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-4 py-2">{t("Title")}</th>
                      <th className="border px-4 py-2">{t("Base")}</th>
                      <th className="border px-4 py-2">{t("Rate")}</th>
                      <th className="border px-4 py-2">{t("Amount")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                      (row, index) => (
                        <tr key={index} className="bg-white">
                          <td className="border px-4 py-2">{row?.title}</td>
                          <td className="border px-4 py-2">{row?.base}</td>
                          <td className="border px-4 py-2">
                            {row?.company_rate}
                          </td>
                          <td className="border px-4 py-2">
                            {row?.company_amount}
                          </td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                      (row, index) => (
                        <tr key={index} className="bg-white">
                          <td className="border px-4 py-2">{row?.title}</td>
                          <td className="border px-4 py-2">{row?.base}</td>
                          <td className="border px-4 py-2">
                            {row?.company_rate}
                          </td>
                          <td className="border px-4 py-2">
                            {row?.company_amount}
                          </td>
                        </tr>
                      )
                    )}

                    <tr className="bg-white">
                      <td className="border px-4 py-2 font-semibold">
                        {t("TotalDeductions")}
                      </td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2"></td>
                      <td className="border px-4 py-2 font-semibold">
                        {
                          viewsData?.payslip_info?.total_company_deduction
                            ?.total_company_amount
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-12">
                <p className="font-semibold">{t("StatementOfEarning")}</p>
                <table className="mt-6">
                  <tr className="bg-white">
                    <td className="border px-4 py-2">{t("TotalGrossPay")}:</td>
                    <td className="border px-4 py-2 font-semibold">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border px-4 py-2">
                      {t("TaxableGrossPay")}:
                    </td>
                    <td className="border px-4 py-2 font-semibold">
                      {viewsData?.payslip_info?.taxable_gross_pay}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border px-4 py-2">{t("TaxDeduction")}:</td>
                    <td className="border px-4 py-2 font-semibold">
                      {
                        viewsData?.payslip_info?.total_deductions
                          ?.total_income_tax
                      }
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border px-4 py-2">
                      {t("SocialDeduction")}:
                    </td>
                    <td className="border px-4 py-2 font-semibold">
                      {
                        viewsData?.payslip_info?.total_deductions
                          ?.total_deductions
                      }
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border px-4 py-2">
                      {t("NonTaxableAllowance")}:
                    </td>
                    <td className="border px-4 py-2 font-semibold">
                      {viewsData?.payslip_info?.non_taxable_allowance}
                    </td>
                  </tr>
                </table>
              </div>

              <div className="mt-12 flex justify-between">
                <div>
                  <p>
                    {t("Bank")}:{" "}
                    <span className="font-semibold">
                      {viewsData?.user_info?.bank_name}
                    </span>{" "}
                  </p>
                  <p>
                    {t("AccNo")}:{" "}
                    <span className="font-semibold">
                      {viewsData?.user_info?.bank_iban_or_account_no}
                    </span>{" "}
                  </p>
                </div>
                <p className="text-xl font-semibold">
                  {t("NetPay")}: {viewsData?.payslip_info?.total_net_pay}
                </p>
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
          {/*
          <Button color="secondary" variant="contained" size="small">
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
