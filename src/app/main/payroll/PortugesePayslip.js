import {
  Button,
  Paper,
  Table,
  TableBody,
  td,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";
import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";

export default function PortugesePayslip() {
  const { t } = useTranslation();
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const [viewsData, setViewsData] = useState({});
  const { payslip_info } = viewsData;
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
          `${process.env.REACT_APP_API_ROOT}/preview-portuguese-payslip/${id}`,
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
            {t("EmployeePayslip(PORTUGUESE)")}
          </p>
          <PayslipInformation viewsData={viewsData} />
          
          <div className="mt-12">
            <table className="min-w-full table-auto border border-blue-gray-200">
              <tbody>
                <tr className="border-b">
                  <td className="p-4 text-normal  border-l-2 w-1/3">
                    {t("HourlySalaryRate")}
                  </td>
                  <td className="p-4 bg-white">{viewsData?.payslip_info?.hourly_rate}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 text-normal  border-l-2 w-1/3">
                    {t("DaysPerMonth")}
                  </td>
                  <td className="p-4 bg-white">{viewsData?.payslip_info?.attendance?.total_working_days}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 text-normal  border-l-2 w-1/3">
                    {t("Salary")}
                  </td>
                  <td className="p-4 bg-white">{viewsData?.payslip_info?.total_net_pay}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <p className="font-semibold mt-24 text-xl">
              {t("Earnings&Deductions")}:
            </p>
            <table
              className="mt-24 min-w-full"
              aria-label="simple table bg-white"
            >
              <thead className="bg-blue-gray-A700">
                <tr>
                  <td className="text-white text-normal text-center">
                    {t("Description")}
                  </td>
                  <td className="text-white text-normal text-center">
                    {t("Base")}
                  </td>
                  <td className="text-white text-normal text-center">
                    {t("Rate")}
                  </td>
                  <td className="text-white text-normal text-center">
                    {t("Deductions")}
                  </td>
                  <td className="text-white text-normal text-center">
                    {t("ToPay")}
                  </td>
                  <td
                    colSpan={3}
                    className="text-white text-normal text-center"
                  >
                    {t("EmployerContributions")}
                  </td>
                </tr>
              </thead>
              <tbody>
                {/* Category 1,2,3 loop starts */}
                {payslip_info?.items_details
                  ?.filter((row) =>
                    [1, 2, 3, "1_additional"].includes(row?.category_id)
                  )
                  ?.map((row, i) => (
                    <tr
                      key={i}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                      className="border-b-2 p-6"
                    >
                      <td className="text-center border-l-2">
                        {row?.pay_details}
                      </td>
                      <td className="  border-l-2">
                        {row?.base_amount_or_hours}
                      </td>
                      <td className="  border-l-2">{row?.rate}</td>
                      <td className="text-center border-l-2">
                        {row?.category_id === 2 ? row?.amount : " "}
                      </td>
                      <td className="text-center border-l-2">{row?.amount}</td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-x-2"></td>
                    </tr>
                  ))}
                {/* Category 1,2,3 loop ends */}

                {/* Gross Pay Before Tax */}
                <tr className="border-b-2">
                  <td className="text-center font-bold border-l-2">
                    {t("GrossPayBeforeTax")}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center font-bold border-l-2">
                    {Number(payslip_info?.total_fixed_pay) +
                      Number(payslip_info?.taxable_allowance)}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-x-2"></td>
                </tr>
                {/* Gross Pay Before Tax */}

                {/* Category 5,6 loop starts */}
                {payslip_info?.items_details
                  ?.filter((row) => [5, 6].includes(row?.category_id))
                  ?.map((row, i) => (
                    <tr
                      key={i}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                      className="border-b-2 p-6"
                    >
                      <td className="text-center border-l-2">
                        {row?.pay_details}
                      </td>
                      <td className="  border-l-2">
                        {row?.base_amount_or_hours}
                      </td>
                      <td className="  border-l-2">{row?.rate}</td>
                      <td className="text-center border-l-2">
                        {row?.category_id === 2 ? row?.amount : " "}
                      </td>
                      <td className="text-center border-l-2">{row?.amount}</td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-x-2"></td>
                    </tr>
                  ))}
                {/* Category 5,6 loop ends */}

                {/* Gross Pay After Tax */}
                <tr className="border-b-2">
                  <td className="text-center font-bold border-l-2">
                    {t("GrossPayAfterTax")}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center font-bold border-l-2">
                    {Number(payslip_info?.gross_pay_after_tax)}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-x-2"></td>
                </tr>
                {/* Gross Pay After Tax */}

                {/* Category 4 loop starts */}
                {payslip_info?.items_details
                  ?.filter((row) => [4].includes(row?.category_id))
                  ?.map((row, i) => (
                    <tr
                      key={i}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                      className="border-b-2 p-6"
                    >
                      <td className="text-center border-l-2">
                        {row?.pay_details}
                      </td>
                      <td className="  border-l-2">
                        {row?.base_amount_or_hours}
                      </td>
                      <td className="  border-l-2">{row?.rate}</td>
                      <td className="text-center border-l-2">
                        {row?.category_id === 2 ? row?.amount : " "}
                      </td>
                      <td className="text-center border-l-2">{row?.amount}</td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-x-2"></td>
                    </tr>
                  ))}
                {/* Category 4 loop ends */}

                {/* Plus Non Taxable Allowances */}
                <tr className="border-b-2">
                  <td className="text-center font-bold border-l-2">
                    {t("PlusNonTaxableAllowances")}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center font-bold border-l-2">
                    {Number(payslip_info?.pay_due_before_deduction)}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-x-2"></td>
                </tr>
                {/* Plus Non Taxable Allowances */}

                {/* Category 7,8 social deduction loop starts */}
                {payslip_info?.social_deduction?.map((row, i) => (
                  <tr
                    key={i}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    className="border-b-2 p-6"
                  >
                    <td className="text-center border-l-2">{row?.title}</td>
                    <td className="  border-l-2">{row?.base}</td>
                    <td className="  border-l-2">{row?.employee_rate}</td>
                    <td className="text-center border-l-2">
                      {row?.employee_amount}
                    </td>
                    <td className="text-center border-l-2">
                      {row?.category_id === 2 ? row?.employee_amount : " "}
                    </td>
                    <td className="text-center border-l-2">{row?.base}</td>
                    <td className="text-center border-l-2">
                      {row?.company_rate}
                    </td>
                    <td className="text-center border-x-2">
                      {row?.company_amount}
                    </td>
                  </tr>
                ))}
                {/* Category 7,8 loop ends */}

                {/* Category 7,8 other deduction loop starts */}
                {payslip_info?.other_deduction?.map((row, i) => (
                  <tr
                    key={i}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    className="border-b-2 p-6"
                  >
                    <td className="text-center border-l-2">{row?.title}</td>
                    <td className="  border-l-2">{row?.base}</td>
                    <td className="  border-l-2">{row?.employee_rate}</td>
                    <td className="text-center border-l-2">
                      {row?.employee_amount}
                    </td>
                    <td className="text-center border-l-2">
                      {row?.category_id === 2 ? row?.employee_amount : " "}
                    </td>
                    <td className="text-center border-l-2">{row?.base}</td>
                    <td className="text-center border-l-2">
                      {row?.company_rate}
                    </td>
                    <td className="text-center border-x-2">
                      {row?.company_amount}
                    </td>
                  </tr>
                ))}
                {/* Category 7,8 loop ends */}

                {/* Total Social & Other Deduction */}
                <tr className="border-b-2">
                  <td className="text-center font-bold border-l-2">
                    {t("TotalSocial&OtherDeduction")}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center font-bold border-l-2">
                    {Number(payslip_info?.staff_social_charges).toFixed(2)}
                  </td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center border-l-2"></td>
                  <td className="text-center font-bold border-x-2">
                    {Number(payslip_info?.company_social_charges).toFixed(2)}
                  </td>
                </tr>
                {/* Total Social & Other Deduction */}

                {/* Total */}
                <tr className="border-b-2">
                  <td className="text-center font-bold border-l-2">
                    {t("Total")}
                  </td>
                  <td className="text-center font-bold border-x-2" colSpan={7}>
                    {Number(payslip_info?.total_net_pay)}
                  </td>
                </tr>
                {/* Total */}
              </tbody>
            </table>
         
            <table className="mt-24" aria-label="simple table bg-white">
              <thead className="bg-blue-gray-A700">
                <tr>
                  <td></td>
                  <td className="text-white text-center">{t("Hours")}</td>
                  <td className="text-white text-center">
                    {t("OvertimeHours")}
                  </td>
                  <td className="text-white text-center">
                    {t("TotalFixedPay")}
                  </td>
                  <td className="text-white text-center">
                    {t("TaxableAllowances")}
                  </td>
                  <td className="text-white text-center">
                    {t("Non-TaxableAllowances")}
                  </td>
                  <td className="text-white text-center">
                    {" "}
                    {t("TotalGrossPay")}
                  </td>
                  <td className="text-white text-center">
                    {t("TaxableGrossPay")}
                  </td>
                  <td className="text-white text-center">
                    {t("Y.T.DTaxPaid")}
                  </td>
                  <td className="text-white text-center">
                    {t("TotalStaffContribution")}
                  </td>
                  <td className="text-white text-center">
                    {t("TotalCompanyContribution")}
                  </td>
                  <td className="text-white text-center">
                    {t("TotalStaffCost")}
                  </td>
                  <td className="text-white text-center">{t("TotalNetPay")}</td>
                </tr>
              </thead>
              <tbody>
              {}  <tr className="border-b-2">
                  <td className="border-l-2">{t("Monthly")}</td>
                  <td className="text-normal text-center border-l-2">
                    {payslip_info?.overall_calculation?.monthly[0]?.hours}
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.overtime_hours
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.total_fixed_pay
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.taxable_allowances
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.non_taxable_allowances
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.total_gross_pay
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.taxable_gross_pay
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.ytd_tax_paid
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.total_staff_contribution
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.total_company_contribution
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.total_staff_cost
                    }
                  </td>
                  <td className="text-normal text-center border-x-2">
                    {
                      payslip_info?.overall_calculation?.monthly[0]
                        ?.total_net_pay
                    }
                  </td>
                </tr>
                <tr className="border-b-2">
                  <td className="border-l-2">{t("Yearly")}</td>
                  <td className="text-normal text-center border-l-2">
                    {payslip_info?.overall_calculation?.yearly[0]?.hours}
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.overtime_hours
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.total_fixed_pay
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.taxable_allowances
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.non_taxable_allowances
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.total_gross_pay
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.taxable_gross_pay
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {payslip_info?.overall_calculation?.yearly[0]?.ytd_tax_paid}
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.total_staff_contribution
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.total_company_contribution
                    }
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.total_staff_cost
                    }
                  </td>
                  <td className="text-normal text-center border-x-2">
                    {
                      payslip_info?.overall_calculation?.yearly[0]
                        ?.total_net_pay
                    }
                  </td>
                </tr>
                
                <tr className="border-b-2 bg-blue-gray-A700">
                  <td></td>
                  <td className="text-normal text-white text-center">
                    {t("HolidayN-1")}
                  </td>
                  <td className="text-normal text-white text-center">
                    {t("HolidayN")}
                  </td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                </tr>
                <tr className="border-b-2">
                  <td className="text-normal text-center border-l-2">
                    {t("HolidayDue")}
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {payslip_info?.annual_leave?.annual_leave_quota}
                  </td>
                  <td className="text-normal text-center border-l-2 border-r-4">
                    {payslip_info?.annual_leave?.annual_leave_quota}
                  </td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-xl font-semibold border-x-2" colSpan={4}>
                    {t("NetPay")}: {payslip_info?.total_net_pay}
                  </td>
                </tr>
                <tr className="border-b-2">
                  <td className="text-normal text-center border-l-2">
                    {t("Taken")}
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {payslip_info?.annual_leave?.annual_leave_taken}
                  </td>
                  <td className="text-normal text-center border-l-2 border-r-4">
                    {payslip_info?.annual_leave?.annual_leave_taken}
                  </td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center"></td>
                  <td className="text-normal text-center border-r-2"></td>
                </tr>
                <tr className="border-b-2">
                  <td className="text-normal text-center border-l-2">
                    {t("Balance")}
                  </td>
                  <td className="text-normal text-center border-l-2">
                    {payslip_info?.annual_leave?.remaining_annual_leave}
                  </td>
                  <td className="text-normal text-center border-l-2 border-r-4">
                    {payslip_info?.annual_leave?.remaining_annual_leave}
                  </td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal text-center border-l-2"></td>
                  <td className="text-normal border-r-2" colSpan={4}>
                    <span className="font-semibold">{t("PaymentDate")}:</span>{" "}
                    {payslip_info?.payment_date}
                  </td>
                </tr> 
                <div>
                    
                </div>
              </tbody>
            </table>
            <table className="mt-24" >
              <thead>
                <tr className="bg-blue-gray-A700 text-white text-left">
                  <th className="font-semibold p-8">{t("TotalAllowances")}</th>
                  <th className="font-semibold p-8">{t("TotalDeduction")}</th>
                  <th className="font-semibold p-8">{t("TotalARecever")}</th>
                  
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.total_allowance}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {viewsData?.payslip_info?.total_deduction}
                  </td>
                  <td className="p-6 border-l bg-white">
                    {
                      viewsData?.payslip_info?.total_net_pay
                    }
                  </td>
                 
                </tr>
              </tbody>
            </table>
            <div  className= " mt-24 w-1/2 bg-gray-200 text-black text-left">
                <p className="p-3">{t("Signature")}:</p>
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
