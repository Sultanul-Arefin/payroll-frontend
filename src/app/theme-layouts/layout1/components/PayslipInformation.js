import React from "react";
import { useTranslation } from "react-i18next";

export default function PayslipInformation({ viewsData }) {
  const {t} = useTranslation();
  return (
    <div className="flex flex-col sm:flex-row gap-8 mt-12">
      <div className="sm:w-1/2 bg-white shadow p-16">
        <h5 className="text-xl font-semibold">{t("CompanyInformation")}</h5>

        <div className="grid mt-8 grid-cols-2 gap-8">
          {viewsData?.company_info?.company_name && (
            <p>
              <span className="font-semibold">{t("CompanyName.lan")}:</span>{" "}
              {viewsData?.company_info?.company_name}
            </p>
          )}

          {viewsData?.company_info?.company_registration_no && (
            <p>
              <span className="font-semibold">{t("CompanyRegistrationNo")}:</span>{" "}
              {viewsData?.company_info?.company_registration_no}
            </p>
          )}

          {viewsData?.company_info?.company_email && (
            <p>
              <span className="font-semibold">{t("CompanyEmail.lan")}:</span>{" "}
              {viewsData?.company_info?.company_email}
            </p>
          )}

          {viewsData?.company_info?.company_phone && (
            <p>
              <span className="font-semibold">{t("CompanyPhone.lan")}:</span>{" "}
              {viewsData?.company_info?.company_phone}
            </p>
          )}

          {viewsData?.company_info?.bank_bic_or_swift_code && (
            <p>
              <span className="font-semibold">{t("BankBIC/SWIFTCode")}:</span>{" "}
              {viewsData?.company_info?.bank_bic_or_swift_code}
            </p>
          )}

          {viewsData?.company_info?.bank_iban_or_account_no && (
            <p>
              <span className="font-semibold">{t("BankIBAN/AccountNo")}:</span>{" "}
              {viewsData?.company_info?.bank_iban_or_account_no}
            </p>
          )}

          {viewsData?.company_info?.contact_person_name && (
            <p>
              <span className="font-semibold">{t("CompanyContactPersonName")}:</span>{" "}
              {viewsData?.company_info?.contact_person_name}
            </p>
          )}

          {viewsData?.company_info?.contact_person_email && (
            <p>
              <span className="font-semibold">{t("CompanyContactPersonEmail")}:</span>{" "}
              {viewsData?.company_info?.contact_person_email}
            </p>
          )}

          {viewsData?.company_info?.contact_person_phone && (
            <p>
              <span className="font-semibold">{t("CompanyContactPersonPhone")}:</span>{" "}
              {viewsData?.company_info?.contact_person_phone}
            </p>
          )}

          {viewsData?.company_info?.bank_name && (
            <p>
              <span className="font-semibold">{t("BankName")}:</span>{" "}
              {viewsData?.company_info?.bank_name}
            </p>
          )}

          {viewsData?.company_info?.government_employee_no && (
            <p>
              <span className="font-semibold">{t("EmployeeGovernmentNo")}:</span>{" "}
              {viewsData?.company_info?.government_employee_no}
            </p>
          )}

          {viewsData?.company_info?.company_website && (
            <p>
              <span className="font-semibold">{t("CompanyWebsite")}:</span>{" "}
              <a
                href={viewsData?.company_info?.company_website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {viewsData?.company_info?.company_website}
              </a>
            </p>
          )}

          {viewsData?.company_info?.company_address && (
            <p>
              <span className="font-semibold">{t("CompanyAddress.lan")}:</span>{" "}
              {viewsData?.company_info?.company_address}
            </p>
          )}
        </div>
      </div>

      <div className="sm:w-1/2 bg-white shadow p-16">
        <h5 className="text-xl font-semibold">{t("EmployeeInformation")}</h5>

        <div className="grid mt-8 grid-cols-2 gap-8">
          {viewsData?.user_info?.month && (
            <p>
              <span className="font-semibold">{t("PaymentMonth")}:</span>{" "}
              {viewsData?.user_info?.month}
            </p>
          )}
          {viewsData?.user_info?.name && (
            <p>
              <span className="font-semibold">{t("Name")}:</span>{" "}
              {viewsData?.user_info?.name}
            </p>
          )}

          {viewsData?.user_info?.email && (
            <p>
              <span className="font-semibold">{t("Email")}:</span>{" "}
              {viewsData?.user_info?.email}
            </p>
          )}

          {viewsData?.user_info?.customer_id && (
            <p>
              <span className="font-semibold">{t("EmployeeId")}:</span>{" "}
              {viewsData?.user_info?.customer_id}
            </p>
          )}

          {viewsData?.user_info?.user_area && (
            <p>
              <span className="font-semibold">{t("Area")}:</span>{" "}
              {viewsData?.user_info?.user_area}
            </p>
          )}

          {viewsData?.user_info?.user_city && (
            <p>
              <span className="font-semibold">{t("City")}:</span>{" "}
              {viewsData?.user_info?.user_city}
            </p>
          )}

          {viewsData?.user_info?.zip_code && (
            <p>
              <span className="font-semibold">{t("ZipCode")}:</span>{" "}
              {viewsData?.user_info?.zip_code}
            </p>
          )}

          {viewsData?.user_info?.national_identity_number && (
            <p>
              <span className="font-semibold">{t("NationalIdentityNumber")}:</span>{" "}
              {viewsData?.user_info?.national_identity_number}
            </p>
          )}

          {viewsData?.user_info?.national_insurance_number && (
            <p>
              <span className="font-semibold">{t("NationalInsuranceNumber")}:</span>{" "}
              {viewsData?.user_info?.national_insurance_number}
            </p>
          )}

          {viewsData?.user_info?.employee_type && (
            <p>
              <span className="font-semibold">{t("EmployeeType")}:</span>{" "}
              {viewsData?.user_info?.employee_type}
            </p>
          )}

          {viewsData?.user_info?.date_of_birth && (
            <p>
              <span className="font-semibold">{t("DateOfBirth")}:</span>{" "}
              {viewsData?.user_info?.date_of_birth}
            </p>
          )}

          {viewsData?.user_info?.bank_name && (
            <p>
              <span className="font-semibold">{t("BankName")}:</span>{" "}
              {viewsData?.user_info?.bank_name}
            </p>
          )}

          {viewsData?.user_info?.bank_bic_or_swift_code && (
            <p>
              <span className="font-semibold">{t("BankBIC/SWIFTCode")}:</span>{" "}
              {viewsData?.user_info?.bank_bic_or_swift_code}
            </p>
          )}

          {viewsData?.user_info?.bank_iban_or_account_no && (
            <p>
              <span className="font-semibold">{t("BankIBAN/AccountNo")}:</span>{" "}
              {viewsData?.user_info?.bank_iban_or_account_no}
            </p>
          )}

          {viewsData?.user_info?.state && (
            <p>
              <span className="font-semibold">{t("State")}:</span>{" "}
              {viewsData?.user_info?.state}
            </p>
          )}

          {viewsData?.user_info?.region && (
            <p>
              <span className="font-semibold">{t("Region")}:</span>{" "}
              {viewsData?.user_info?.region}
            </p>
          )}

          {viewsData?.user_info?.user_phone && (
            <p>
              <span className="font-semibold">{t("Phone")}:</span>{" "}
              {viewsData?.user_info?.user_phone}
            </p>
          )}

          {viewsData?.user_info?.joining_date && (
            <p>
              <span className="font-semibold">{t("JoiningDate")}:</span>{" "}
              {viewsData?.user_info?.joining_date}
            </p>
          )}

          {viewsData?.user_info?.department && (
            <p>
              <span className="font-semibold">{t("Department")}:</span>{" "}
              {viewsData?.user_info?.department}
            </p>
          )}

          {viewsData?.user_info?.designation && (
            <p>
              <span className="font-semibold">{t("Designation")}:</span>{" "}
              {viewsData?.user_info?.designation}
            </p>
          )}

          {viewsData?.user_info?.pay_period && (
            <p>
              <span className="font-semibold">{t("PayPeriod")}:</span>{" "}
              {viewsData?.user_info?.pay_period}
            </p>
          )}

          {viewsData?.payslip_info?.payment_date && (
            <p>
              <span className="font-semibold">{t("PaymentDate")}:</span>{" "}
              {viewsData?.payslip_info?.payment_date}
            </p>
          )}

          {viewsData?.user_info?.tax_number && (
            <p>
              <span className="font-semibold">{t("TaxNumber")}:</span>{" "}
              {viewsData?.user_info?.tax_number}
            </p>
          )}

          {viewsData?.user_info?.social_security_number && (
            <p>
              <span className="font-semibold">{t("SocialSecurityNumber")}:</span>{" "}
              {viewsData?.user_info?.social_security_number}
            </p>
          )}

          {viewsData?.user_info?.pension_number && (
            <p>
              <span className="font-semibold">{t("PensionNumber")}:</span>{" "}
              {viewsData?.user_info?.pension_number}
            </p>
          )}

          {viewsData?.user_info?.pension_pin && (
            <p>
              <span className="font-semibold">{t("PensionPin")}:</span>{" "}
              {viewsData?.user_info?.pension_pin}
            </p>
          )}

          {viewsData?.user_info?.pension_administrator && (
            <p>
              <span className="font-semibold">{t("PensionAdministrator")}:</span>{" "}
              {viewsData?.user_info?.pension_administrator}
            </p>
          )}

          {viewsData?.user_info?.ni_category && (
            <p>
              <span className="font-semibold">{t("NICategory")}:</span>{" "}
              {viewsData?.user_info?.ni_category}
            </p>
          )}

          {viewsData?.user_info?.uan_no && (
            <p>
              <span className="font-semibold">{t("UanNumber")}:</span>{" "}
              {viewsData?.user_info?.uan_no}
            </p>
          )}

          {viewsData?.user_info?.pf_no && (
            <p>
              <span className="font-semibold">{t("PfNumber")}:</span>{" "}
              {viewsData?.user_info?.pf_no}
            </p>
          )}

          {viewsData?.user_info?.esi_no && (
            <p>
              <span className="font-semibold">{t("EsiNumber")}:</span>{" "}
              {viewsData?.user_info?.esi_no}
            </p>
          )}

          {viewsData?.user_info?.passport && (
            <p>
              <span className="font-semibold">{t("PassportNumber")}:</span>{" "}
              {viewsData?.user_info?.passport}
            </p>
          )}
          {viewsData?.user_info?.visa_number && (
            <p>
              <span className="font-semibold">{t("VisaNumber")}:</span>{" "}
              {viewsData?.user_info?.visa_number}
            </p>
          )}
          {viewsData?.user_info?.work_permit_number && (
            <p>
              <span className="font-semibold">{t("WorkPermitNumber")}:</span>{" "}
              {viewsData?.user_info?.work_permit_number}
            </p>
          )}
          {viewsData?.user_info?.tin_number && (
            <p>
              <span className="font-semibold"> {t("TINNumber")} :</span>{" "}
              {viewsData?.user_info?.tin_number}
            </p>
          )}
          {viewsData?.user_info?.abn_number && (
            <p>
              <span className="font-semibold"> {t("ABN")} :</span>{" "}
              {viewsData?.user_info?.abn_number}
            </p>
          )}
          {viewsData?.user_info?.health_insurance && (
            <p>
              <span className="font-semibold"> {t("Insurance Company")} :</span>{" "}
              {viewsData?.user_info?.health_insurance}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
