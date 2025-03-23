import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function PreviewTaxReport() {
  const accessToken = localStorage.getItem("accessToken");
  const taxData = localStorage.getItem("TAX_DATA");
  const parsedTaxData = JSON.parse(taxData);
  const [company, setCompany] = useState({});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reportType, setReportType] = useState(
    parsedTaxData.is_mailable == 2 ? "xml" : "pdf"
  );
  const [dataLoading, setDataLoading] = useState(false);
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
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, index) => currentYear - index);

  //get company company
  useEffect(() => {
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
    setDataLoading(true);
    const formdata = new FormData();
    formdata.append("month", parsedTaxData.month);
    formdata.append("year", parsedTaxData.year);
    formdata.append("is_mailable", parsedTaxData.is_mailable);
    if (parsedTaxData.is_mailable == 1) {
      formdata.append("email", parsedTaxData.email);
    } else if (parsedTaxData.is_mailable == 0) {
      formdata.append("ftp_host", parsedTaxData.ftp_data.dsn_host);
      formdata.append("ftp_username", parsedTaxData.ftp_data.userName);
      formdata.append("ftp_password", parsedTaxData.ftp_data.password);
    } else if (parsedTaxData.is_mailable == 2) {
      formdata.append("dsn_link", parsedTaxData.dsn_data.dsn_link);
      formdata.append("dsn_username", parsedTaxData.dsn_data.userName);
      formdata.append("dsn_password", parsedTaxData.dsn_data.password);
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
          setData(jsonResponse?.data?.result);
          setDataLoading(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setDataLoading(false);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    if (parsedTaxData.month && parsedTaxData.year && parsedTaxData.email) {
      handleGetData();
    } else if (
      parsedTaxData.is_mailable == 0 &&
      parsedTaxData.month &&
      parsedTaxData.year &&
      parsedTaxData.ftp_data?.ftp_host &&
      parsedTaxData.ftp_data?.ftp_username &&
      parsedTaxData.ftp_data?.ftp_password
    ) {
      handleGetData();
    } else if (
      parsedTaxData.is_mailable == 2 &&
      parsedTaxData.month &&
      parsedTaxData.year &&
      parsedTaxData.dsn_data?.dsn_link &&
      parsedTaxData.dsn_data?.dsn_username &&
      parsedTaxData.dsn_data?.dsn_password
    ) {
      handleGetData();
    }
  }, [
    parsedTaxData.month,
    parsedTaxData.year,
    parsedTaxData.email,
    parsedTaxData.ftp_data?.ftp_host,
    parsedTaxData.dsn_data?.dsn_link,
    parsedTaxData.ftp_data?.ftp_username,
    parsedTaxData.dsn_data?.dsn_username,
    parsedTaxData.ftp_data?.ftp_password,
    parsedTaxData.dsn_data?.dsn_password,
  ]);

  //send email
  const handleSendEmail = () => {
    setDataLoading(true);
    const formdata = new FormData();
    formdata.append("month", parsedTaxData.month);
    formdata.append("year", parsedTaxData.year);
    formdata.append("is_mailable", parsedTaxData.is_mailable);
    formdata.append("report_type", reportType);
    if (parsedTaxData.is_mailable == 1) {
      formdata.append("email", parsedTaxData.email);
    } else if (parsedTaxData.is_mailable == 0) {
      formdata.append("ftp_host", parsedTaxData.ftp_data?.ftp_host);
      formdata.append("ftp_username", parsedTaxData.ftp_data?.ftp_username);
      formdata.append("ftp_password", parsedTaxData.ftp_data?.ftp_password);
    }
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/send-digital-tax-report`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          navigate("/create_tax_report");
          setDataLoading(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setDataLoading(false);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <Paper className="m-24 p-24">
          <h2 className="text-xl font-semibold text-navy">
            Monthly Tax Report(Details)
          </h2>
          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <p>
              <span className="font-semibold">Year:</span> {parsedTaxData.year}
            </p>
            <p>
              <span className="font-semibold">Month:</span>{" "}
              {parsedTaxData.month}
            </p>
            <p>
              <span className="font-semibold">Company Name:</span>{" "}
              {company?.company_name}
            </p>
            <p>
              <span className="font-semibold">Company Address:</span>{" "}
              {company?.company_address}
            </p>
            <p>
              <span className="font-semibold">Employee Government No:</span>{" "}
              {company?.government_employee_no}
            </p>
            <p>
              <span className="font-semibold">Bank Name:</span>{" "}
              {company?.bank_name}
            </p>
            <p>
              <span className="font-semibold">BIC/Swift Code:</span>{" "}
              {company?.bank_bic_or_swift_code}
            </p>
            <p>
              <span className="font-semibold">IBAN/Account No:</span>{" "}
              {company?.bank_iban_or_account_no}
            </p>
          </div>
          <div className="overflow-x-auto mt-24">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Name
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Tax No
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Month
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Year
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Gross Pay
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Income Tax
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Other Tax
                  </th>
                  <th className="p-12 text-left font-medium text-navy uppercase tracking-wider">
                    Total Paid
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
            <div className="mt-24 flex gap-8 justify-center">
              <Box sx={{ minWidth: 160 }}>
                {parsedTaxData.is_mailable == 2 ? (
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">
                      Document Type
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={reportType}
                      label="Document Type"
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <MenuItem value={"xml"}>XML</MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">
                      Document Type
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={reportType}
                      label="Document Type"
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <MenuItem value={"pdf"}>PDF</MenuItem>
                      <MenuItem value={"docx"}>DOCX</MenuItem>
                      <MenuItem value={"txt"}>TXT</MenuItem>
                      <MenuItem value={"xml"}>XML</MenuItem>
                    </Select>
                  </FormControl>
                )}
              </Box>
              {parsedTaxData.is_mailable == 1 && (
                <Button
                  onClick={handleSendEmail}
                  disabled={dataLoading}
                  size="small"
                  variant="contained"
                  color="warning"
                >
                  Send Email
                </Button>
              )}
              {parsedTaxData.is_mailable == 0 && (
                <Button
                  onClick={handleSendEmail}
                  disabled={dataLoading}
                  size="small"
                  variant="contained"
                  color="warning"
                >
                  Send To FTP
                </Button>
              )}

              <Button size="small" variant="contained" color="success">
                Print
              </Button>
            </div>
          </div>
        </Paper>
      )}
    </>
  );
}
