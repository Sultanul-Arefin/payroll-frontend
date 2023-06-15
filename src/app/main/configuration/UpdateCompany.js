import Loader from "../../../components/Loader";
import { Button } from "@mui/material";
import { TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PostHeader from "../../../helpers/PostHeader";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";

export default function UpdateCompany() {
  const [updatedCompanyLogo, setUpdatedCompanyLogo] = useState(null);
  const [selectedFromDate, setSelectedFromDate] = useState(new Date());
  const [selectedToDate, setSelectedToDate] = useState(new Date());
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdatedLogo = (e) => {
    setUpdatedCompanyLogo(e.target.files[0]);
  };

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
        setSelectedFromDate(new Date(jsonData.data.fiscal_year_from));
        setSelectedToDate(new Date(jsonData.data.fiscal_year_to));
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //fiscal_year_from
  const handleFromDateChange = (date) => {
    setSelectedFromDate(date);
  };

  //fiscal_year_to
  const handleFromToChange = (date) => {
    setSelectedToDate(date);
  };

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

    //company_logo update
    const image = new FormData();
    image.append("company_logo", updatedCompanyLogo);

    const updateData = {
      company_name,
      company_email,
      company_logo: image,
      company_phone,
      company_address,
      company_registration_no,
      company_website,
      government_employee_no,
      bank_name,
      bank_iban_or_account_no,
      bank_bic_or_swift_code,
      contact_person_name,
      contact_person_email,
      contact_person_phone,
      fiscal_year_from: selectedFromDate.toISOString().slice(0, 10),
      fiscal_year_to: selectedToDate.toISOString().slice(0, 10),
    };
    // const accessToken = localStorage.getItem("accessToken");
    const requestOptions = {
      method: "POST",
      headers: PostHeader,
      body: JSON.stringify(updateData),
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
            {updatedCompanyLogo && (
              <img
                src={URL.createObjectURL(updatedCompanyLogo)}
                alt="preview_image"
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
          <div className="mt-16 grid gap-16 md:grid-cols-2">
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
          <div className="mt-16 grid gap-16 md:grid-cols-2">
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

          {/* Calender and clock here */}
          <div className="mt-16 grid gap-16 md:grid-cols-2">
            <div>
              <p className="dark:text-white">Fiscal Year (From)</p>
              <DatePicker
                id="date"
                selected={selectedFromDate}
                onChange={handleFromDateChange}
                dateFormat="yyyy-MM-dd"
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                className="mt-5 w-full rounded-md border border-gray-300 px-4 py-10 focus:border-navy-500 focus:outline-none"
              />
            </div>
            <div>
              <p className="dark:text-white">Fiscal Year (To)</p>
              <DatePicker
                id="date"
                selected={selectedToDate}
                onChange={handleFromToChange}
                dateFormat="yyyy-MM-dd"
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                className="mt-5 w-full rounded-md border border-gray-300 px-4 py-10 focus:border-navy-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="my-16 grid gap-16 md:grid-cols-2">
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
