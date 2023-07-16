import Loader from "../../../components/Loader";
import { Button, Typography } from "@mui/material";
import { TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";

export default function UpdateCompany() {
  const [updatedCompanyLogo, setUpdatedCompanyLogo] = useState(null);
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    id,
    company_name,
    company_logo,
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
    government_employee_no,
    fiscal_year_from,
    fiscal_year_to,
  } = data;

  //get company details information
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
        const jsonData = await response.json();
        setData(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //update company function
  const handleUpdateCompany = (e) => {
    e.preventDefault();
    const form = e.target;
    const company_name = form.company_name.value;
    const company_email = form.company_email.value;
    const company_phone = form.company_phone.value;
    const company_address = form.company_address.value;
    const company_registration_no = form.company_registration_no.value;
    const company_website = form.company_website.value;
    const government_employee_no = form.government_employee_no.value;
    const bank_name = form.bank_name.value;
    const bank_iban_or_account_no = form.bank_iban_or_account_no.value;
    const bank_bic_or_swift_code = form.bank_bic_or_swift_code.value;
    const contact_person_name = form.contact_person_name.value;
    const contact_person_email = form.contact_person_email.value;
    const contact_person_phone = form.contact_person_phone.value;
    const fiscal_year_from = form.fiscal_year_from.value;
    const fiscal_year_to = form.fiscal_year_to.value;

    //company_logo update
    const formdata = new FormData();
    formdata.append("company_logo", updatedCompanyLogo);
    formdata.append("company_name", company_name);
    formdata.append("company_email", company_email);
    formdata.append("company_phone", company_phone);
    formdata.append("company_address", company_address);
    formdata.append("company_registration_no", company_registration_no);
    formdata.append("company_website", company_website);
    formdata.append("government_employee_no", government_employee_no);
    formdata.append("bank_name", bank_name);
    formdata.append("bank_iban_or_account_no", bank_iban_or_account_no);
    formdata.append("bank_bic_or_swift_code", bank_bic_or_swift_code);
    formdata.append("contact_person_name", contact_person_name);
    formdata.append("contact_person_email", contact_person_email);
    formdata.append("contact_person_phone", contact_person_phone);
    formdata.append("fiscal_year_from", fiscal_year_from);
    formdata.append("fiscal_year_to", fiscal_year_to);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formdata,
    };
    fetch(`https://tellpe.com/api/v1/company/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate("/company/details");
          toast.success(jsonResponse.message);
        } else if (jsonResponse.status === "error") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <div className="p-24">
      {loading ? (
        <Loader />
      ) : (
        <form
          onSubmit={handleUpdateCompany}
          className="rounded-lg bg-white p-24 dark:!bg-navy-700"
        >
          <div className="relative bg-gray-500 rounded-full border h-[150px] w-[150px] overflow-hidden">
            {/* {updatedCompanyLogo ? (
              <img
                src={URL.createObjectURL(updatedCompanyLogo)}
                alt="company_logo"
              />
            ) : (
              <img src={company_logo} alt="company_logo" />
            )} */}
            {updatedCompanyLogo ? (
              <img
                src={URL.createObjectURL(updatedCompanyLogo)}
                alt="company_logo"
                className="rounded-full h-full w-full"
              />
            ) : (
              <img
                src={company_logo}
                alt="company_logo_default"
                className="rounded-full h-full w-full"
              />
            )}
            <div className="absolute top-0 h-full w-full flex justify-center items-center">
              <div className="flex gap-2">
                <label htmlFor="user_image">
                  <CameraAltIcon className="text-white cursor-pointer" />
                </label>
                <DeleteIcon
                  className="text-white cursor-pointer"
                  onClick={() => setUpdatedCompanyLogo(null)}
                />
              </div>
            </div>
            <TextField
              type="file"
              id="user_image"
              accept="image/jpeg, image/jpg, image/png"
              onChange={(e) => setUpdatedCompanyLogo(e.target.files[0])}
              name="user_image"
              className="hidden"
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            Company Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              name="company_name"
              defaultValue={company_name}
              label="Company Name"
            />
            <TextField
              name="company_email"
              defaultValue={company_email}
              label="Company Email"
            />
            <TextField
              name="company_phone"
              defaultValue={company_phone}
              label="Company Phone Number"
            />
            <TextField
              name="company_address"
              defaultValue={company_address}
              label="Company Address"
            />
            <TextField
              name="company_registration_no"
              defaultValue={company_registration_no}
              label="Company Registration No"
            />
            <TextField
              name="company_website"
              defaultValue={company_website}
              label="Company Website"
            />
            <TextField
              name="government_employee_no"
              defaultValue={government_employee_no}
              label="Government Employee no"
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            Bank Information
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              name="bank_name"
              defaultValue={bank_name}
              label="Bank Name"
            />
            <TextField
              name="bank_iban_or_account_no"
              defaultValue={bank_iban_or_account_no}
              label="Bank Account Number"
            />
            <TextField
              name="bank_bic_or_swift_code"
              defaultValue={bank_bic_or_swift_code}
              label="Bank Swift Code"
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            User Information
          </Typography>
          {/* Calender and clock here */}
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <div>
              <p className="dark:text-white">Fiscal Year (From)</p>
              <TextField
                defaultValue={fiscal_year_from}
                type="date"
                name="fiscal_year_from"
                fullWidth
              />
            </div>
            <div>
              <p className="dark:text-white">Fiscal Year (To)</p>
              <TextField
                defaultValue={fiscal_year_to}
                type="date"
                name="fiscal_year_to"
                fullWidth
              />
            </div>
          </div>

          <div className="my-16 grid gap-16 sm:grid-cols-2">
            <TextField
              name="contact_person_name"
              defaultValue={contact_person_name}
              label="Contact Person Email"
            />

            <TextField
              name="contact_person_email"
              defaultValue={contact_person_email}
              label="Contact Person Email"
            />

            <TextField
              name="contact_person_phone"
              defaultValue={contact_person_phone}
              label="Contact Person Phone"
            />
          </div>
          <Button variant="contained" color="secondary" type="submit">
            Update Company
          </Button>
        </form>
      )}
    </div>
  );
}
