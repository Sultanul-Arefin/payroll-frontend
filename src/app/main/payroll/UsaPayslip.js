import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function UsaPayslip() {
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
          `${process.env.REACT_APP_API_ROOT}/preview-us-payslip/${id}`,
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
            {t("EmployeePayslip(USA)")}
          </p>
          <PayslipInformation viewsData={viewsData} />

          <div className="space-y-6 p-[4px]">
            {/* Employee Gross Earnings */}
            <div>
              <p className="font-semibold mb-[8px]">
                {t("EmployeeGrossEarnings")}
              </p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Description")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Rate")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Hours")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                    (data, index) => (
                      <tr key={index} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.pay_details}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base_amount_or_hours}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total}
                        </td>
                      </tr>
                    )
                  )}
                  <tr className="bg-white font-medium">
                    <td className="p-[8px] border border-gray-200">Total</td>
                    <td className="p-[8px] border border-gray-200"></td>
                    <td className="p-[8px] border border-gray-200"></td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                       {viewsData?.payslip_info?.year_to_date?.gross_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Employee Taxes Withheld */}
            <div>
              <p className="font-semibold mb-[8px]">
                {t("EmployeeTaxesWithheld")}
              </p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("EmployeeTax")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                    {t("Base")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Rate")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                     {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.income_tax?.filtered_details?.map(
                    (data, index) => (
                      <tr key={index} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.pay_details}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base_amount_or_hours}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>

            {/* Employee Deduction */}
            {/* <div>
              <p className="font-semibold mb-[8px]">
                {t("EmployeeDeductions")}
              </p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Description")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                     {t("Base")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Rate")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_employee_amount}
                        </td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_employee_amount}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div> */}
            
      {/* Employee Deduction */}
            <div>
              <p className="font-semibold mb-[8px]">
                {t("EmployeeDeductions")}
              </p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Description")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                    {t("Base")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Rate")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deductions
                    ?.filter(data => Number(data?.employee_amount) !== 0)
                    ?.map((data, index) => (
                      <tr key={`deduction-${index}`} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_employee_amount}
                        </td>
                      </tr>
                    ))}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions
                    ?.filter(data => Number(data?.employee_amount) !== 0)
                    ?.map((data, index) => (
                      <tr key={`other-deduction-${index}`} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.employee_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_employee_amount}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            {/* Employer Contributions */}

            <div>
              <p className="font-semibold mb-[8px]">
                {t("EmployerContributions/EmployerTax")}
              </p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Description")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Base")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Rate")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deductions
                    ?.filter(data => Number(data?.company_amount) !== 0)
                    ?.map((data, index) => (
                      <tr key={`deduction-${index}`} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_company_amount}
                        </td>
                      </tr>
                    ))}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions
                    ?.filter(data => Number(data?.company_amount) !== 0)
                    ?.map((data, index) => (
                      <tr key={`other-deduction-${index}`} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_company_amount}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>



            {/* <div>
              <p className="font-semibold mb-[8px]">
                {t("EmployerContributions/EmployerTax")}
              </p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                       {t("Description")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Base")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Rate")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                     {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_company_amount}
                        </td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="bg-white">
                        <td className="p-[8px] border border-gray-200">
                          {data?.title}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.base}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_rate}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.company_amount}
                        </td>
                        <td className="p-[8px] border border-gray-200 text-right">
                          {data?.yearly_total_company_amount}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div> */}

            {/* Summary */}
            <div className="">
              <p className="font-semibold mb-[8px]">{t("Summary")}</p>
              <table className="w-full border-collapse">
                <thead className="bg-navy">
                  <tr>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Description")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("Current")}
                    </td>
                    <td className="p-[8px] border border-gray-200 font-medium text-white">
                      {t("YearToDate")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                      {t("GrossEarnings")}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.year_to_date?.gross_pay}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                       {t("Taxes")} 
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.tax_amount}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.year_to_date?.tax}
                    </td>
                  </tr>
                  
                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                        {t("NetPay")}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_net_pay}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.overall_calculation?.yearly[0]?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                        {t("EmployeeDeductions")} 
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_company_deduction?.total_employee_amount}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_company_deduction?.yearly_total_employee_amount}
                    </td>
                  </tr>

                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                        {t("EmployerContributions")} 
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_company_deduction?.total_company_amount}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_company_deduction?.yearly_total_company_amount}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                         {t("CheckAmount")}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.total_net_pay}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                       {viewsData?.payslip_info?.overall_calculation?.yearly[0]?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-[8px] border border-gray-200 font-medium">
                         {t("TotalHoursWorked")}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </td>
                    <td className="p-[8px] border border-gray-200 text-right">
                      {viewsData?.payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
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
