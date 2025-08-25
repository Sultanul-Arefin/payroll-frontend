import Loader from "../../../components/Loader";
import { Button, MenuItem, Typography } from "@mui/material";
import { TextField } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslation } from "react-i18next";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { AuthContext } from "src/app/context/AuthProvider";

export default function UpdateCompany() {
  const [updatedCompanyLogo, setUpdatedCompanyLogo] = useState(null);
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const { t } = useTranslation();
  const { videos } = useContext(AuthContext);

  const {
    id,
    company_name,
    company_logo,
    company_email,
    company_phone,
    company_address,
    company_registration_no,
    company_website,
    employer_identification_number,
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
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/company`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        // if (response.status === 403) {
        //   navigate("/company/details");
        //   toast.error(response.message);
        //   return;
        // }
        // if (response.status === 409) {
        //   navigate("/company/company_payslip_settings");
        //   toast.error(response.message);
        //   return;
        // }

        const jsonData = await response.json();
        setData(jsonData.data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //update company function
  const handleUpdateCompany = (e) => {
    setUpdateLoading(true);
    e.preventDefault();
    const form = e.target;
    const company_name = form.company_name.value;
    const company_email = form.company_email.value;
    const company_phone = form.company_phone.value;
    const company_address = form.company_address.value;
    const company_registration_no = form.company_registration_no.value;
    const company_website = form.company_website.value;
    const employer_identification_number = form.employer_identification_number.value;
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
    formdata.append("employer_identification_number", employer_identification_number);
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
        Authorization: `Bearer ${accessToken}`,
      },
      body: formdata,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/company/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate("/company/details");
          toast.success(jsonResponse.message);
          setUpdateLoading(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setUpdateLoading(false);
          }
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
          <div className="flex justify-between items-center">
            <div className="relative bg-gray-500 rounded-full border h-[150px] w-[150px] overflow-hidden">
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
            {videos !== null && (
                    <Button
                      target="_blank"
                      component={Link}
                      to={videos[1]?.video_link}
                    >
                      <YouTubeIcon color="error" />
                    </Button>
                  )}
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            {t("CompanyInformation")}
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              name="company_name"
              defaultValue={company_name}
              label={t("CompanyName")}
            />
            <TextField
              name="company_email"
              defaultValue={company_email}
              label={t("CompanyEmail")}
            />
            <TextField
              name="company_phone"
              defaultValue={company_phone}
              label={t("CompanyPhone")}
            />
            <TextField
              name="company_address"
              defaultValue={company_address}
              label={t("CompanyAddress")}
            />
            <TextField
              name="company_registration_no"
              defaultValue={company_registration_no}
              label={t("CompanyRegistration")}
            />
            <TextField
              name="company_website"
              defaultValue={company_website}
              label={t("CompanyWebsite")}
            />
            <TextField
              name="government_employee_no"
              defaultValue={government_employee_no}
              label={t("CompanyEmployeeNo")}
            />
            <TextField
              name="employer_identification_number"
              defaultValue={employer_identification_number}
              label={t("Employer Identification Number")}
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            {t("CompanyBankInformation")}
          </Typography>
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <TextField
              name="bank_name"
              defaultValue={bank_name}
              label={t("CompanyBankName")}
            />
            <TextField
              name="bank_iban_or_account_no"
              defaultValue={bank_iban_or_account_no}
              label={t("CompanyAccountNo")}
            />
            <TextField
              name="bank_bic_or_swift_code"
              defaultValue={bank_bic_or_swift_code}
              label={t("CompanySwiftCode")}
            />
          </div>
          <Typography variant="h6" className="font-semibold my-24">
            {t("CompanySwiftCode")}
          </Typography>
          {/* Calender and clock here */}
          <div className="mt-16 grid gap-16 sm:grid-cols-2">
            <div>
              <p className="dark:text-white">{t("CompanyFiscalFrom")}</p>
              <TextField
                defaultValue={fiscal_year_from}
                type="date"
                name="fiscal_year_from"
                fullWidth
              />
            </div>
            <div>
              <p className="dark:text-white">{t("CompanyFiscalTo")}</p>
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
              label={t("CompanyContactPersonName")}
            />

            <TextField
              name="contact_person_email"
              defaultValue={contact_person_email}
              label={t("CompanyContactPersonEmail")}
            />

            <TextField
              name="contact_person_phone"
              defaultValue={contact_person_phone}
              label={t("CompanyContactPersonPhone")}
            />
          </div>
          <Button
            variant="contained"
            color="secondary"
            type="submit"
            disabled={updateLoading}
          >
            {t("CompanyUpdateButton")}
          </Button>
        </form>
      )}
    </div>
  );
}
