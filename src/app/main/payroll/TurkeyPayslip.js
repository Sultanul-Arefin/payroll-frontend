import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";
import PayslipInformation from "app/theme-layouts/layout1/components/PayslipInformation";

export default function TurkeyPayslip() {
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
          `${process.env.REACT_APP_API_ROOT}/preview-uk-payslip/${id}`,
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
            <p className="text-xl font-bold dark:text-white">
            {t("EmployeePayslip(Turkey)")}
          </p>
            <PayslipInformation viewsData={viewsData} />
            <div className="mt-12">
              <table className="mt-12 min-w-full">
                <thead className="bg-blue-gray-A700">
                  <tr className="border">
                     <td className="p-6 border text-center text-white" colSpan={4}>{t("Payment Summary")}</td>
                  </tr>
                  <tr className="border">
                    <td className="p-6 border-l text-white">{t("Payment Currency")}</td>
                    <td className="p-6 border-l text-white">{t("Total earnings")}</td>
                    <td className="p-6 border-l text-white">{t("Total deductions")}</td>
                    <td className="p-6 border-l text-white">{t("Net Pay")}</td>
      
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-6 border-l bg-white">
                      <p className="font-semibold">{t("TRY")}</p>
                    </td>
                    <td className="p-6 border-l bg-white">
                      {viewsData?.payslip_info?.pay_due_before_deduction}
                    </td>
                    <td className="p-6 border-l bg-white">
                      {
                          viewsData?.payslip_info?.total_deductions_all
                            ?.total_employee_amount
                      }
                    </td>
                    <td className="p-6 border-l bg-white">
                      <td>{viewsData?.payslip_info?.total_net_pay}</td>
                    </td>
                    
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
               <p className="p-6 font-semibold bg-blue-gray-A700 text-center text-white" colSpan={4}>{t("Details")}</p>
            </div>
            <div className="flex gap-8 mt-0">
              <div className="w-1/2">
                <table className="min-w-full min-h-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-white">{t("Earnings")}</td>
                      <td className="p-6 text-white">{t("Units")}</td>
                      <td className="p-6 text-white">{t("Rate")}</td>
                      <td className="p-6 text-white">{t("Amount")}</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                      (id, index) => (
                        <tr className="" key={index}>
                          <td className="p-6"> {id?.pay_details} </td>
                          <td className="p-6"> {id?.base_amount_or_hours} </td>
                          <td className="p-6"> {id?.rate} </td>
                          <td className="p-6"> {id?.amount} </td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">{t("TotalEarnings")}</td>
                      <td className="p-6"></td>
                      <td className="p-6"></td>
                      <td className="p-6 font-semibold">
                        {viewsData?.payslip_info?.pay_due_before_deduction}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="w-1/2">
                <table className="min-w-full border-2">
                  <thead className=" bg-blue-gray-A700">
                    <tr>
                      <td className="p-6 text-white">{t("Deductions")}</td>
                      <td className="p-6 text-white">{t("Units")}</td>
                      <td className="p-6 text-white">{t("Rate")}</td>
                      <td className="p-6 text-white">{t("Amount")}</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.other_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.employee_rate}</td>
                          <td className="p-6">{data?.employee_amount}</td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.social_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.employee_rate}</td>
                          <td className="p-6">{data?.employee_amount}</td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">{t("TotalDeductions")}</td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold">
                        {
                          viewsData?.payslip_info?.total_deductions_all
                            ?.total_employee_amount
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className=" mt-12">
              <div className="shadow p-12 bg-white">

                <table className="min-w-full my-8">
                  <thead className=" bg-blue-gray-A700">
                    <td className="p-6 border font-semibold text-center text-white" colSpan={4}>
                      {t("Employer'sContribution")}
                    </td>
                    <tr>
                      <td className="p-6 text-white">{t("Deductions")}</td>
                      <td className="p-6 text-white">{t("Units")}</td>
                      <td className="p-6 text-white">{t("Rate")}</td>
                      <td className="p-6 text-white">{t("Amount")}</td>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {viewsData?.payslip_info?.other_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.company_rate}</td>
                          <td className="p-6">{data?.company_amount}</td>
                        </tr>
                      )
                    )}

                    {viewsData?.payslip_info?.social_deduction?.deductions?.map(
                      (data, index) => (
                        <tr key={index}>
                          <td className="p-6">{data?.title}</td>
                          <td className="p-6">{data?.base}</td>
                          <td className="p-6">{data?.company_rate}</td>
                          <td className="p-6">{data?.company_amount}</td>
                        </tr>
                      )
                    )}

                    <tr className="">
                      <td className="p-6 font-semibold">{t("TotalDeductions")}</td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold"></td>
                      <td className="p-6 font-semibold">
                        {
                          viewsData?.payslip_info?.total_deductions_all
                            ?.total_company_amount
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div> 

              <div className="mt-12">
             
              <table className="mt-12 min-w-full">
                <thead className="bg-blue-gray-A700">
                  <tr className="border">
                     <td className="p-6 border text-center text-white" colSpan={6}>{t("Bank Details")}</td>
                  </tr>
                  <tr className="border">
                    <td className="p-6 border-l text-white">{t("Bank Name")}</td>
                    <td className="p-6 border-l text-white">{t("IBAN")}</td>
                    <td className="p-6 border-l text-white">{t("Swift")}</td>
                    <td className="p-6 border-l text-white">{t("Account Holder")}</td>
                    <td className="p-6 border-l text-white">{t("Currency")}</td>
                    <td className="p-6 border-l text-white">{t("Account Type")}</td>
      
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-6 border-l bg-white">
                      {viewsData?.company_info?.bank_name}
                    </td>
                    <td className="p-6 border-l bg-white">
                      {viewsData?.user_info?.bank_iban_or_account_no}
                    </td>
                    <td className="p-6 border-l bg-white">
                      {
                         <p> <span className="font-semibold">{t("BankBIC/SWIFTCode")}:</span>{" "}
                        {viewsData?.user_info?.bank_bic_or_swift_code}
                        </p>
                      }
                    </td>
                    <td className="p-6 border-l bg-white">
                      {viewsData?.user_info?.name}
                    </td>
                    <td className="p-6 border-l bg-white">
                      
                    </td>
                    <td className="p-6 border-l bg-white">
                      
                    </td>
                    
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
