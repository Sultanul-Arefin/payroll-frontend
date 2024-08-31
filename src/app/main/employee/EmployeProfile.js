import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Loader from "src/components/Loader";
import { toast } from "react-toastify";

export default function EmployeProfile() {
  const id = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [employee, setEmployee] = useState({});
  const {
    assign_to_name,
    company_id,
    department_name,
    designation_name,
    email,
    name,
    user_details,
  } = employee;
  //get employee data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${process.env.REACT_APP_API_ROOT}/user/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setEmployee(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <Paper className="p-24 m-24">
      {loading ? (
        <Loader />
      ) : (
        <>
          <div>
            <Typography variant="h6" className="font-semibold mb-16">
              Personal Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <p>
                <span className="font-semibold">Name:</span>
                {name}
              </p>
              <p>
                <span className="font-semibold">Date of Birth:</span>
                {user_details?.date_of_birth}
              </p>
              <p>
                <span className="font-semibold">Gender:</span>
              </p>
              <p>
                <span className="font-semibold">Phone:</span>
                {user_details?.user_phone}
              </p>
              <p>
                <span className="font-semibold">Area:</span>
                {user_details?.user_area}
              </p>
              <p>
                <span className="font-semibold">City:</span>
                {user_details?.user_city}
              </p>
              <p>
                <span className="font-semibold">Zip Code:</span>
                {user_details?.zip_code}
              </p>
              <p>
                <span className="font-semibold">Country Id:</span>
                {user_details?.country_id}
              </p>
              <p>
                <span className="font-semibold">Passport No:</span>
                {user_details?.passport}
              </p>
              <p>
                <span className="font-semibold">NID No:</span>
                {user_details?.nid}
              </p>
              <p>
                <span className="font-semibold">TIN No:</span>
                {user_details?.tin}
              </p>
            </div>
          </div>
          <div>
            <Typography variant="h6" className="font-semibold my-16">
              Company Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <p>
                <span className="font-semibold">Compnay Id:</span>
                {company_id}
              </p>
              <p>
                <span className="font-semibold">Department:</span>
                {department_name}
              </p>
              <p>
                <span className="font-semibold">Designation:</span>
                {designation_name}
              </p>
              <p>
                <span className="font-semibold">Assign To:</span>
                {assign_to_name}
              </p>
              <p>
                <span className="font-semibold">Joining Date:</span>
                {user_details?.joining_date}
              </p>
            </div>
          </div>
          <div>
            <Typography variant="h6" className="font-semibold my-16">
              Account Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <p>
                <span className="font-semibold">Email:</span>
                {email}
              </p>
              <p>
                <span className="font-semibold">Payment type:</span>
                {/* {user_details?.payment_type} */} Monthly
              </p>
            </div>
          </div>
          <div>
            <Typography variant="h6" className="font-semibold my-16">
              Bank Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <p>
                <span className="font-semibold">Bank Name:</span>
                {user_details?.bank_name}
              </p>
              <p>
                <span className="font-semibold">Swift Code:</span>
                {user_details?.bank_bic_or_swift_code}
              </p>
              <p>
                <span className="font-semibold">Account No:</span>
                {user_details?.bank_iban_or_account_no}
              </p>
            </div>
          </div>
        </>
      )}
    </Paper>
  );
}
