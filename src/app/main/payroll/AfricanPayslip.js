import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function AfricanPayslip() {
  const { t } = useTranslation();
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
          `${process.env.REACT_APP_API_ROOT}/preview-african-payslip/${id}`,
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
            {t("EmployeePayslip(AFRICAN)")}
          </p>
          <PayslipInformation viewsData={viewsData} />
          <div className="mt-12">
            <table className="w-full">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">{t("SalaryIncome")}</th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("ThisMonth")}</th>
                  <th className="font-semibold p-8">{t("Cumulative")}</th>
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
                      <td className="p-8">{data?.yearly_total}</td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-800 text-white text-left">
                  <th className="font-semibold p-8">
                    {t("TotalAssessabblePayAndAllowances")}
                  </th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_gross_pay}
                  </th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.overall_calculation?.yearly[0]
                        ?.total_gross_pay
                    }
                  </th>
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">{t("TaxDeduction")}</th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("This Month")}</th>
                  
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
                <tr className="bg-gray-800 text-white text-left">
                  <th className="font-semibold p-8">{t("Total")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.income_tax?.total_amount}
                  </th>

                  
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">{t("CashDeduction(Employee)")}</th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("ThisMonth")}</th>
                  <th className="font-semibold p-8">{t("Cumulative")}</th>
                </tr>
              </thead>
              <tbody>
                {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{data?.title}</td>
                      <td className="p-8">{data?.base}</td>
                      <td className="p-8">{data?.employee_rate}</td>
                      <td className="p-8">{data?.employee_amount}</td>
                      <td className="p-8">
                        {data?.yearly_total_employee_amount}
                      </td>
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
                      <td className="p-8">
                        {data?.yearly_total_employee_amount}
                      </td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-800 text-white text-left">
                  <th className="font-semibold p-8">{t("Total")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.overall_calculation?.monthly[0]
                        ?.total_staff_contribution
                    }
                  </th>
                  <th className="font-semibold p-8">
                    {
                     viewsData?.payslip_info?.overall_calculation?.yearly[0]
                     ?.total_staff_contribution
                    }
                  </th>
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">
                    {t("CashDeduction(Company)")}
                  </th>
                  <th className="font-semibold p-8">{t("Unit")}</th>
                  <th className="font-semibold p-8">{t("Rate")}</th>
                  <th className="font-semibold p-8">{t("ThisMonth")}</th>
                  <th className="font-semibold p-8">{t("Cumulative")}</th>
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
                      <td className="p-8">
                        {data?.yearly_total_company_amount}
                      </td>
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
                      <td className="p-8">
                        {data?.yearly_total_company_amount}
                      </td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-800 text-white text-left">
                  <th className="font-semibold p-8">{t("Total")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.overall_calculation?.monthly[0]
                        ?.total_company_contribution
                    }
                  </th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.overall_calculation?.yearly[0]
                      ?.total_company_contribution
                    }
                  </th>
                </tr>

                <tr className="bg-blue-gray-A700 text-white text-left">
                  <th className="font-semibold p-8">{t("NetPaytoStaff")}</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_net_pay}
                  </th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.overall_calculation?.yearly[0]
                        ?.total_net_pay
                    }
                  </th>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-12">
            <p className="font-semibold">{t("LeaveBalance")}</p>
            <table className="mt-12 min-w-full">
              <thead className="bg-blue-gray-A700">
                <tr className="border">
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
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_quota}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_taken}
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

          <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">
                    {t("Summery")}
                  </th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">{t("ThisMonth")}</th>
                  <th className="font-semibold p-8">{t("Cumulative")}</th>
                </tr>
              </thead>
              <tbody>
                {viewsData?.payslip_info?.overall_calculation?.monthly?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{t("TotalAssessabblePayAndAllowances")}</td>
                      <td className="p-8"></td>
                      <td className="p-8"></td>
                      <td className="p-8">{viewsData?.payslip_info?.total_gross_pay}</td>
                      <td className="p-8">
                        {viewsData?.payslip_info?.overall_calculation?.yearly[0]
                        ?.total_gross_pay}
                      </td>
                    </tr>
                  )
                )}
                {viewsData?.payslip_info?.overall_calculation?.monthly?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{t("TotalTexDeduction")}</td>
                      <td className="p-8"></td>
                      <td className="p-8"></td>
                      <td className="p-8">{viewsData?.payslip_info?.overall_calculation?.monthly[0]
                          ?.tax_amount}</td>
                      <td className="p-8">
                        { viewsData?.payslip_info?.overall_calculation?.yearly[0]
                          ?.tax_amount}
                      </td>
                    </tr>
                  )
                )}
                {viewsData?.payslip_info?.overall_calculation?.monthly?.map(
                  (data, index) => (
                    <tr key={index} className="border bg-white text-left">
                      <td className="p-8">{t("TotalDeduction")}</td>
                      <td className="p-8"></td>
                      <td className="p-8"></td>
                      <td className="p-8">
                        {
                          viewsData?.payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                        }
                      </td>
                      <td className="p-8">
                        { viewsData?.payslip_info?.overall_calculation?.yearly[0]
                        ?.total_staff_contribution}
                      </td>
                    </tr>
                  )
                )}
                {viewsData?.payslip_info?.overall_calculation?.monthly?.map(
                  (data, index) => (
                      <tr className="bg-blue-gray-A700 text-white text-left">
                    <th className="font-semibold p-8">{t("NetPaytoStaff")}</th>
                    <th className="font-semibold p-8"></th>
                    <th className="font-semibold p-8"></th>
                    <th className="font-semibold p-8">
                      {viewsData?.payslip_info?.total_net_pay}
                    </th>
                    <th className="font-semibold p-8">
                      {
                        viewsData?.payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </th>
                  </tr>
                  )
                )}
              </tbody>
            </table>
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
