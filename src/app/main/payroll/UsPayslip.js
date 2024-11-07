import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function UsPayslip() {
  const { id } = useParams();
  const [loader, setLoader] = useState(false);
  const [viewsData, setViewsData] = useState({});
  const { payslip_info, user_info, company_info } = viewsData;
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
          `${process.env.REACT_APP_API_ROOT}/preview-payslip/${id}`,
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
                  <td className="border-l-2 p-6 text-center">GEORGE SMITH</td>
                  <td className="border-l-2 p-6 text-center">M4</td>
                  <td className="border-l-2 p-6 text-center">M4</td>
                  <td className="border-l-2 p-6 text-center">CECONT</td>
                  <td className="border-l-2 p-6 text-center">09/30/24</td>
                  <td className="border-l-2 p-6 text-center">09/30/24</td>
                  <td className="border-x-2 p-6 text-center">5415412</td>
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
                  <td className="text-white p-6 text-center" colSpan={5}>
                    LEAVE BALANCE
                  </td>
                  {/* <td className="text-white p-6 text-center">PAY CALENDAR</td>
                  <td className="text-white p-6 text-center">PERIOD END</td>
                  <td className="text-white p-6 text-center">ISSUE DATE</td>
                  <td className="text-white p-6 text-center">WARRANT NUMBER</td> */}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center">HEAD OFFICE</td>
                  <td className="border-l-2 p-6 text-center">PAYROLL 123456</td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    SICK
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    PER BUS
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    PER NECES
                  </td>
                  <td className="border-l-1 border-t-1 p-6 bg-navy text-white text-center">
                    VAC
                  </td>
                  <td className="border-x-1 border-t-1 p-6 bg-navy text-white text-center">
                    AS OF
                  </td>
                </tr>
                <tr className="border-b-2">
                  <td className="border-l-2 p-6 text-center" colSpan={2}></td>
                  <td className="border-l-2 p-6 text-center">10</td>
                  <td className="border-l-2 p-6 text-center">10</td>
                  <td className="border-l-2 p-6 text-center">10</td>
                  <td className="border-l-2 p-6 text-center">10</td>
                  <td className="border-x-2 p-6 text-center">10</td>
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
                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">NML</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">8500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">BILN</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">DOCT</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">MAST</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="border-l-2 p-6 text-center">CASH</td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-l-2 p-6 text-center"></td>
                    <td className="border-x-2 p-6 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">TOTAL</td>
                    <td className="p-6 border-l-2 text-center"></td>
                    <td className="p-6 border-l-2 text-center"></td>
                    <td className="p-6 border-l-2 text-center"></td>
                    <td className="p-6 border-x-2 text-center">8500</td>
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
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">FEDERAL TAX</td>
                    <td className="p-6 border-l-2 text-center">500</td>
                    <td className="p-6 border-x-2 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">ADD'L FEDERAL INCOME TAX</td>
                    <td className="p-6 border-l-2 text-center">500</td>
                    <td className="p-6 border-x-2 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">STATE TAX</td>
                    <td className="p-6 border-l-2 text-center">500</td>
                    <td className="p-6 border-x-2 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">MEDICARE TAX</td>
                    <td className="p-6 border-l-2 text-center">500</td>
                    <td className="p-6 border-x-2 text-center">500</td>
                  </tr>
                  <tr className="border-b-2">
                    <td className="p-6 border-l-2 text-center">TOTAL</td>
                    <td className="p-6 border-l-2 text-center">5200</td>
                    <td className="p-6 border-x-2 text-center">5400</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Print View */}
          <div
            ref={componentRef}
            className="mx-12 md:mx-24 hidden print:block"
          ></div>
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
