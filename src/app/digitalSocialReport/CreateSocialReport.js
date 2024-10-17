import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function CreateSocialReport() {
  const {t} = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const [company, setCompany] = useState({});
  const [data, setData] = useState([]);
  const [month, setMonth] = useState("");
  const [email, setEmail] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const years = ["2020", "2021", "2022", "2023", "2024"];
  //get company data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${process.env.REACT_APP_API_ROOT}/company`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          toast.error(jsonData.message);
          return;
        }
        // if (response.status === 403) {
        //   navigate("/company/details");
        //   toast.error(jsonData.message);
        //   return;
        // }
        // if (response.status === 409) {
        //   navigate("/company/company_payslip_settings");
        //   toast.error(jsonData.message);
        //   return;
        // }
        setCompany(jsonData.data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  //get data
  const handleGetData = () => {
    const formdata = new FormData();
    formdata.append("month", month);
    formdata.append("year", year);
    formdata.append("email", email);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/create-digital-social-report`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setData(jsonResponse?.data?.result);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    if (month && year && email) {
      handleGetData();
    }
  }, [month, year, email]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <Paper className="m-24 p-24">
          <h2 className="text-xl font-semibold text-navy">
            {t("GovernmentDeduction")}
          </h2>
          <form className="mt-16">
            <div className="grid md:grid-cols-2 gap-12">
              <TextField
                fullWidth
                label={t("CompanyName")}
                value={company?.company_name}
              />
              <TextField
                fullWidth
                label={t("Address")}
                value={company?.company_address}
              />
              <TextField
                fullWidth
                label={t("EmployeeGovernmentNo")}
                value={company?.government_employee_no}
              />
              <TextField
                fullWidth
                label={t("BankName")}
                value={company?.bank_name}
              />
              <TextField
                fullWidth
                label={t("BIC/SwiftCode")}
                value={company?.bank_bic_or_swift_code}
              />
              <TextField
                fullWidth
                label={t("IBAN/AccountNo")}
                value={company?.bank_iban_or_account_no}
              />
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">
                  {t("SelectPeriod")}
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={month}
                  label={t("SelectPeriod")}
                  onChange={(e) => setMonth(e.target.value)}
                >
                  {months.map((m) => (
                    <MenuItem value={m} key={m}>
                      {m}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">
                  {t("SelectYear")}
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={year}
                  label={t("SelectYear")}
                  onChange={(e) => setYear(e.target.value)}
                >
                  {years.map((y) => (
                    <MenuItem key={y} value={y}>
                      {y}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <div>
                <TextField
                  fullWidth
                  label={t("TaxReportingLink")}
                  onBlur={(e) => setEmail(e.target.value)}
                />
                <p className="font-semibold text-navy text-sm ml-5 mt-5">
                  {t("ClickOutsideToSearch")}
                </p>
              </div>
            </div>
          </form>
          <div className="overflow-x-auto mt-24">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("Name")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("Details")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("StaffContribution")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("CompanyContribution")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("CombinedContribution")}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data?.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-100">
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.employee_name}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.details}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.staff_contribution}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.company_contribution}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.combined_contribution}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Button
              variant="contained"
              color="secondary"
              className="mt-24"
              component={Link}
              disabled={data?.length === 0}
              to={`/preview_social_report/${month}/${year}/${email}`} // replace with your route
            >
              {t("Preview")}
            </Button>
          </div>
        </Paper>
      )}
    </>
  );
}
