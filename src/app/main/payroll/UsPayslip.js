import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function UsPayslip() {
  const{t}=useTranslation();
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
          `${process.env.REACT_APP_API_ROOT}/preview-usa-payslip/${id}`,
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
            <table className="mt-24 min-w-full bg-white">
              <thead className="bg-navy">
                <tr>
                  <td className="text-white p-6 text-center" colSpan={6}>
                  {t("LeaveBalance")}
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2">
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                  {t("SickLeave")}
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                  {t("Taken")}
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                  {t("Balance")}
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                  {t("AnnualLeave")}
                  </td>
                  <td className="border-x-1 border-t-1 p-6 bg-navy text-white text-center">
                  {t("Taken")}
                  </td>
                  <td className="border-x-1 border-t-1 p-6 bg-navy text-white text-center">
                  {t("Balance")}
                  </td>
                </tr>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_quota}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_taken}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_sick_leave
                    }
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_quota}
                  </td>
                  <td className="border-x-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_taken}
                  </td>
                  <td className="border-x-2 p-6 text-center">
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_annual_leave
                    }
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="flex gap-16">
              <table className="mt-24 w-1/2 h-fit bg-white">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">{t("Type")}</td>
                    <td className="text-white p-6 text-center">{t("Units")}</td>
                    <td className="text-white p-6 text-center">{t("Rate")}</td>
                    <td className="text-white p-6 text-center">{t("Earning")}</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="border-l-2 p-6 text-center">
                          {data?.pay_details}
                        </td>
                        <td className="border-l-2 p-6 text-center">
                          {data?.base_amount_or_hours}
                        </td>
                        <td className="border-l-2 p-6 text-center">
                          {data?.rate}
                        </td>
                        <td className="border-x-2 p-6 text-center">
                          {data?.amount}
                        </td>
                      </tr>
                    )
                  )}

                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">{t("Total")}</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              <table className="mt-24 w-1/2 h-fit bg-white">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">{t("Deductions")}</td>
                    <td className="text-white p-6 text-center">{t("Units")}</td>
                    <td className="text-white p-6 text-center">{t("Rate")}</td>
                    <td className="text-white p-6 text-center">{t("Employee.lan")}</td>
                    <td className="text-white p-6 text-center">{t("Rate")}</td>
                    <td className="text-white p-6 text-center">{t("Employer")}</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.income_tax?.filtered_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.pay_details}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.base_amount_or_hours}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.rate}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.government_or_company_amount}
                        </td>
                        <td className="p-6 border-x-2 text-center"></td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.title}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.base}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.employee_rate}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.company_rate}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.company_amount}
                        </td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.title}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.base}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.employee_rate}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.company_rate}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.company_amount}
                        </td>
                      </tr>
                    )
                  )}

                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">{t("Total")}</td>
                    <td className="p-6 border-l-2 text-center"></td>
                    <td className="p-6 border-l-2 text-center"></td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.total_deductions
                          ?.combined_total
                      }
                    </td>
                    <td className="p-6 border-l-2 text-center"></td>
                    <td className="p-6 border-x-2 text-center">
                      {
                        viewsData?.payslip_info?.total_company_deduction
                          ?.total_company_amount
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex gap-16">
              <div className="mt-24 w-1/2">
                <div className="h-1/2 border border-navy">
                  <h5 className="bg-navy text-white text-center py-2.5">
                    {t("Warning")}
                  </h5>
                </div>
                <div className="h-1/2 border border-navy">
                  <h5 className="bg-navy text-white text-center py-2.5">
                    {t("MessageAndNotes")}
                  </h5>
                </div>
              </div>
              <table className="mt-24 w-1/2 bg-white">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">{t("Summary")}</td>
                    <td className="text-white p-6 text-center">{t("Current")}</td>
                    <td className="text-white p-6 text-center">{t("YearToDate")}</td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Gross PAY</td>
                    <td className="p-6 border-x-2 text-center">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.summary?.year_to_date
                          ?.gross_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">
                      Taxable Gross PAY
                    </td>
                    <td className="p-6 border-x-2 text-center">
                      {viewsData?.payslip_info?.taxable_gross_pay}
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.summary?.year_to_date
                          ?.taxable_gross
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Net PAY</td>
                    <td className="p-6 border-x-2 text-center">
                      {viewsData?.payslip_info?.total_net_pay}
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {viewsData?.payslip_info?.summary?.year_to_date?.net_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Print View */}
          <div className="mx-12 md:mx-24 hidden print:block">
            <PayslipInformation viewsData={viewsData} />
            <table className="mt-24 min-w-full">
              <thead className="bg-navy">
                <tr>
                  <td className="text-white p-6 text-center">
                    DISTRICT/PAY LOCATION
                  </td>
                  <td className="text-white p-6 text-center">CONTACT</td>
                  <td className="text-white p-6 text-center" colSpan={6}>
                    LEAVE BALANCE
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center">
                    {" "}
                    {viewsData?.company_info?.company_name} <br />{" "}
                    {viewsData?.company_info?.company_address}{" "}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.company_info?.company_phone}
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    SICK
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    Taken
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    Balance
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    Annual
                  </td>
                  <td className="border-x-1 border-t-1 p-6 bg-navy text-white text-center">
                    Taken
                  </td>
                  <td className="border-x-1 border-t-1 p-6 bg-navy text-white text-center">
                    Balance
                  </td>
                </tr>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center" colSpan={2}></td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_quota}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.sick_leave_taken}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_sick_leave
                    }
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_quota}
                  </td>
                  <td className="border-x-2 p-6 text-center">
                    {viewsData?.payslip_info?.annual_leave?.annual_leave_taken}
                  </td>
                  <td className="border-x-2 p-6 text-center">
                    {
                      viewsData?.payslip_info?.annual_leave
                        ?.remaining_annual_leave
                    }
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="flex gap-16">
              <table className="mt-24 w-1/2 h-fit">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">{t("TYPE")}</td>
                    <td className="text-white p-6 text-center">{t("Units")}</td>
                    <td className="text-white p-6 text-center">{t("Rate")}</td>
                    <td className="text-white p-6 text-center">{t("EARNING")}</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="border-l-2 p-6 text-center">
                          {data?.pay_details}
                        </td>
                        <td className="border-l-2 p-6 text-center">
                          {data?.base_amount_or_hours}
                        </td>
                        <td className="border-l-2 p-6 text-center">
                          {data?.rate}
                        </td>
                        <td className="border-x-2 p-6 text-center">
                          {data?.amount}
                        </td>
                      </tr>
                    )
                  )}

                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">Total</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              <table className="mt-24 w-1/2 h-fit">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">DEDUCTIONS</td>
                    <td className="text-white p-6 text-center">EMPLOYEE</td>
                    <td className="text-white p-6 text-center">EMPLOYER</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.income_tax?.filtered_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.pay_details}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.amount}
                        </td>
                        <td className="p-6 border-r-2 text-center">
                          {data?.government_or_company_amount}
                        </td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.deduction_details?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.title}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-r-2 text-center">
                          {data?.company_amount}
                        </td>
                      </tr>
                    )
                  )}

                  {viewsData?.payslip_info?.other_deduction_summary?.deductions?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.title}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-r-2 text-center">
                          {data?.company_amount}
                        </td>
                      </tr>
                    )
                  )}

                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Total</td>
                    <td className="p-6 border-x-2 text-center">
                      {
                        viewsData?.payslip_info?.total_deductions
                          ?.combined_total
                      }
                    </td>
                    <td className="p-6 border-r-2 text-center">
                      {
                        viewsData?.payslip_info?.total_company_deduction
                          ?.total_company_amount
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex gap-16">
              <div className="mt-24 w-1/2">
                <div className="h-1/2 border border-navy">
                  <h5 className="bg-navy text-white text-center py-2.5">
                    WARNING
                  </h5>
                </div>
                <div className="h-1/2 border border-navy">
                  <h5 className="bg-navy text-white text-center py-2.5">
                    MESSAGE AND NOTES
                  </h5>
                </div>
              </div>
              <table className="mt-24 w-1/2">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">SUMMARY</td>
                    <td className="text-white p-6 text-center">CURRENT</td>
                    <td className="text-white p-6 text-center">YEAR TO DATE</td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Gross PAY</td>
                    <td className="p-6 border-x-2 text-center">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.summary?.year_to_date
                          ?.gross_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">
                      Taxable Gross PAY
                    </td>
                    <td className="p-6 border-x-2 text-center">
                      {viewsData?.payslip_info?.taxable_gross_pay}
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.summary?.year_to_date
                          ?.taxable_gross
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Net PAY</td>
                    <td className="p-6 border-x-2 text-center">
                      {viewsData?.payslip_info?.total_net_pay}
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {viewsData?.payslip_info?.summary?.year_to_date?.net_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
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
