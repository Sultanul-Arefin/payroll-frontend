import {
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function PayslipSetup() {
  const { id } = useParams();
  const { t } = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const payslipUser = JSON.parse(localStorage.getItem("payslipUser"));
  const [items, setItems] = useState([]);
  const [calculations, setCalculations] = useState([]);
  const [calculationsTotal, setCalculationsTotal] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // get items data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/employee-salary-items?employee_id=${id}&from_date=${payslipUser.from_date}&to_date=${payslipUser.to_date}&payment_date=${payslipUser.payment_date}&working_hours=${payslipUser.working_hours}&maternity_leave=${payslipUser.maternity_leave}&sick_leave=${payslipUser.sick_leave}&absent=${payslipUser.absent}&overtime=${payslipUser.overtime}&double_overtime=${payslipUser.double_overtime}&bonus=${payslipUser.bonus}&annual_leave=${payslipUser.annual_leave}&recuperated_hours=${payslipUser.recuperated_hours}&unpaid_sick_leave=${payslipUser.unpaid_sick_leave}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setItems(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  // get calculations data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/employee-salary-items-calculation?employee_id=${id}&from_date=${payslipUser.from_date}&to_date=${payslipUser.to_date}&payment_date=${payslipUser.payment_date}&working_hours=${payslipUser.working_hours}&maternity_leave=${payslipUser.maternity_leave}&sick_leave=${payslipUser.sick_leave}&absent=${payslipUser.absent}&overtime=${payslipUser.overtime}&double_overtime=${payslipUser.double_overtime}&bonus=${payslipUser.bonus}&annual_leave=${payslipUser.annual_leave}&recuperated_hours=${payslipUser.recuperated_hours}&unpaid_sick_leave=${payslipUser.unpaid_sick_leave}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setCalculations(jsonData.data);
          setCalculationsTotal(jsonData.meta);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  //handle Run Payslip
  const handleRunPayslip = () => {
    fetch(`${process.env.REACT_APP_API_ROOT}/run-payslip`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payslipUser),
    })
      .then((res) => res.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          localStorage.removeItem("payslipUser");
          navigate(`/payroll/payslip`);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            console.error(jsonResponse.message);
          }
        }
      });
  };
  return (
    <div className="p-24 min-h-screen">
      <div className="flex justify-between">
        <p className="text-3xl font-bold text-center">{t("PayslipSetup")}</p>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleRunPayslip}
        >
          {t("RunPayslip")}
        </Button>
      </div>
      <div className="md:flex gap-16">
        <div className="mt-20 md:w-1/2">
          <p className="text-xl font-semibold">{t("PayItems")}</p>
          {loading ? (
            <Loader />
          ) : (
            <TableContainer component={Paper} className="mt-20">
              <Table aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="font-semibold text-white">
                      {t("Name")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Hours/Days")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Rate")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Amount")}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((item, i) => (
                    <TableRow
                      key={i}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {item.name}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {item.hours_days}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {item.rate}
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {item.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          <ul className="list-decimal text-red p-12 font-semibold">
            <li>{t("PayslipNote1")}</li>
            <li>{t("PayslipNote2")}</li>
            <li>{t("PayslipNote3")}</li>
          </ul>
        </div>

        <div className="mt-20 md:w-1/2">
          <p className="text-xl font-semibold">{t("PayCalculation")}</p>

          {loading ? (
            <Loader />
          ) : (
            <Paper className="mt-20 flex flex-col gap-6 p-16">
              <div className="flex justify-between">
                <p>{calculations[0]?.category_name}</p>
                <p>{calculations[0]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p>{calculations[1]?.category_name}</p>
                <p>{calculations[1]?.amount}</p>
              </div>
              
              {calculationsTotal?.category_one_other_values?.bonus !== null && (
                <div className="flex justify-between">
                  <p>{t("Bonus.lan")}</p>
                  <p>{calculationsTotal?.category_one_other_values?.bonus}</p>
                </div>
              )}

              {calculationsTotal?.category_one_other_values?.overtime !== null && (
                <div className="flex justify-between">
                  <p>{t("Overtime.lan")}</p>
                  <p>{calculationsTotal?.category_one_other_values?.overtime}</p>
                </div>
              )}

              {calculationsTotal?.category_one_other_values?.double_overtime !== null && (
                <div className="flex justify-between">
                  <p>{t("DoubleOvertime.lan")}</p>
                  <p>{calculationsTotal?.category_one_other_values?.double_overtime}</p>
                </div>
              )}
              
              <div className="flex justify-between">
                <p className="font-semibold">{t("TotalPay")}</p>
                <p className="font-semibold">{calculationsTotal?.total_pay}</p>
              </div>
              <Divider className="my-8" />
              <div className="flex justify-between">
                <p>{calculations[2]?.category_name}</p>
                <p>{calculations[2]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">
                  {t("TotalPayTaxableAllowances")}
                </p>
                <p className="font-semibold">
                  {calculationsTotal?.gross_pay_before_tax}
                </p>
              </div>
              <Divider className="my-8" />
              <p className="font-semibold">{t("TaxDeductions")}</p>
              <div className="flex justify-between">
                <p>{calculations[4]?.category_name}</p>
                <p>{calculations[4]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p>
                  <span className="font-semibold">{t("Less")}</span>{" "}
                  {calculations[5]?.category_name}
                </p>
                <p>{calculations[5]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">{t("GrossPayAfterTaxes")}</p>
                <p>{calculationsTotal?.gross_pay_after_tax}</p>
              </div>
              <div className="flex justify-between">
                <p>
                  <span className="font-semibold">{t("Plus")}</span>{" "}
                  {calculations[3]?.category_name}
                </p>
                <p>{calculations[3]?.amount}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">{t("PayDueBeforeDeductions")}</p>
                <p>
                  <p>{calculationsTotal?.pay_due_before_deduction}</p>
                </p>
              </div>
              <Divider className="my-8" />
              <p className="font-semibold">{t("Deductions")}</p>
              <div className="flex justify-between">
                <p>{t("TotalEmployeeGovernmentDeduction")}</p>
                <p>{calculations[6]?.amount?.employee_government_deduction}</p>
              </div>
              <div className="flex justify-between">
                <p>{t("TotalOtherComplimentaryDeduction")}</p>
                <p>{calculations[6]?.amount?.other_complimentary_deduction}</p>
              </div>
              <div className="flex justify-between">
                <p>{t("TotalEmployeeDeduction")}</p>
                <p>{calculations[6]?.amount?.employee_deduction}</p>
              </div>
              <Divider className="my-8" />
              <div className="flex justify-between">
                <p className="font-semibold">{t("NetPay")}</p>
                <p className="font-semibold">{calculationsTotal?.net_pay}</p>
              </div>
              <Divider className="my-8" />
              <div className="flex justify-between">
                <p className="font-semibold">
                {t("TotalCompanyGovernmentContribution")}
                </p>
                <p className="font-semibold">
                  {calculations[7]?.amount?.company_other_complimentary_contribution}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">
                {t("TotalCompanyOtherComplimentaryContribution")}
                </p>
                <p className="font-semibold">
                  {
                    calculations[7]?.amount
                      ?.company_government_contribution
                  }
                </p>
              </div>
              <div className="flex justify-between">
                <p className="font-semibold">{t("TotalCompanyContribution")}</p>
                <p className="font-semibold">
                  {calculations[7]?.amount?.company_contribution}
                </p>
              </div>
            </Paper>
          )}
        </div>
      </div>
    </div>
  );
}
