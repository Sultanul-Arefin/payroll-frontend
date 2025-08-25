import Loader from "../../../components/Loader";
import React, { useContext, useEffect, useState } from "react";
import logo from "../../../images/company_logo.jpg";
import { Link, useNavigate } from "react-router-dom";
import { Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import YouTubeIcon from "@mui/icons-material/YouTube";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { AuthContext } from "src/app/context/AuthProvider";

export default function CompanyDetails() {
  const { t } = useTranslation();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { videos } = useContext(AuthContext);
  const {
    company_logo,
    company_name,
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
        setData(jsonData.data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <div className="p-24">
      <div className="flex justify-center items-center gap-8">
        <p className="text-3xl font-semibold">{t("CompanyProfile")}</p>
        {userInfo.user_role !== "EMPLOYEE" &&
          userInfo.user_role !== "DEPARTMENT_MANAGER" && (
            <div className="flex items-center gap-8">
              {videos !== null && (
                <Button
                  target="_blank"
                  component={Link}
                  to={videos[0]?.video_link}
                >
                  <YouTubeIcon color="error" />
                </Button>
              )}

              <Button component={Link} variant="contained" to="/company/setup">
                <QuestionMarkIcon color="error" />
              </Button>
            </div>
          )}
      </div>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col-reverse md:flex-row gap-8 mt-16">
          <div className="md:w-3/4 p-24 bg-white rounded-xl">
            <Typography variant="h6" className="font-semibold my-24">
              {t("CompanyInformation")}
            </Typography>
            <div className="mt-16 grid gap-16 sm:grid-cols-2">
              <p>
                <span className="font-semibold">{t("CompanyName")}:</span>
                <br /> {company_name}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyEmail")}:</span>
                <br /> {company_email}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyPhone")}:</span>
                <br /> {company_phone}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyAddress")}:</span>{" "}
                <br /> {company_address}
              </p>
              <p>
                <span className="font-semibold">
                  {t("CompanyRegistration")}:
                </span>
                <br /> {company_registration_no}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyWebsite")}:</span>
                <br /> {company_website}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyEmployeeNo")}:</span>
                <br /> {government_employee_no}
              </p>
              <p>
                <span className="font-semibold">{t("Employer Identification Number")}:</span>
                <br /> {employer_identification_number}
              </p>
            </div>
            <Typography variant="h6" className="font-semibold my-24">
              {t("CompanyBankInformation")}
            </Typography>
            <div className="mt-16 grid gap-16 sm:grid-cols-2">
              <p>
                <span className="font-semibold">{t("CompanyBankName")}:</span>
                <br /> {bank_name}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyAccountNo")}:</span>
                <br /> {bank_iban_or_account_no}
              </p>
              <p>
                <span className="font-semibold">{t("CompanySwiftCode")}:</span>
                <br /> {bank_bic_or_swift_code}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyCreatedAt")}:</span>
                <br /> {created_at}
              </p>
            </div>
            <Typography variant="h6" className="font-semibold my-24">
              {t("CompanyUserInformation")}
            </Typography>
            <div className="mt-16 grid gap-16 sm:grid-cols-2">
              <p>
                <span className="font-semibold">{t("CompanyFiscalFrom")}:</span>
                <br /> {fiscal_year_from}
              </p>
              <p>
                <span className="font-semibold">{t("CompanyFiscalTo")}:</span>
                <br /> {fiscal_year_to}
              </p>
              <p>
                <span className="font-semibold">
                  {t("CompanyContactPersonName")}:
                </span>
                <br /> {contact_person_name}
              </p>
              <p>
                <span className="font-semibold">
                  {t("CompanyContactPersonEmail")}:
                </span>
                <br /> {contact_person_email}
              </p>
              <p>
                <span className="font-semibold">
                  {t("CompanyContactPersonPhone")}:
                </span>
                <br /> {contact_person_phone}
              </p>
            </div>
          </div>
          <div className="md:w-1/4 h-fit p-24 bg-white rounded-xl flex flex-col items-center gap-8">
            {company_logo ? (
              <img
                src={company_logo}
                alt="company_logo"
                className="h-[150px] w-[150px] shadow rounded"
              />
            ) : (
              <img
                src={logo}
                alt="company_logo_default"
                className="h-[150px] w-[150px] shadow rounded"
              />
            )}

            <p> {company_name}</p>
            <p> {company_phone}</p>

            {userInfo.user_role !== "EMPLOYEE" &&
              userInfo.user_role !== "DEPARTMENT_MANAGER" && (
                <Link to="/company/update">
                  <Button variant="contained" color="secondary">
                    {t("CompanyUpdateButton")}
                  </Button>
                </Link>
              )}
          </div>
        </div>
      )}
    </div>
  );
}
