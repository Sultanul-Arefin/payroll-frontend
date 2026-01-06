import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  InputLabel,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";


export default function CreateSocialReport() {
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
  // manage help docs dialog
        const [openDocs, setOpenDocs] = React.useState(false);
        
        const handleClickOpenDocs = (d) => {
            setOpenDocs(true);
        };
        
        const handleCloseDocs = () => {
            setOpenDocs(false);
        };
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
      `${process.env.REACT_APP_API_ROOT}/create-digital-social-report`,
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
    }
    else if (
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
          
          <div className="flex items-center justify-between mb-16">
                      <h2 className="text-xl font-semibold text-navy">
                        {t("GovernmentDeduction")}
                      </h2>
                      <Button
                        component={Link}
                        variant="contained"
                        onClick={handleClickOpenDocs}
                      >
                        <QuestionMarkIcon color="error" />
                      </Button>
                    </div>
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
                    label={t("SocialReportingLink")}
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
                      label={t("SocialReportingLink")}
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
              to={`/preview_social_report`}
              onClick={() => {
                localStorage.setItem("TAX_DATA", JSON.stringify(taxData));
              }}
            >
              {t("Preview")}
            </Button>

            {/* Help Document Dialog: Social Reports */}
            <Dialog
              open={openDocs}
              onClose={handleCloseDocs}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
              maxWidth="md"
              fullWidth
            >
              <DialogTitle id="alert-dialog-title">
                Create Social Report
              </DialogTitle>

              <DialogContent>
                <DialogContentText id="alert-dialog-description" className="space-y-4">
                  <p>
                    <strong>Purpose:</strong><br />
                    To allow administrators to generate and manage government deduction and contribution
                    reports for employees or clients. This section ensures compliance by tracking staff
                    and company contributions and submitting them to the appropriate government department
                    through secure communication channels.
                  </p>

                  <p className="font-semibold mt-4">Procedure:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Step 1:</strong> Go to <strong>Digital Social Report → Create Social Report</strong>.
                    </li>
                    <li>
                      <strong>Step 2:</strong> Click on the <strong>Government Deduction and Contribution Report</strong> tab.
                    </li>
                    <li>
                      <strong>Step 3:</strong> Fill in the required basic information:
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li><strong>Name:</strong> Enter the client or employee name.</li>
                        <li><strong>Address:</strong> Provide the complete address.</li>
                        <li><strong>Employee Government No:</strong> Enter the government-issued identification number.</li>
                        <li><strong>Bank Name:</strong> Enter the name of the bank.</li>
                        <li><strong>BIC/Swift Code:</strong> Provide the bank’s international identification code.</li>
                        <li><strong>IBAN/Account No:</strong> Enter the IBAN or bank account number.</li>
                      </ul>
                    </li>
                    <li>
                      <strong>Step 4:</strong> From the dropdown lists, select the <strong>Period</strong> and <strong>Year</strong> for which you want to generate the report.
                    </li>
                    <li>
                      <strong>Step 5:</strong> Under <strong>Email Options</strong>, choose one of the following methods:
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li><strong>Government Email Address</strong> – send the report directly to the official government email.</li>
                        <li><strong>Social Reporting FTP Link</strong> – upload through the provided FTP credentials.</li>
                        <li><strong>DSN Link</strong> – transmit data through a DSN connection.</li>
                      </ul>
                    </li>
                    <li>
                      <strong>Step 6:</strong> If you selected Government Email Address, enter the correct government email in the input box below.
                    </li>
                    <li>
                      <strong>Step 7:</strong> If you selected Social Reporting FTP Link, fill in:
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>Social Reporting FTP Link</li>
                        <li>FTP Username</li>
                        <li>FTP Password</li>
                      </ul>
                    </li>
                    <li>
                      <strong>Step 8:</strong> If you selected DSN Link, fill in:
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>DSN FTP Link</li>
                        <li>DSN Username</li>
                        <li>DSN Password</li>
                      </ul>
                    </li>
                    <li>
                      <strong>Step 9:</strong> Click <strong>Preview</strong> to view the report summary before submission.
                    </li>
                    <li>
                      <strong>Step 10:</strong> Review all the data carefully.
                    </li>
                    <li>
                      <strong>Step 11:</strong> Once verified, submit or export the report according to your selected communication method.
                    </li>
                  </ul>
                </DialogContentText>
              </DialogContent>

              <DialogActions>
                <Button onClick={handleCloseDocs} variant="outlined">
                  Close
                </Button>
              </DialogActions>
            </Dialog>
          </div>
        </Paper>
      )}
    </>
  );
}
