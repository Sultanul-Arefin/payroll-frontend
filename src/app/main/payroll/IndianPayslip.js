import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function IndianPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const [viewsData, setViewsData] = useState({});
  // console.log(viewsData);
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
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
          <div className="mx-12 md:mx-24">
            <table border="1" className="w-full">
              <tr className="text-center border">
                <td colspan="4">
                  <p className="py-6 text-lg font-bold">
                    {viewsData?.company_info?.company_name}
                  </p>
                </td>
              </tr>
              <tr className="text-center border">
                <td colspan="4">
                  <p className="py-6 text-lg font-medium">
                    {viewsData?.company_info?.company_address}
                  </p>
                </td>
              </tr>
              <tr className="text-center border">
                <td colspan="4">
                  <p className="py-6 text-lg font-medium">
                    Pay Slip for {viewsData?.user_info?.month}
                  </p>
                </td>
              </tr>

              <tr className="border">
                <td className="border-r p-6">Name of the Employee</td>
                <td className="border-r p-6">{viewsData?.user_info?.name}</td>
                <td className="border-r p-6">UAN</td>
                <td className="p-6">{viewsData?.user_info?.uan_no || "N/A"}</td>
              </tr>
              <tr className="border">
                <td className="border-r p-6">Employee ID</td>
                <td className="border-r p-6">
                  {viewsData?.user_info?.customer_id}
                </td>
                <td className="border-r p-6">PF No</td>
                <td className="p-6">{viewsData?.user_info?.pf_no || "N/A"}</td>
              </tr>
              <tr className="border">
                <td className="border-r p-6">Designation</td>
                <td className="border-r p-6">
                  {viewsData?.user_info?.designation}
                </td>
                <td className="border-r p-6">ESI No</td>
                <td className="p-6">{viewsData?.user_info?.esi_no || "N/A"}</td>
              </tr>
              <tr className="border">
                <td className="border-r p-6">Department</td>
                <td className="border-r p-6">
                  {viewsData?.user_info?.department}
                </td>
                <td className="border-r p-6">Bank Name</td>
                <td className="p-6">{viewsData?.user_info?.bank_name}</td>
              </tr>
              <tr className="border">
                <td className="border-r p-6">DOJ</td>
                <td className="border-r p-6">
                  {viewsData?.user_info?.joining_date}
                </td>
                <td className="border-r p-6">Bank A/C No</td>
                <td className="p-6">
                  {viewsData?.user_info?.bank_iban_or_account_no}
                </td>
              </tr>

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
                <td colspan="2" className="border-r p-6 text-center">
                  <strong>Earnings</strong>
                </td>
                <td colspan="2" className="p-6 text-center">
                  <strong>Deductions</strong>
                </td>
              </tr>

              {/* Earnings and Deductions Rows */}
              {(() => {
                // Combine earnings and deductions into a single array of rows
                const earnings =
                  viewsData?.payslip_info?.items_details?.payslip_details || [];
                const socialDeductions =
                  viewsData?.payslip_info?.social_decution || [];
                const otherDeductions =
                  viewsData?.payslip_info?.other_decution || [];
                const deductions = [...socialDeductions, ...otherDeductions];

                const maxRows = Math.max(earnings.length, deductions.length);

                const rows = Array.from({ length: maxRows }, (_, index) => {
                  const earning = earnings[index] || {}; // Fallback to empty object if no earning at this index
                  const deduction = deductions[index] || {}; // Fallback to empty object if no deduction at this index
                  return (
                    <tr key={index} className="border">
                      <td className="border-r p-6">
                        {earning?.pay_details || ""}
                      </td>
                      <td className="border-r p-6">{earning?.rate || ""}</td>
                      <td className="border-r p-6">{deduction?.title || ""}</td>
                      <td className="p-6">
                        {deduction?.employee_amount || ""}
                      </td>
                    </tr>
                  );
                });

                return rows;
              })()}

              <tr className="border">
                <td className="border-r p-6">
                  <strong>Total Earnings</strong>
                </td>
                <td className="border-r p-6">
                  <strong>{viewsData?.payslip_info?.total_earnings}</strong>
                </td>
                <td className="border-r p-6">
                  <strong>Total Deductions</strong>
                </td>
                <td className="p-6">
                  <strong>{viewsData?.payslip_info?.total_deductions}</strong>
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

          {/* Print View */}
          <div
            ref={componentRef}
            className="mx-12 md:mx-24 hidden print:block"
          ></div>
        </>
      )}
      {/* {!loader && (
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
      )} */}
    </section>
  );
}
