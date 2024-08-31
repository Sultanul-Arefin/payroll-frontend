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

export default function CreateTaxReport() {
  const accessToken = localStorage.getItem("accessToken");
  const [company, setCompany] = useState({});
  const [data, setData] = useState([]);
  const [month, setMonth] = useState("");
  const [email, setEmail] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  //manage radio
  const [selectedValue, setSelectedValue] = useState("govt");

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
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
    fetch(`${process.env.REACT_APP_API_ROOT}/create-digital-tax-report`, requestOptions)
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
            Dedicated Digital Payroll Reporting per Country/Client
          </h2>
          <form className="mt-16">
            <div className="grid md:grid-cols-2 gap-12">
              <TextField
                fullWidth
                label="Company Name"
                value={company?.company_name}
              />
              <TextField
                fullWidth
                label="Address"
                value={company?.company_address}
              />
              <TextField
                fullWidth
                label="Employee Government No"
                value={company?.government_employee_no}
              />
              <TextField
                fullWidth
                label="Bank Name"
                value={company?.bank_name}
              />
              <TextField
                fullWidth
                label="BIC/Swift Code"
                value={company?.bank_bic_or_swift_code}
              />
              <TextField
                fullWidth
                label="IBAN/Account No"
                value={company?.bank_iban_or_account_no}
              />
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">
                  Select Period
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={month}
                  label="Select Period"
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
                  Select Year
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={year}
                  label="Select Year"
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
                  Email Options
                </FormLabel>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  value={selectedValue}
                  name="radio-buttons-group"
                  onChange={handleChange}
                >
                  <FormControlLabel
                    value="govt"
                    control={<Radio />}
                    label="Government email address"
                  />
                  <FormControlLabel
                    value="tax"
                    control={<Radio />}
                    label="Tax reporting link"
                  />
                </RadioGroup>

                {selectedValue === "tax" && (
                  <>
                    <TextField
                      label="Tax reporting link"
                      variant="outlined"
                      margin="normal"
                      fullWidth
                    />
                    <TextField
                      label="Link Password(Optional)"
                      variant="outlined"
                      margin="normal"
                      fullWidth
                    />
                  </>
                )}

                {selectedValue === "govt" && (
                  <>
                    <TextField
                      label="Government email address"
                      variant="outlined"
                      onBlur={(e) => setEmail(e.target.value)}
                      margin="normal"
                      fullWidth
                    />
                  </>
                )}

                <p className="font-semibold text-navy text-sm ml-5 mt-5">
                  Click outside to search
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
            <Button
              variant="contained"
              color="secondary"
              className="mt-24"
              component={Link}
              disabled={data?.length === 0}
              to={`/preview_tax_report/${month}/${year}/${email}`} // replace with your route
            >
              Preview
            </Button>
          </div>
        </Paper>
      )}
    </>
  );
}
