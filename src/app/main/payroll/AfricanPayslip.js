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
  console.log(viewsData);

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
          <PayslipInformation viewsData={viewsData} />
          <div className="mt-12">
            <table className="w-full">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">Salary Income</th>
                  <th className="font-semibold p-8">Unit</th>
                  <th className="font-semibold p-8">Rate</th>
                  <th className="font-semibold p-8">This Month</th>
                  <th className="font-semibold p-8">Cumulative</th>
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
                    Total assessabble pay and Allowances
                  </th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_gross_pay}
                  </th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.total_gross_pay}
                  </th>
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">Tax Deduction</th>
                  <th className="font-semibold p-8">Unit</th>
                  <th className="font-semibold p-8">Rate</th>
                  <th className="font-semibold p-8">This Month</th>
                  <th className="font-semibold p-8">Cumulative</th>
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
                      <td className="p-8">{data?.yearly_total}</td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-800 text-white text-left">
                  <th className="font-semibold p-8">Total</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {viewsData?.payslip_info?.income_tax?.total_amount}
                  </th>
                  <th className="font-semibold p-8">Sunday</th>
                  {/* <th className="font-semibold p-8">{viewsData?.payslip_info?.total_cash_deduction?.income_tax_deductions}</th> */}
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">Cash Deduction</th>
                  <th className="font-semibold p-8">Unit</th>
                  <th className="font-semibold p-8">Rate</th>
                  <th className="font-semibold p-8">This Month</th>
                  <th className="font-semibold p-8">Cumulative</th>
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
                  <th className="font-semibold p-8">Total</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.total_employee_amount
                    }
                  </th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.yearly_total_employee_amount
                    }
                  </th>
                </tr>
              </tbody>
            </table>

            <table className="w-full mt-12">
              <thead>
                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">Cash Deduction (Company)</th>
                  <th className="font-semibold p-8">Unit</th>
                  <th className="font-semibold p-8">Rate</th>
                  <th className="font-semibold p-8">This Month</th>
                  <th className="font-semibold p-8">Cumulative</th>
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
                      <td className="p-8">{data?.company_rate}</td>
                      <td className="p-8">{data?.company_amount}</td>
                      <td className="p-8">
                        {data?.yearly_total_company_amount}
                      </td>
                    </tr>
                  )
                )}
                <tr className="bg-gray-800 text-white text-left">
                  <th className="font-semibold p-8">Total</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.total_company_amount
                    }
                  </th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.total_company_deduction
                        ?.yearly_total_company_amount
                    }
                  </th>
                </tr>

                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">Total Cash Deduction</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    Missing
                  </th>
                  <th className="font-semibold p-8">
                    Missing
                  </th>
                </tr>

                <tr className="bg-navy text-white text-left">
                  <th className="font-semibold p-8">Net Pay to Staff</th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8"></th>
                  <th className="font-semibold p-8">
                    {
                      viewsData?.payslip_info?.total_net_pay
                    }
                  </th>
                  <th className="font-semibold p-8">
                    Missing
                  </th>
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
