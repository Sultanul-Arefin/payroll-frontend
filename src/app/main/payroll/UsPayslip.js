import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function UsPayslip() {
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
          <div className="mx-12 md:mx-24">
            <table className="mt-24 min-w-full">
              <thead className="bg-navy">
                <tr>
                  <td className="text-white p-6 text-center">
                    EMPLOYEE NAME/NUMBER
                  </td>
                  <td className="text-white p-6 text-center">FED</td>
                  <td className="text-white p-6 text-center">STATE</td>
                  <td className="text-white p-6 text-center">PAY CALENDAR</td>
                  <td className="text-white p-6 text-center">PERIOD END</td>
                  <td className="text-white p-6 text-center">ISSUE DATE</td>
                  <td className="text-white p-6 text-center">WARRANT NUMBER</td>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center">
                    {" "}
                    {viewsData?.user_info?.name} <br />
                    {viewsData?.user_info?.customer_id}{" "}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.user_info?.region}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.user_info?.state}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.user_info?.pay_period}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.payment_date}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.created_at?.slice(0, 10)}
                  </td>
                  <td className="border-x-2 p-6 text-center">
                    {viewsData?.others?.id}
                  </td>
                </tr>
              </tbody>
            </table>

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
              <table className="mt-24 w-1/2">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">TYPE</td>
                    <td className="text-white p-6 text-center">UNIT</td>
                    <td className="text-white p-6 text-center">NO UNIT</td>
                    <td className="text-white p-6 text-center">RATE</td>
                    <td className="text-white p-6 text-center">EARNING</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="border-l-2 p-6 text-center">
                          {data?.pay_details}
                        </td>
                        <td className="border-l-2 p-6 text-center"></td>
                        <td className="border-l-2 p-6 text-center"></td>
                        <td className="border-l-2 p-6 text-center"></td>
                        <td className="border-x-2 p-6 text-center">
                          {data?.rate}
                        </td>
                      </tr>
                    )
                  )}

                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">Total</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              <table className="mt-24 w-1/2">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">DEDUCTIONS</td>
                    <td className="text-white p-6 text-center">EMPLOYEE</td>
                    <td className="text-white p-6 text-center">EMPLOYER</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deduction_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.salary_item_name?.name}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.government_or_company_amount}
                        </td>
                      </tr>
                    )
                  )}
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Total</td>
                    <td className="p-6 border-x-2 text-center">
                      {
                        viewsData?.payslip_info?.deduction_details
                          ?.total_deduction_value_employee
                      }
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.deduction_details
                          ?.total_deduction_valueEmployer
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
                  {viewsData?.payslip_info?.other_deduction_summary?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.title}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.yearly_employee_amount}
                        </td>
                      </tr>
                    )
                  )}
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
                          ?.gross_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Net PAY</td>
                    <td className="p-6 border-x-2 text-center">
                      {
                        viewsData?.payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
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
          <div ref={componentRef} className="mx-12 md:mx-24 hidden print:block">
            <table className="mt-24 min-w-full">
              <thead className="bg-navy">
                <tr>
                  <td className="text-white p-6 text-center">
                    EMPLOYEE NAME/NUMBER
                  </td>
                  <td className="text-white p-6 text-center">FED</td>
                  <td className="text-white p-6 text-center">STATE</td>
                  <td className="text-white p-6 text-center">PAY CALENDAR</td>
                  <td className="text-white p-6 text-center">PERIOD END</td>
                  <td className="text-white p-6 text-center">ISSUE DATE</td>
                  <td className="text-white p-6 text-center">WARRANT NUMBER</td>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center">
                    {" "}
                    {viewsData?.user_info?.name} <br />
                    {viewsData?.user_info?.customer_id}{" "}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.user_info?.region}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.user_info?.state}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.user_info?.pay_period}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.payment_date}
                  </td>
                  <td className="border-l-2 p-6 text-center">
                    {viewsData?.payslip_info?.created_at?.slice(0, 10)}
                  </td>
                  <td className="border-x-2 p-6 text-center">
                    {viewsData?.others?.id}
                  </td>
                </tr>
              </tbody>
            </table>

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
              <table className="mt-24 w-1/2">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">TYPE</td>
                    <td className="text-white p-6 text-center">UNIT</td>
                    <td className="text-white p-6 text-center">NO UNIT</td>
                    <td className="text-white p-6 text-center">RATE</td>
                    <td className="text-white p-6 text-center">EARNING</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.items_details?.payslip_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="border-l-2 p-6 text-center">
                          {data?.pay_details}
                        </td>
                        <td className="border-l-2 p-6 text-center"></td>
                        <td className="border-l-2 p-6 text-center"></td>
                        <td className="border-l-2 p-6 text-center"></td>
                        <td className="border-x-2 p-6 text-center">
                          {data?.rate}
                        </td>
                      </tr>
                    )
                  )}

                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">Total</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">
                      {viewsData?.payslip_info?.total_gross_pay}
                    </td>
                  </tr>
                </tbody>
              </table>
              <table className="mt-24 w-1/2">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white p-6 text-center">DEDUCTIONS</td>
                    <td className="text-white p-6 text-center">EMPLOYEE</td>
                    <td className="text-white p-6 text-center">EMPLOYER</td>
                  </tr>
                </thead>
                <tbody>
                  {viewsData?.payslip_info?.deduction_details?.deduction_details?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.salary_item_name?.name}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.government_or_company_amount}
                        </td>
                      </tr>
                    )
                  )}
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Total</td>
                    <td className="p-6 border-x-2 text-center">
                      {
                        viewsData?.payslip_info?.deduction_details
                          ?.total_deduction_value_employee
                      }
                    </td>
                    <td className="p-6 border-l-2 text-center">
                      {
                        viewsData?.payslip_info?.deduction_details
                          ?.total_deduction_valueEmployer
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
                  {viewsData?.payslip_info?.other_deduction_summary?.map(
                    (data, index) => (
                      <tr key={index} className="border-b-2">
                        <td className="p-6 border-l-2 text-center">
                          {data?.title}
                        </td>
                        <td className="p-6 border-x-2 text-center">
                          {data?.employee_amount}
                        </td>
                        <td className="p-6 border-l-2 text-center">
                          {data?.yearly_employee_amount}
                        </td>
                      </tr>
                    )
                  )}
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
                          ?.gross_pay
                      }
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">Net PAY</td>
                    <td className="p-6 border-x-2 text-center">
                      {
                        viewsData?.payslip_info?.overall_calculation?.monthly[0]
                          ?.total_net_pay
                      }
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
              Back
            </Button>
          </Link>
          <Button
            onClick={handlePrint}
            color="success"
            variant="contained"
            size="small"
          >
            Print
          </Button>
          <Button color="secondary" variant="contained" size="small">
            Email Payslip Version
          </Button>
          <Button color="success" variant="contained" size="small">
            Email Staff Payslip in Dashboard
          </Button>
        </div>
      )}
    </section>
  );
}
