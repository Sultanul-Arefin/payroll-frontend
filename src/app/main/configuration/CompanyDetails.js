import Loader from "../../../components/Loader";
import React, { useEffect, useState } from "react";
import logo from "../../../images/company_logo.jpg";
import { Link, useNavigate } from "react-router-dom";
import { Button, Typography } from "@mui/material";
import TextField from "@mui/material/TextField";

export default function CompanyDetails() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    company_logo,
    company_name,
    company_email,
    company_phone,
    company_address,
    company_registration_no,
    company_website,
    contact_person_email,
    contact_person_name,
    contact_person_phone,
    bank_name,
    bank_iban_or_account_no,
    bank_bic_or_swift_code,
    created_at,
    fiscal_year_from,
    fiscal_year_to,
    government_employee_no,
  } = data;
  //get company data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch("https://tellpe.com/api/v1/company", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        
        const jsonData = await response.json();
        setData(jsonData.data);
      } catch (error) {
        navigate("/sign-in");
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <div className="p-24">
      {loading ? (
        <Loader />
      ) : (
        <div className="p-24 rounded-lg bg-white">
          <div className="flex items-center justify-between">
            {company_logo ? (
              <img
                src={company_logo}
                alt="company_logo"
                className="h-[100px] w-[100px] rounded-full"
              />
            ) : (
              <img
                src={logo}
                alt="company_logo_default"
                className="h-[100px] w-[100px] rounded-full"
              />
            )}

            <Link to="/company/update">
              <Button variant="contained" color="secondary">
                Update Company
              </Button>
            </Link>
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            Company Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Company Name"
              defaultValue={company_name}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Company Email"
              defaultValue={company_email}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Company Phone"
              defaultValue={company_phone}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Company Address"
              defaultValue={company_address}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Company Registration Number"
              defaultValue={company_registration_no}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Company Website"
              defaultValue={company_website}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Government Employee Number"
              defaultValue={government_employee_no}
              InputProps={{
                readOnly: true,
              }}
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            Bank Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Bank Name"
              defaultValue={bank_name}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Bank Account Number"
              defaultValue={bank_iban_or_account_no}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Bank Swift Code"
              defaultValue={bank_bic_or_swift_code}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Created At"
              defaultValue={created_at}
              InputProps={{
                readOnly: true,
              }}
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            User Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Fiscal From"
              defaultValue={fiscal_year_from}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Fiscal To"
              defaultValue={fiscal_year_to}
              InputProps={{
                readOnly: true,
              }}
            />
          </div>

          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Contact Person Name"
              defaultValue={contact_person_name}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Contact Person Email"
              defaultValue={contact_person_email}
              InputProps={{
                readOnly: true,
              }}
            />
            <TextField
              required
              className="w-full"
              id="outlined-required"
              label="Contact Person Phone"
              defaultValue={contact_person_phone}
              InputProps={{
                readOnly: true,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
