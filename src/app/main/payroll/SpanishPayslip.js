import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function SpanishPayslip() {
  const { t } = useTranslation();
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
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
          `${process.env.REACT_APP_API_ROOT}/preview-spain-payslip/${id}`,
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
            {t("EmployeePayslip(SPANISH)")}
          </p>
          <PayslipInformation viewsData={viewsData} />

          <div className="p-12">
              {/* Main Salary Breakdown Table */}
              <table className="w-full border border-gray-800 text-sm mb-12">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border p-2">{t("Type")}</th>
                    <th className="border p-2">{t("Base")}</th>
                    <th className="border p-2">{t("Rate")}</th>
                    <th className="border p-2">{t("Accrued")}</th>
                    <th className="border p-2">{t("Deductions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.items_details?.payslip_details?.map((data, index) => (
                    <tr key={index}>
                      <td className="border p-2">{data?.pay_details}</td>
                      <td className="border p-2">{data?.base_amount_or_hours}</td>
                      <td className="border p-2">{data?.rate}</td>
                      <td className="border p-2">{data?.amount}</td>
                      <td className="border p-2"> </td>
                    </tr>
                  ))}

                  {viewsData?.payslip_info?.income_tax?.filtered_details?.map((data, index) => (
                    <tr key={index}>
                      <td className="border p-2">{data?.pay_details}</td>
                      <td className="border p-2">{data?.base_amount_or_hours}</td>
                      <td className="border p-2">{data?.rate}</td>
                      <td className="border p-2"></td>
                      <td className="border p-2">{data?.amount}</td>
                    </tr>
                  ))}

                  {viewsData?.payslip_info?.deduction_details?.deductions
                      ?.filter(data => parseFloat(data?.employee_amount) > 0)
                      ?.map((data, index) => (
                        <tr key={`social-${index}`}>
                          <td className="border p-2">{data?.title}</td>
                          <td className="border p-2">{data?.base}</td>
                          <td className="border p-2">{data?.employee_rate}</td>
                          <td className="border p-2"></td>
                          <td className="border p-2">{data?.employee_amount}</td>
                        </tr>
                  ))}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions
                      ?.filter(data => parseFloat(data?.employee_amount) > 0)
                      ?.map((data, index) => (
                        <tr key={`other-${index}`}>
                          <td className="border p-2">{data?.title}</td>
                          <td className="border p-2">{data?.base}</td>
                          <td className="border p-2">{data?.employee_rate}</td>
                          <td className="border p-2"></td>
                          <td className="border p-2">{data?.employee_amount}</td>
                        </tr>
                  ))} 

                    
                </tbody>
              </table>

              {/* Summary Section */}
              <table className="w-full border border-gray-800 text-sm mb-12">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2">{t("TotalEarnings")}</th>
                    <th className="border p-2">{t("SocialSecurityBase")}</th>
                    <th className="border p-2">{t("IncomeTaxBase(IRPFBase)")}</th>
                    <th className="border p-2">{t("TotalAccrued")}</th>
                    <th className="border p-2">{t("TotalDeductions")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">{viewsData?.payslip_info?.total_gross_pay}</td>
                    <td className="border p-2">{viewsData?.payslip_info?.taxable_gross_pay}</td>
                    <td className="border p-2">{viewsData?.payslip_info?.taxable_gross_pay}</td>
                    <td className="border p-2">{viewsData?.payslip_info?.total_gross_pay}</td>
                    <td className="border p-2">{viewsData?.payslip_info?.total_deductions?.combined_total}</td>
                  </tr>
                </tbody>
              </table>

              {/* Footer Info */}
              <div className="grid grid-cols-2 gap-8 mb-12">
  <div className="border p-4 text-sm space-y-2">
    <p><strong>{t("CompanySeal")}:</strong> __________</p>
    <p><strong>{t("Employee’sSignature")}:</strong> __________</p>
    <p><strong>{t("Date")}:</strong> __________</p>
    {/* <p><strong>IBAN:</strong> {viewsData?.user_info?.bank_iban_or_account_no}</p>
    <p><strong>SWIFT/BIC:</strong> {viewsData?.user_info?.bank_bic_or_swift_code}</p> */}
  </div>
  <div className="border p-4 text-sm space-y-2">
    <p><strong>{t("CompanyTotalContribution")}:</strong> {viewsData?.payslip_info?.total_company_deduction?.total_company_amount}</p>
    <p><strong>{t("NetPAY")}:</strong> {viewsData?.payslip_info?.total_net_pay}</p>
  </div>
</div>

              {/* Employer Social Security Contribution Table */}
               
                    
                  
              <table className="w-full border border-gray-800 text-sm">
                <thead className="bg-gray-100">
                  <th colSpan={6} className="text-center p-3 border-b border-gray-800 font-semibold">
                      {t("CompanyContribution")}
                    </th>
                  <tr>
                    <th className="border p-2">{t("Type")}</th>
                    <th className="border p-2">{t("Base")}</th>
                    <th className="border p-2">{t("Rate")}</th>
                    <th className="border p-2">{t("Amount")}</th>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deductions
                      ?.filter(data => parseFloat(data?.company_amount) > 0)
                      ?.map((data, index) => (
                        <tr key={`social-${index}`}>
                          <td className="border p-2">{data?.title}</td>
                          <td className="border p-2">{data?.base}</td>
                          <td className="border p-2">{data?.company_rate}</td>
                          <td className="border p-2">{data?.company_amount}</td>
                        </tr>
                    ))}
                    {viewsData?.payslip_info?.other_deduction_summary?.deductions
                      ?.filter(data => parseFloat(data?.company_amount) > 0)
                      ?.map((data, index) => (
                        <tr key={`other-${index}`}>
                          <td className="border p-2">{data?.title}</td>
                          <td className="border p-2">{data?.base}</td>
                          <td className="border p-2">{data?.company_rate}</td>
                          <td className="border p-2">{data?.company_amount}</td>
                        </tr>
                    ))}
                </tbody>
              </table> 
              <table className="mt-24 w-full text-sm border border-gray-800">
                <thead >
                  <tr>
                    <th colSpan={6} className="text-center p-3 border-b border-gray-800 font-semibold">
                      {t("LeaveBalanceSummary")}
                    </th>
                  </tr>
                  <tr className="text-left bg-gray-200">
                    <th className="border p-2">{t("LeaveType")}</th>
                    <th className="border p-2">{t("Entitlement")}</th>
                    <th className="border p-2">{t("Taken")}</th>
                    <th className="border p-2">{t("Remaining")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">{t("SickLeave")}</td>
                    <td className="border p-2 text-center">
                      {viewsData?.payslip_info?.annual_leave?.sick_leave_quota ?? "-"}
                    </td>
                    <td className="border p-2 text-center">
                      {viewsData?.payslip_info?.annual_leave?.sick_leave_taken ?? "-"}
                    </td>
                    <td className="border p-2 text-center">
                      {viewsData?.payslip_info?.annual_leave?.remaining_sick_leave ?? "-"}
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2">{t("AnnualLeave")}</td>
                    <td className="border p-2 text-center">
                      {viewsData?.payslip_info?.annual_leave?.annual_leave_quota ?? "-"}
                    </td>
                    <td className="border p-2 text-center">
                      {viewsData?.payslip_info?.annual_leave?.annual_leave_taken ?? "-"}
                    </td>
                    <td className="border p-2 text-center">
                      {viewsData?.payslip_info?.annual_leave?.remaining_annual_leave ?? "-"}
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
