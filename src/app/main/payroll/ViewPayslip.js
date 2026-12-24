import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import {
  Button,
} from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";
import { useTranslation } from "react-i18next";

export default function ViewPayslip() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [viewsData, setViewsData] = useState({});
  const { payslip_info } = viewsData;
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `Payslip-${id}`,
    // fit all columns on A4 landscape
    pageStyle: `
      @page { size: A4 landscape; margin: 5mm; }
      @media print {
        body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .payslip-print { margin: 0 !important; width: 100% !important; font-size: 9px; }
        .payslip-print .mt-12 { margin-top: 6px !important; }
        .payslip-print .mt-24 { margin-top: 10px !important; }
        .payslip-print * { overflow: visible !important; box-shadow: none !important; }
        .payslip-print > div { margin-left: 0 !important; margin-right: 0 !important; }
        .payslip-print table { width: 100% !important; min-width: 0 !important; }
        .payslip-print td, .payslip-print th {
          padding: 2px 3px !important; font-size: 9px !important;
          white-space: normal !important; word-break: break-word;
        }
        .payslip-print tr { page-break-inside: avoid; }
        .payslip-print table:not(.attendance-table) { page-break-inside: avoid; }
        .payslip-print .attendance-table { page-break-inside: auto; }
        .payslip-print thead { display: table-header-group; }
      }
    `,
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
          `${process.env.REACT_APP_API_ROOT}/preview-payslip/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          },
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
          <div ref={componentRef} className="payslip-print mx-12 md:mx-24">
            <p className="font-semibold dark:text-white">
              {t("EmployeePayslip")}
            </p>
            <PayslipInformation viewsData={viewsData} />
            <div>
              <p className="font-semibold mt-24">
                {t("GovernmentEmploymentConventionRegulationReferences")}:
              </p>
              <table className="min-w-full mt-12 overflow-x-scroll bg-white">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="text-white text-sm text-center p-6">
                      {t("PayDetails")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("BaseAmount/Hours")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Rate")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("FixedPayDetails")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("AdditionalPay")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("WageDeductions")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("TotalFixedPay")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("TaxableAllowances")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Non-TaxableAllowances")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("TotalGrossPay")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("TaxableGrossPay")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("TaxAmount")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("PayDueBeforeDeductions")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("StaffSocialCharges")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("TotalNetPay")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {payslip_info?.items_details.map((row, i) => (
                    <tr
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                      className="border-b-2 p-6"
                    >
                      <td component="th" scope="row" className="border-l-2 p-6">
                        {row?.pay_details}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.base_amount_or_hours}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.rate}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 1 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === "1_additional"
                          ? row?.amount
                          : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 2 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 3 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 4 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 5 || row?.category_id === 6
                          ? row?.amount
                          : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td
                        align="right"
                        className="border-l-2 border-r-2 p-6"
                      ></td>
                    </tr>
                  ))}
                  <tr className="bg-blue-gray-A700">
                    <td className="p-6 text-white text-sm text-center">
                      {t("Total")}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.fixed_pay_details}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.additional_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.wage_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_fixed_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.non_taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.tax_amount}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.pay_due_before_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.staff_social_charges}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_net_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* social deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll bg-white">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      {t("SocialDeductions")}
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      {t("Employee(Staff)SocialCharges")}
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      {t("CompanyContribution")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Base")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Rate/Percentage")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Amount")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Base")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Rate/Percentage")}
                    </td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {t("Amount")}
                    </td>
                  </tr>
                  {payslip_info?.social_deduction?.map((s, i) => {
                    totalEmployeeAmount += s?.employee_amount || 0;
                    totalCompanyAmount += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.title}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-x-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Total")}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalEmployeeAmount}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalCompanyAmount}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      {t("TotalEmployee(Staff)Contributions&Deductions")}:
                    </td>
                    <td className="p-6 text-white text-center" colSpan={3}>
                      {payslip_info?.total_social_deduction}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* other deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll bg-white">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      {t("OthersDeductions")}
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      {t("Employee(Staff)SocialCharges")}
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      {t("CompanyContribution")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="p-6 text-sm text-center border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Base")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Rate/Percentage")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Amount")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Base")}
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Rate/Percentage")}
                    </td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {t("Amount")}
                    </td>
                  </tr>
                  {payslip_info?.other_deduction?.map((s, i) => {
                    totalEmployeeAmountOtherDeduction +=
                      s?.employee_amount || 0;
                    totalCompanyAmountOtherDeduction += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.title}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-x-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">
                      {t("Total")}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalEmployeeAmountOtherDeduction}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalCompanyAmountOtherDeduction}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      {t("TotalOther/ComplimentaryDeductions")}:
                    </td>
                    <td
                      className="p-6 text-white text-center border-r-2"
                      colSpan={3}
                    >
                      {payslip_info?.total_other_deduction}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* time calculations  */}
              <table className="min-w-full mt-12 overflow-x-scroll bg-white">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td></td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("Hours")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("OvertimeHours")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TotalFixedPay")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TaxableAllowances")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("Non-TaxableAllowances")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TotalGrossPay")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TaxableGrossPay")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("Y.T.DTaxPaid")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TotalStaffContribution")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TotalCompanyContribution")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TotalStaffCost")}
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      {t("TotalNetPay")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">{t("Monthly")}</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">{t("Yearly")}</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2 bg-blue-gray-A700">
                    <td></td>
                    <td className="text-sm p-6 text-white text-center">
                      {t("HolidayN-1")}
                    </td>
                    <td className="text-sm p-6 text-white text-center">
                      {t("HolidayN")}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">
                      {t("HolidayDue")}
                    </td>
                    <td className="text-sm text-center border-l-2">
                      {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                      {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td
                      className="text-sm font-semibold border-r-2"
                      colSpan={4}
                    >
                      {t("NetPay")}:{payslip_info?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">
                      {t("Taken")}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                      {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center border-r-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">
                      {t("Balance")}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm border-r-2" colSpan={4}>
                      <span className="font-semibold">{t("PaymentDate")}:</span>{" "}
                      {payslip_info?.payment_date}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p className="font-semibold mt-12">{t("Attendance")}:</p>
              <table className="attendance-table min-w-full mt-12 overflow-x-scroll bg-white">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="text-white text-sm text-center p-6">
                      {t("Date")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Entry")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Exit")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Details")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("OfficeHour")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("HoursWorked")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("LunchHour")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Description")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Overtime")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("DoubleOvertime")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Recuperated")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("EarlyDeparture")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("AttendanceStatus")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {payslip_info?.attendance_list?.map((d, i) => (
                    <tr key={i} className="border-b-2">
                      <td className="text-sm p-6 text-center border-l-2">{d?.date}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.entry_time}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.exit_time}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.details}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.total_office_hours}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.hours_worked}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.lunch_and_other_hour}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.description}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 0 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 1 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 2 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 3 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-x-2">{d?.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Print View */}
          <div className="mx-12 md:mx-24 hidden print:block">
            <p className="font-semibold dark:text-white">EMPLOYEE PAYSLIP</p>
            <PayslipInformation viewsData={viewsData} />
            <div>
              <p className="font-semibold mt-24">
                Government Employment Convention Regulation References:
              </p>
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="text-white text-sm text-center p-6">
                      Pay Details
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Base Amount / Hours
                    </td>
                    <td className="text-white text-sm text-center p-6">Rate</td>
                    <td className="text-white text-sm text-center p-6">
                      Fixed Pay Details
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Additional Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Wage Deductions
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Fixed Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Taxable Allowances
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Non-Taxable Allowances
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Gross Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Taxable Gross Pay
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Tax Amount
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Pay due before deductions
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Staff Social Charges
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {payslip_info?.items_details.map((row, i) => (
                    <tr
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                      className="border-b-2 p-6"
                    >
                      <td component="th" scope="row" className="border-l-2 p-6">
                        {row?.pay_details}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.base_amount_or_hours}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.rate}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 1 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === "1_additional"
                          ? row?.amount
                          : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 2 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 3 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 4 ? row?.amount : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6">
                        {row?.category_id === 5 || row?.category_id === 6
                          ? row?.amount
                          : " "}
                      </td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td align="right" className="border-l-2 p-6"></td>
                      <td
                        align="right"
                        className="border-l-2 border-r-2 p-6"
                      ></td>
                    </tr>
                  ))}
                  <tr className="bg-blue-gray-A700">
                    <td className="p-6 text-white text-sm text-center">
                      Total
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2"></td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.fixed_pay_details}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.additional_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.wage_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_fixed_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.non_taxable_allowance}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.taxable_gross_pay}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.tax_amount}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.pay_due_before_deduction}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.staff_social_charges}
                    </td>
                    <td className="p-6 text-white text-sm text-center border-l-2">
                      {payslip_info?.total_net_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* social deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      SOCIAL DEDUCTIONS
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Amount
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-x-2">
                      Amount
                    </td>
                  </tr>
                  {payslip_info?.social_deduction?.map((s, i) => {
                    totalEmployeeAmount += s?.employee_amount || 0;
                    totalCompanyAmount += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td className="border-l-2">{s?.title}</td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-x-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">
                      Total
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalEmployeeAmount}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalCompanyAmount}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      Total Employee (Staff) Contributions & Deductions:
                    </td>
                    <td className="p-6 text-white text-center" colSpan={3}>
                      {payslip_info?.total_social_deduction}
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* other deduction  */}
              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="p-6 text-white text-sm text-center">
                      OTHERS DEDUCTIONS
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Employee (Staff) Social Charges
                    </td>
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={3}
                    >
                      Company Contribution
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2"></td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Amount
                    </td>
                    <td className="p-6 text-sm text-center border-l-2">Base</td>
                    <td className="p-6 text-sm text-center border-l-2">
                      Rate/Percentage
                    </td>
                    <td className="p-6 text-sm text-center border-x-2">
                      Amount
                    </td>
                  </tr>
                  {payslip_info?.other_deduction?.map((s, i) => {
                    totalEmployeeAmountOtherDeduction +=
                      s?.employee_amount || 0;
                    totalCompanyAmountOtherDeduction += s?.company_amount || 0;

                    return (
                      <tr className="border-b-2" key={i}>
                        <td className="border-l-2">{s?.title}</td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.employee_amount}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.base}
                        </td>
                        <td className="p-6 text-sm text-center border-l-2">
                          {s?.company_rate}
                        </td>
                        <td className="p-6 text-sm text-center border-x-2">
                          {s?.company_amount}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="p-6 text-sm text-center border-l-2">
                      Total
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalEmployeeAmountOtherDeduction}
                    </td>
                    <td></td>
                    <td></td>
                    <td className="p-6 text-sm text-center border-x-2">
                      {totalCompanyAmountOtherDeduction}
                    </td>
                  </tr>
                  <tr className="bg-blue-gray-A700">
                    <td
                      className="p-6 text-white text-sm text-center"
                      colSpan={4}
                    >
                      Total Other/Complimentary Deductions:
                    </td>
                    <td
                      className="p-6 text-white text-center border-r-2"
                      colSpan={3}
                    >
                      {payslip_info?.total_other_deduction}
                    </td>
                  </tr>
                </tbody>
              </table>

              <table className="min-w-full mt-12 overflow-x-scroll">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td></td>
                    <td className="p-6 text-white text-sm text-center">
                      Hours
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Overtime Hours
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Fixed Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Taxable Allowances
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Non Taxable Allowances
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Gross Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Taxable Gross Pay
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Y.T.D Tax Paid
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Staff Contribution
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Company Contribution
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Staff Cost
                    </td>
                    <td className="p-6 text-white text-sm text-center">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">Monthly</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.monthly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 border-l-2">Yearly</td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.overall_calculation?.yearly[0]?.hours}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.overtime_hours
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_fixed_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.non_taxable_allowances
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.taxable_gross_pay
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_company_contribution
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_staff_cost
                      }
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.total_net_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2 bg-blue-gray-A700">
                    <td></td>
                    <td className="text-sm p-6 text-white text-center">
                      HOLIDAY N-1
                    </td>
                    <td className="text-sm p-6 text-white text-center">
                      HOLIDAY N
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">
                      Holiday Due
                    </td>
                    <td className="text-sm text-center border-l-2">
                      {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                      {payslip_info?.annual_leave?.annual_leave_quota}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td
                      className="text-sm font-semibold border-r-2"
                      colSpan={4}
                    >
                      Net Pay:{payslip_info?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">
                      Taken
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm p-6 text-center border-l-2 border-r-2">
                      {payslip_info?.annual_leave?.annual_leave_taken}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center border-r-2"></td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-sm p-6 text-center border-l-2">
                      Balance
                    </td>
                    <td className="text-sm p-6 text-center border-l-2">
                      {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm p-6 text-center border-x-2">
                      {payslip_info?.annual_leave?.remaining_annual_leave}
                    </td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm text-center"></td>
                    <td className="text-sm border-r-2" colSpan={4}>
                      <span className="font-semibold">Payment Date:</span>{" "}
                      {payslip_info?.payment_date}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p className="font-semibold mt-12">{t("Attendance")}:</p>
              <table className="attendance-table min-w-full mt-12 overflow-x-scroll bg-white">
                <thead className="bg-blue-gray-A700">
                  <tr>
                    <td className="text-white text-sm text-center p-6">
                      {t("Date")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Entry")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Exit")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Details")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("OfficeHour")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("HoursWorked")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("LunchHour")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Description")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Overtime")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("DoubleOvertime")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("Recuperated")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("EarlyDeparture")}
                    </td>
                    <td className="text-white text-sm text-center p-6">
                      {t("AttendanceStatus")}
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {payslip_info?.attendance_list?.map((d, i) => (
                    <tr key={i} className="border-b-2">
                      <td className="text-sm p-6 text-center border-l-2">{d?.date}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.entry_time}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.exit_time}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.details}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.total_office_hours}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.hours_worked}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.lunch_and_other_hour}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.description}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 0 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 1 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 2 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-l-2">{d?.is_overtime === 1 && d?.overtime_value?.overtime_type === 3 ? d?.overtime_value?.hour : 0}</td>
                      <td className="text-sm p-6 text-center border-x-2">{d?.status}</td>
                    </tr>
                  ))}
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