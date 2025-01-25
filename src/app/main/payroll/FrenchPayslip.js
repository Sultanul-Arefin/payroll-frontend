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

export default function FrenchPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const [viewsData, setViewsData] = useState({});
  
  // const { payslip_info, user_info, company_info } = viewsData;
  const { payslip_info } = viewsData;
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
          `${process.env.REACT_APP_API_ROOT}/preview-french-payslip/${id}`,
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
  // const employee = {
  //   name: "Nashed",
  //   id: "EMP-63",
  //   email: "nashed@gmail.com",
  //   contact: "+8801318214398",
  //   address: "ECB Chattar, Dhaka 1206",
  //   designation: "React Js Developer",
  //   type: "Full Time",
  //   entry_date: "14-05-23",
  //   month: "July",
  //   pay_period: "01-07-23 to 31-07-23",
  //   social_no: "No NID",
  //   tax_no: "No Tax No",
  // };
  // const company = {
  //   name: "BFIN IT PVT LTD",
  //   address: "2/23 Rajia Sultana road,mohammadpur,Dhaka.",
  //   website: " https://www.bfin.company",
  //   email: "finbco@gmail.com",
  //   registration_no: "C-150397/2019",
  //   government_no: "53521773100012",
  // };
  return (
    <section className="p-12 md:p-24 md:mx-auto md:max-w-[70%]">
      {loader ? (
        <Loader />
      ) : (
        <>
        {/* <div ref={componentRef}> */}
        <div className="mx-12 md:mx-24">
          <p className="text-xl font-bold dark:text-white">
            EMPLOYEE PAYSLIP (FRENCH)
          </p>
          <PayslipInformation viewsData={viewsData} />
          <div>
            <p className="font-semibold mt-24 text-xl">
              Government Employment Convention Regulation References:
            </p>
              <table className="mt-24 min-w-full" aria-label="simple table">
                <thead className="bg-navy">
                  <tr>
                    <td className="text-white text-normal text-center">
                      Eléments de paie
                    </td>
                    <td className="text-white text-normal text-center">
                      Base
                    </td>
                    <td className="text-white text-normal text-center">
                      Taux
                    </td>
                    <td className="text-white text-normal text-center">
                      A déduire
                    </td>
                    <td className="text-white text-normal text-center">
                      A payer
                    </td>
                    <td
                      colSpan={3}
                      className="text-white text-normal text-center"
                    >
                      Charges patronales
                    </td>
                  </tr>
                </thead>
                <tbody>
                    {/* Category 1,2,3 loop starts */}
                    {payslip_info?.items_details
                      ?.filter((row) => [1,2,3].includes(row?.category_id))
                      ?.map((row, i) => (
                      <tr
                        key={i}
                        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                        className="border-b-2 p-6"
                      >
                        <td className="text-center border-l-2">
                        {row?.pay_details}
                        </td>
                        <td className="  border-l-2">
                        {row?.base_amount_or_hours}
                        </td>
                        <td className="  border-l-2">
                        {row?.rate}
                        </td>
                        <td className="text-center border-l-2">
                        {row?.category_id === 2 ? row?.amount : " "}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.amount}
                        </td>
                        <td className="text-center border-l-2"></td>
                        <td className="text-center border-l-2"></td>
                        <td className="text-center border-x-2"></td>
                      </tr>
                    ))}
                    {/* Category 1,2,3 loop ends */}

                    {/* Gross Pay Before Tax */}
                    <tr className="border-b-2">
                      <td className="text-center font-bold border-l-2">
                        Gross Pay Before Tax
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center font-bold border-l-2">
                      { Number(payslip_info?.total_fixed_pay) + Number(payslip_info?.taxable_allowance) }
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-x-2"></td>
                    </tr>
                    {/* Gross Pay Before Tax */}

                    {/* Category 5,6 loop starts */}
                    {payslip_info?.items_details
                      ?.filter((row) => [5,6].includes(row?.category_id))
                      ?.map((row, i) => (
                        <tr
                        key={i}
                        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                        className="border-b-2 p-6"
                      >
                        <td className="text-center border-l-2">
                        {row?.pay_details}
                        </td>
                        <td className="  border-l-2">
                        {row?.base_amount_or_hours}
                        </td>
                        <td className="  border-l-2">
                        {row?.rate}
                        </td>
                        <td className="text-center border-l-2">
                        {row?.category_id === 2 ? row?.amount : " "}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.amount}
                        </td>
                        <td className="text-center border-l-2"></td>
                        <td className="text-center border-l-2"></td>
                        <td className="text-center border-x-2"></td>
                      </tr>
                    ))}
                    {/* Category 5,6 loop ends */}

                    {/* Gross Pay After Tax */}
                    <tr className="border-b-2">
                      <td className="text-center font-bold border-l-2">
                        Gross Pay After Tax
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center font-bold border-l-2">
                      { Number(payslip_info?.gross_pay_after_tax) }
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
                        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                        className="border-b-2 p-6"
                      >
                        <td className="text-center border-l-2">
                        {row?.pay_details}
                        </td>
                        <td className="  border-l-2">
                        {row?.base_amount_or_hours}
                        </td>
                        <td className="  border-l-2">
                        {row?.rate}
                        </td>
                        <td className="text-center border-l-2">
                        {row?.category_id === 2 ? row?.amount : " "}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.amount}
                        </td>
                        <td className="text-center border-l-2"></td>
                        <td className="text-center border-l-2"></td>
                        <td className="text-center border-x-2"></td>
                      </tr>
                    ))}
                    {/* Category 4 loop ends */}

                    {/* Plus Non Taxable Allowances */}
                    <tr className="border-b-2">
                      <td className="text-center font-bold border-l-2">
                        Plus Non Taxable Allowances
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center font-bold border-l-2">
                      { Number(payslip_info?.pay_due_before_deduction) }
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-x-2"></td>
                    </tr>
                    {/* Plus Non Taxable Allowances */}

                    {/* Category 7,8 social deduction loop starts */}
                    {payslip_info?.social_deduction
                      ?.map((row, i) => (
                        <tr
                        key={i}
                        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                        className="border-b-2 p-6"
                      >
                        <td className="text-center border-l-2">
                          {row?.title}
                        </td>
                        <td className="  border-l-2">
                          {row?.base}
                        </td>
                        <td className="  border-l-2">
                          {row?.employee_rate}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.employee_amount}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.category_id === 2 ? row?.employee_amount : " "}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.base}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.employee_rate}
                        </td>
                        <td className="text-center border-x-2">
                          {row?.employee_amount}
                        </td>
                      </tr>
                    ))}
                    {/* Category 7,8 loop ends */}

                    {/* Category 7,8 other deduction loop starts */}
                    {payslip_info?.other_deduction
                      ?.map((row, i) => (
                        <tr
                        key={i}
                        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                        className="border-b-2 p-6"
                      >
                        <td className="text-center border-l-2">
                          {row?.title}
                        </td>
                        <td className="  border-l-2">
                          {row?.base}
                        </td>
                        <td className="  border-l-2">
                          {row?.employee_rate}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.employee_amount}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.category_id === 2 ? row?.employee_amount : " "}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.base}
                        </td>
                        <td className="text-center border-l-2">
                          {row?.employee_rate}
                        </td>
                        <td className="text-center border-x-2">
                          {row?.employee_amount}
                        </td>
                      </tr>
                    ))}
                    {/* Category 7,8 loop ends */}

                    {/* Total Social & Other Deduction */}
                    <tr className="border-b-2">
                      <td className="text-center font-bold border-l-2">
                        Total Social & Other Deduction
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center font-bold border-l-2">
                      { Number(payslip_info?.staff_social_charges).toFixed(2) }
                      </td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center border-l-2"></td>
                      <td className="text-center font-bold border-x-2">
                      { Number(payslip_info?.staff_social_charges).toFixed(2) }
                      </td>
                    </tr>
                    {/* Total Social & Other Deduction */}

                    {/* Total */}
                    <tr className="border-b-2">
                      <td className="text-center font-bold border-l-2">
                        Total
                      </td>
                      <td className="text-center font-bold border-l-2" colSpan={7}>
                      { Number(payslip_info?.total_net_pay) }
                      </td>
                    </tr>
                    {/* Total */}
                  
                </tbody>
              </table>

              <table className="mt-24" aria-label="simple table">
                <thead className="bg-navy">
                  <tr>
                    <td></td>
                    <td className="text-white text-center">
                      Hours
                    </td>
                    <td className="text-white text-center">
                      Overtime Hours
                    </td>
                    <td className="text-white text-center">
                      Total Fixed Pay
                    </td>
                    <td className="text-white text-center">
                      Taxable Allowances
                    </td>
                    <td className="text-white text-center">
                      Non Taxable Allowances
                    </td>
                    <td className="text-white text-center">
                      Total Gross Pay
                    </td>
                    <td className="text-white text-center">
                      Taxable Gross Pay
                    </td>
                    <td className="text-white text-center">
                      Y.T.D Tax Paid
                    </td>
                    <td className="text-white text-center">
                      Total Staff Contribution
                    </td>
                    <td className="text-white text-center">
                      Total Company Contribution
                    </td>
                    <td className="text-white text-center">
                      Total Staff Cost
                    </td>
                    <td className="text-white text-center">
                      Total Net Pay
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b-2">
                    <td className="border-l-2">Monthly</td>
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
                    <td className="border-l-2">Yearly</td>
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
                      {
                        payslip_info?.overall_calculation?.yearly[0]
                          ?.ytd_tax_paid
                      }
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
                      HOLIDAY N-1
                    </td>
                    <td className="text-normal text-white text-center">
                      HOLIDAY N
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
                      Holiday Due
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2 border-r-4">
                      9
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td
                      className="text-xl font-semibold border-x-2"
                      colSpan={4}
                    >
                      Net Pay: {payslip_info?.total_net_pay}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-normal text-center border-l-2">
                      Taken
                    </td>
                    <td className="text-normal text-center border-l-2">
                      1
                    </td>
                    <td className="text-normal text-center border-l-2 border-r-4">
                      0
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
                      Balance
                    </td>
                    <td className="text-normal text-center border-l-2">
                      9
                    </td>
                    <td className="text-normal text-center border-l-2 border-r-4">
                      10
                    </td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal text-center border-l-2"></td>
                    <td className="text-normal border-r-2" colSpan={4}>
                      <span className="font-semibold">Payment Date:</span>{" "}
                      {payslip_info?.payment_date}
                    </td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="text-normal text-center border-x-2" colSpan={12}>
                      Dans votre interet, et pour vous aider a faire valoir vos
                      droits,conservez ce bulletin de paie sans limitation de
                      duree.Informations complementaires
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
