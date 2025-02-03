import React from "react";

export default function PayslipInformation({ viewsData }) {
  return (
    <div className="flex flex-col sm:flex-row gap-8 mt-12">
      <div className="sm:w-1/2 bg-white shadow p-16">
        <h5 className="text-xl font-semibold">Company Information</h5>

        <div className="grid mt-8 grid-cols-2 gap-8">
          {viewsData?.company_info?.company_name && (
            <p>
              <span className="font-semibold">Company Name:</span>{" "}
              {viewsData?.company_info?.company_name}
            </p>
          )}

          {viewsData?.company_info?.company_registration_no && (
            <p>
              <span className="font-semibold">Company Registration No:</span>{" "}
              {viewsData?.company_info?.company_registration_no}
            </p>
          )}

          {viewsData?.company_info?.company_email && (
            <p>
              <span className="font-semibold">Company Email:</span>{" "}
              {viewsData?.company_info?.company_email}
            </p>
          )}

          {viewsData?.company_info?.company_phone && (
            <p>
              <span className="font-semibold">Company Phone:</span>{" "}
              {viewsData?.company_info?.company_phone}
            </p>
          )}

          {viewsData?.company_info?.bank_bic_or_swift_code && (
            <p>
              <span className="font-semibold">Bank BIC/SWIFT Code:</span>{" "}
              {viewsData?.company_info?.bank_bic_or_swift_code}
            </p>
          )}

          {viewsData?.company_info?.bank_iban_or_account_no && (
            <p>
              <span className="font-semibold">Bank IBAN/Account No:</span>{" "}
              {viewsData?.company_info?.bank_iban_or_account_no}
            </p>
          )}

          {viewsData?.company_info?.contact_person_name && (
            <p>
              <span className="font-semibold">Contact Person Name:</span>{" "}
              {viewsData?.company_info?.contact_person_name}
            </p>
          )}

          {viewsData?.company_info?.contact_person_email && (
            <p>
              <span className="font-semibold">Contact Person Email:</span>{" "}
              {viewsData?.company_info?.contact_person_email}
            </p>
          )}

          {viewsData?.company_info?.contact_person_phone && (
            <p>
              <span className="font-semibold">Contact Person Phone:</span>{" "}
              {viewsData?.company_info?.contact_person_phone}
            </p>
          )}

          {viewsData?.company_info?.bank_name && (
            <p>
              <span className="font-semibold">Bank Name:</span>{" "}
              {viewsData?.company_info?.bank_name}
            </p>
          )}

          {viewsData?.company_info?.government_employee_no && (
            <p>
              <span className="font-semibold">Government Employee No:</span>{" "}
              {viewsData?.company_info?.government_employee_no}
            </p>
          )}

          {viewsData?.company_info?.company_website && (
            <p>
              <span className="font-semibold">Company Website:</span>{" "}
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
              <span className="font-semibold">Company Address:</span>{" "}
              {viewsData?.company_info?.company_address}
            </p>
          )}
        </div>
      </div>

      <div className="sm:w-1/2 bg-white shadow p-16">
        <h5 className="text-xl font-semibold">Employee Information</h5>

        <div className="grid mt-8 grid-cols-2 gap-8">
          {viewsData?.user_info?.month && (
            <p>
              <span className="font-semibold">Payment Month:</span>{" "}
              {viewsData?.user_info?.month}
            </p>
          )}
          {viewsData?.user_info?.name && (
            <p>
              <span className="font-semibold">Name:</span>{" "}
              {viewsData?.user_info?.name}
            </p>
          )}

          {viewsData?.user_info?.email && (
            <p>
              <span className="font-semibold">Email:</span>{" "}
              {viewsData?.user_info?.email}
            </p>
          )}

          {viewsData?.user_info?.customer_id && (
            <p>
              <span className="font-semibold">Employee ID:</span>{" "}
              {viewsData?.user_info?.customer_id}
            </p>
          )}

          {viewsData?.user_info?.user_area && (
            <p>
              <span className="font-semibold">Area:</span>{" "}
              {viewsData?.user_info?.user_area}
            </p>
          )}

          {viewsData?.user_info?.user_city && (
            <p>
              <span className="font-semibold">City:</span>{" "}
              {viewsData?.user_info?.user_city}
            </p>
          )}

          {viewsData?.user_info?.zip_code && (
            <p>
              <span className="font-semibold">Zip Code:</span>{" "}
              {viewsData?.user_info?.zip_code}
            </p>
          )}

          {viewsData?.user_info?.national_identity_number && (
            <p>
              <span className="font-semibold">National Identity Number:</span>{" "}
              {viewsData?.user_info?.national_identity_number}
            </p>
          )}

          {viewsData?.user_info?.national_insurance_number && (
            <p>
              <span className="font-semibold">National Insurance Number:</span>{" "}
              {viewsData?.user_info?.national_insurance_number}
            </p>
          )}

          {viewsData?.user_info?.employee_type && (
            <p>
              <span className="font-semibold">Employee Type:</span>{" "}
              {viewsData?.user_info?.employee_type}
            </p>
          )}

          {viewsData?.user_info?.date_of_birth && (
            <p>
              <span className="font-semibold">Date of Birth:</span>{" "}
              {viewsData?.user_info?.date_of_birth}
            </p>
          )}

          {viewsData?.user_info?.bank_name && (
            <p>
              <span className="font-semibold">Bank Name:</span>{" "}
              {viewsData?.user_info?.bank_name}
            </p>
          )}

          {viewsData?.user_info?.bank_bic_or_swift_code && (
            <p>
              <span className="font-semibold">Bank BIC/SWIFT Code:</span>{" "}
              {viewsData?.user_info?.bank_bic_or_swift_code}
            </p>
          )}

          {viewsData?.user_info?.bank_iban_or_account_no && (
            <p>
              <span className="font-semibold">Bank IBAN/Account No:</span>{" "}
              {viewsData?.user_info?.bank_iban_or_account_no}
            </p>
          )}

          {viewsData?.user_info?.state && (
            <p>
              <span className="font-semibold">State:</span>{" "}
              {viewsData?.user_info?.state}
            </p>
          )}

          {viewsData?.user_info?.region && (
            <p>
              <span className="font-semibold">Region:</span>{" "}
              {viewsData?.user_info?.region}
            </p>
          )}

          {viewsData?.user_info?.user_phone && (
            <p>
              <span className="font-semibold">Phone:</span>{" "}
              {viewsData?.user_info?.user_phone}
            </p>
          )}

          {viewsData?.user_info?.joining_date && (
            <p>
              <span className="font-semibold">Joining Date:</span>{" "}
              {viewsData?.user_info?.joining_date}
            </p>
          )}

          {viewsData?.user_info?.department && (
            <p>
              <span className="font-semibold">Department:</span>{" "}
              {viewsData?.user_info?.department}
            </p>
          )}

          {viewsData?.user_info?.designation && (
            <p>
              <span className="font-semibold">Designation:</span>{" "}
              {viewsData?.user_info?.designation}
            </p>
          )}

          {viewsData?.user_info?.pay_period && (
            <p>
              <span className="font-semibold">Pay Period:</span>{" "}
              {viewsData?.user_info?.pay_period}
            </p>
          )}

          {viewsData?.payslip_info?.payment_date && (
            <p>
              <span className="font-semibold">Payment Date:</span>{" "}
              {viewsData?.payslip_info?.payment_date}
            </p>
          )}

          {viewsData?.user_info?.tax_number && (
            <p>
              <span className="font-semibold">Tax Number:</span>{" "}
              {viewsData?.user_info?.tax_number}
            </p>
          )}

          {viewsData?.user_info?.social_security_number && (
            <p>
              <span className="font-semibold">Social Security Number:</span>{" "}
              {viewsData?.user_info?.social_security_number}
            </p>
          )}

          {viewsData?.user_info?.pension_number && (
            <p>
              <span className="font-semibold">Pension Number:</span>{" "}
              {viewsData?.user_info?.pension_number}
            </p>
          )}

          {viewsData?.user_info?.ni_category && (
            <p>
              <span className="font-semibold">NI Category:</span>{" "}
              {viewsData?.user_info?.ni_category}
            </p>
          )}

          {viewsData?.user_info?.uan_no && (
            <p>
              <span className="font-semibold">UAN Number:</span>{" "}
              {viewsData?.user_info?.uan_no}
            </p>
          )}

          {viewsData?.user_info?.pf_no && (
            <p>
              <span className="font-semibold">PF Number:</span>{" "}
              {viewsData?.user_info?.pf_no}
            </p>
          )}

          {viewsData?.user_info?.esi_no && (
            <p>
              <span className="font-semibold">ESI Number:</span>{" "}
              {viewsData?.user_info?.esi_no}
            </p>
          )}

          {viewsData?.user_info?.passport && (
            <p>
              <span className="font-semibold">Passport Number:</span>{" "}
              {viewsData?.user_info?.passport}
            </p>
          )}
          {viewsData?.user_info?.visa_number && (
            <p>
              <span className="font-semibold">Visa Number:</span>{" "}
              {viewsData?.user_info?.visa_number}
            </p>
          )}
          {viewsData?.user_info?.work_permit_number && (
            <p>
              <span className="font-semibold">Work Permit Number:</span>{" "}
              {viewsData?.user_info?.work_permit_number}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
