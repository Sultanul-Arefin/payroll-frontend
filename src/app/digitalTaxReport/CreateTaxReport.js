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
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import { useTranslation } from "react-i18next";

export default function CreateTaxReport() {
  const { t } = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const [company, setCompany] = useState({});
  const [data, setData] = useState([]);
  const [taxData, setTaxData] = useState({});
  const [month, setMonth] = useState("");
  const [email, setEmail] = useState("");
  const [host, setHost] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  //manage radio
  const [is_mailable, set_is_mailable] = useState(1);

  const handleChange = (event) => {
    set_is_mailable(event.target.value);
  };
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
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, index) => currentYear - index);

  //get company data
  useEffect(() => {
    localStorage.removeItem("TAX_DATA");
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/company`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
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
    formdata.append("is_mailable", is_mailable);
    if (is_mailable == 1) {
      formdata.append("email", email);
    } else if (is_mailable == 0) {
      formdata.append("ftp_host", host);
      formdata.append("ftp_username", userName);
      formdata.append("ftp_password", password);
    }else if (is_mailable == 2) {
      formdata.append("dsn_link", host);
      formdata.append("dsn_username", userName);
      formdata.append("dsn_password", password);
    }
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/create-digital-tax-report`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setData(jsonResponse?.data?.result);
          setTaxData(jsonResponse?.data?.tax_data);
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
    if (is_mailable == 1 && month && year && email) {
      handleGetData();
    } else if (
      is_mailable == 0 &&
      month &&
      year &&
      host &&
      userName &&
      password
    ) {
      handleGetData();
    }else if (
      is_mailable == 2 &&
      month &&
      year &&
      host &&
      userName &&
      password
    ) {
      handleGetData();
    }
  }, [month, year, email, host, userName, password]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <Paper className="m-24 p-24">
          <h2 className="text-xl font-semibold text-navy">{t("CreateTax")}</h2>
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

              <FormControl>
                <FormLabel id="demo-radio-buttons-group-label">
                  {t("EmailOpions")}
                </FormLabel>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  value={is_mailable}
                  name="radio-buttons-group"
                  onChange={handleChange}
                >
                  <FormControlLabel
                    value={1}
                    control={<Radio />}
                    label={t("GovernmentEmailAddress")}
                  />
                  <FormControlLabel
                    value={0}
                    control={<Radio />}
                    label={t("TaxReportingLink")}
                  />
                  <FormControlLabel
                    value={2}
                    control={<Radio />}
                    label={t("DSNLink")}
                  />
                </RadioGroup>

                {is_mailable == 1 && (
                  <>
                    <TextField
                      label={t("GovernmentEmailAddress")}
                      variant="outlined"
                      onBlur={(e) => setEmail(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                  </>
                )}

                {is_mailable == 0 && (
                  <>
                    <TextField
                      label={t("TaxReportingLink")}
                      variant="outlined"
                      onBlur={(e) => setHost(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                    <TextField
                      label={t("LinkName")}
                      variant="outlined"
                      onBlur={(e) => setUserName(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                    <TextField
                      label={t("LinkPassword")}
                      variant="outlined"
                      onBlur={(e) => setPassword(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                  </>
                )}

                {is_mailable == 2 && (
                  <>
                    <TextField
                      label={t("DSNLink")}
                      variant="outlined"
                      onBlur={(e) => setHost(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                    <TextField
                      label={t("DSNUserName")}
                      variant="outlined"
                      onBlur={(e) => setUserName(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                    <TextField
                      label={t("DSNPassword")}
                      variant="outlined"
                      onBlur={(e) => setPassword(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                  </>
                )}

                <p className="font-semibold text-navy text-sm ml-5 mt-5">
                  {t("ClickOutsideToSearch")}
                </p>
              </FormControl>

              {/* <div>
                <TextField
                  fullWidth
                  label="Tax reporting link /government email address"
                  onBlur={(e) => setEmail(e.target.value)}
                />
                <p className="font-semibold text-navy text-sm ml-5 mt-5">
                  Click outside to search
                </p>
              </div> */}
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
                    {t("TaxNo")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("Month")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("Year")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("GrossPay")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("IncomeTax")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("OtherTax")}
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    {t("TotalPaid")}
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
                      {row?.tax_no}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.month}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.year}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.gross_pay_before_tax}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.income_tax}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.other_tax}
                    </td>
                    <td className="p-12 whitespace-nowrap text-gray-900">
                      {row?.total_paid}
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
              to={`/preview_tax_report`}
              onClick={() => {
                localStorage.setItem("TAX_DATA", JSON.stringify(taxData));
              }}
            >
              {t("Preview")}
            </Button>
          </div>
        </Paper>
      )}
    </>
  );
}
