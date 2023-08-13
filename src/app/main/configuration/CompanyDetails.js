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
            <p>
              <span className="font-semibold">Name:</span>
              <br /> {company_name}
            </p>
            <p>
              <span className="font-semibold">Email:</span>
              <br /> {company_email}
            </p>
            <p>
              <span className="font-semibold">Phone:</span>
              <br /> {company_phone}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {company_address}
            </p>
            <p>
              <span className="font-semibold">Registration No:</span>
              <br /> {company_registration_no}
            </p>
            <p>
              <span className="font-semibold">Company Website:</span>
              <br /> {company_website}
            </p>
            <p>
              <span className="font-semibold">Government Employee No:</span>
              <br /> {government_employee_no}
            </p>
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            Bank Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <p>
              <span className="font-semibold">Name:</span>
              <br /> {bank_name}
            </p>
            <p>
              <span className="font-semibold">Account No:</span>
              <br /> {bank_iban_or_account_no}
            </p>
            <p>
              <span className="font-semibold">Swift Code:</span>
              <br /> {bank_bic_or_swift_code}
            </p>
            <p>
              <span className="font-semibold">Created at:</span>
              <br /> {created_at}
            </p>
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            User Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
          <p>
              <span className="font-semibold">Fiscal From:</span>
              <br /> {fiscal_year_from}
            </p>
            <p>
              <span className="font-semibold">Fiscal To:</span>
              <br /> {fiscal_year_to}
            </p>
            <p>
              <span className="font-semibold">Contact Person Name:</span>
              <br /> {contact_person_name}
            </p>
            <p>
              <span className="font-semibold">Contact Person Email:</span>
              <br /> {contact_person_email}
            </p>
            <p>
              <span className="font-semibold">Contact Person Phone:</span>
              <br /> {contact_person_phone}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
