import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function IndianPayslip() {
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
          `${process.env.REACT_APP_API_ROOT}/preview-indian-payslip/${id}`,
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
            </div>

            <table border="1" className="w-full mt-10 bg-white">
              <tr className="border">
                <td className="border-r p-6">{t("TotalWorkingDays")}</td>
                <td className="border-r p-6">
                  {viewsData?.payslip_info?.attendance?.total_working_days}
                </td>
                <td className="border-r p-6">{t("PaidDays")}</td>
                <td className="p-6">
                  {viewsData?.payslip_info?.attendance?.paid_days}
                </td>
              </tr>
              <tr className="border">
                <td className="border-r p-6">{t("LopDays")}</td>
                <td className="border-r p-6">
                  {viewsData?.payslip_info?.attendance?.lop_days}
                </td>
                <td className="border-r p-6">{t("LeavesTaken")}</td>
                <td className="p-6">
                  {viewsData?.payslip_info?.attendance?.leaves_taken}
                </td>
              </tr>

              <tr className="border">
                <td className="p-6 border-r">
                  <strong>{t("Earning")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Units")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Rate")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Amount")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Deductions")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Units")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Rate")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Employee.lan")}</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>{t("Rate")}</strong>
                </td>
                <td className="p-6">
                  <strong>{t("Company")}</strong>
                </td>
              </tr>

              {/* Earnings and Deductions Rows */}
              {(() => {
                // Combine earnings and deductions into a single array of rows
                const earnings =
                  viewsData?.payslip_info?.items_details?.payslip_details || [];
                const socialDeductions =
                  viewsData?.payslip_info?.social_decution?.deductions || [];
                const otherDeductions =
                  viewsData?.payslip_info?.other_decution?.deductions || [];
                const deductions = [...socialDeductions, ...otherDeductions];

                const maxRows = Math.max(earnings.length, deductions.length);

                const rows = Array.from({ length: maxRows }, (_, index) => {
                  const earning = earnings[index] || {};
                  const deduction = deductions[index] || {};
                  return (
                    <tr key={index} className="border">
                      <td className="border-r p-6">
                        {earning?.pay_details || ""}
                      </td>
                      <td className="border-r p-6">
                        {earning?.base_amount_or_hours || ""}
                      </td>
                      <td className="border-r p-6">{earning?.rate || ""}</td>
                      <td className="border-r p-6">{earning?.amount || ""}</td>
                      <td className="border-r p-6">{deduction?.title || ""}</td>
                      <td className="border-r p-6">{deduction?.base || ""}</td>
                      <td className="border-r p-6">{deduction?.employee_rate || ""}</td>
                      <td className="border-r p-6">
                        {deduction?.employee_amount || ""}
                      </td>
                      <td className="border-r p-6">{deduction?.company_rate || ""}</td>
                      <td className="border-x p-6">{deduction?.company_amount || ""}</td>
                    </tr>
                  );
                });

                return rows;
              })()}

              <tr className="border">
                <td className="border-r p-6">
                  <strong>{t("TotalEarnings")}</strong>
                </td>
                <td className="border-r p-6"></td>
                <td className="border-r p-6"></td>
                <td className="border-r p-6">
                  <strong>{viewsData?.payslip_info?.total_earnings}</strong>
                </td>
                <td className="border-r p-6">
                  <strong>{t("TotalDeductions")}</strong>
                </td>
                <td className="border-r p-6"></td>
                <td className="border-r p-6"></td>
                <td className="p-6">
                  <strong>
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.total_employee_amount?.toFixed(2)
                    }
                  </strong>
                </td>
                <td className="border-x p-6"></td>
                <td className="p-6">
                  <strong>
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.total_company_amount?.toFixed(2)
                    }
                  </strong>
                </td>
              </tr>
              <tr className="border">
                <td colspan="3" className="border-r p-6 text-center">
                  <strong>{t("NetSalary")}</strong>
                </td>
                <td colspan="1" className="p-6">
                  <strong>{viewsData?.payslip_info?.total_net_pay}</strong>
                </td>
              </tr>
            </table>

            <div className="mt-40 flex items-center justify-between gap-16">
              <div className="w-fit">
                <div className="mb-4 h-[0.5px] bg-black w-[110%]"></div>
                <p>{t("EmployerSignature")}</p>
              </div>
              <div className="w-fit">
                <div className="mb-4 h-[0.5px] bg-black w-[110%]"></div>
                <p>{t("EmployeeSignature")}</p>
              </div>
            </div>
          </div>

          {/* Print View */}
          <div className="mx-12 md:mx-24 hidden print:block">
            <PayslipInformation viewsData={viewsData} />
            <table border="1" className="w-full mt-10">
              <tr className="border">
                <td className="border-r p-6">Total Working Days</td>
                <td className="border-r p-6">
                  {viewsData?.payslip_info?.attendance?.total_working_days}
                </td>
                <td className="border-r p-6">Paid Days</td>
                <td className="p-6">
                  {viewsData?.payslip_info?.attendance?.paid_days}
                </td>
              </tr>
              <tr className="border">
                <td className="border-r p-6">LOP days</td>
                <td className="border-r p-6">
                  {viewsData?.payslip_info?.attendance?.lop_days}
                </td>
                <td className="border-r p-6">Leaves Taken</td>
                <td className="p-6">
                  {viewsData?.payslip_info?.attendance?.leaves_taken}
                </td>
              </tr>

              <tr className="border">
                <td className="p-6 border-r">
                  <strong>Earnings</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>Unit</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>Rate</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>Amount</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>Deductions</strong>
                </td>
                <td className="p-6 border-r">
                  <strong>Employee</strong>
                </td>
                <td className="p-6">
                  <strong>Company</strong>
                </td>
              </tr>

              {/* Earnings and Deductions Rows */}
              {(() => {
                // Combine earnings and deductions into a single array of rows
                const earnings =
                  viewsData?.payslip_info?.items_details?.payslip_details || [];
                const socialDeductions =
                  viewsData?.payslip_info?.social_decution?.deductions || [];
                const otherDeductions =
                  viewsData?.payslip_info?.other_decution?.deductions || [];
                const deductions = [...socialDeductions, ...otherDeductions];

                const maxRows = Math.max(earnings.length, deductions.length);

                const rows = Array.from({ length: maxRows }, (_, index) => {
                  const earning = earnings[index] || {};
                  const deduction = deductions[index] || {};
                  return (
                    <tr key={index} className="border">
                      <td className="border-r p-6">
                        {earning?.pay_details || ""}
                      </td>
                      <td className="border-r p-6">
                        {earning?.base_amount_or_hours || ""}
                      </td>
                      <td className="border-r p-6">{earning?.rate || ""}</td>
                      <td className="border-r p-6">{earning?.amount || ""}</td>
                      <td className="border-r p-6">{deduction?.title || ""}</td>
                      <td className="border-r p-6">
                        {deduction?.employee_amount || ""}
                      </td>
                      <td className="p-6">{deduction?.company_amount || ""}</td>
                    </tr>
                  );
                });

                return rows;
              })()}

              <tr className="border">
                <td className="border-r p-6">
                  <strong>Total Earnings</strong>
                </td>
                <td className="border-r p-6"></td>
                <td className="border-r p-6"></td>
                <td className="border-r p-6">
                  <strong>{viewsData?.payslip_info?.total_earnings}</strong>
                </td>
                <td className="border-r p-6">
                  <strong>Total Deductions</strong>
                </td>
                <td className="p-6">
                  <strong>
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.total_employee_amount
                    }
                  </strong>
                </td>
                <td className="p-6 border-l">
                  <strong>
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.total_company_amount
                    }
                  </strong>
                </td>
              </tr>
              <tr className="border">
                <td colspan="3" className="border-r p-6 text-center">
                  <strong>Net Salary</strong>
                </td>
                <td colspan="1" className="p-6">
                  <strong>{viewsData?.payslip_info?.total_net_pay}</strong>
                </td>
              </tr>
            </table>

            <div className="mt-40 flex items-center justify-between gap-16">
              <div className="w-fit">
                <div className="mb-4 h-[0.5px] bg-black w-[110%]"></div>
                <p>Employer Signature</p>
              </div>
              <div className="w-fit">
                <div className="mb-4 h-[0.5px] bg-black w-[110%]"></div>
                <p>Employee Signature</p>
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
