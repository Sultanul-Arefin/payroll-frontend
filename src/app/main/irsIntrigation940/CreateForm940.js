import React, { useState } from "react";

export default function CreateForm940() {
  const [formData, setFormData] = useState({
    // Basic Info
    //sequenceId: "004",
    formType: "FORM940",
    taxYear: " ",
    
    // Business Info
    phoneExt: "",
    businessType: "CORP",

    // Signing Authority
    signingAuthorityName: " ",
    signingAuthorityPhone: "",
    businessMemberType: " ",

    // Business Status
    isBusinessTerminated: false,
    isForeign: false,

    // US Address
    usAddressLine1: " ",
    usAddressLine2: "",
    usCity: "",
    usState: " ",
    usZip: " ",

    // Foreign Address
    foreignAddressLine1: "",
    foreignAddressLine2: "",
    foreignCity: "",
    foreignProvince: "",
    foreignCountry: "",
    foreignPostalCode: "",

    // Third Party Designee
    isThirdPartyDesignee: false,
    thirdPartyName: "",
    thirdPartyPhone: "",
    thirdPartyPIN: "",

    // Signature Details
    signatureType: "ONLINE_SIGN_PIN",
    onlineSignaturePIN: " ",

    // Form 940 Tax Details
    isPymtsMadeToEmployees: true,
    oneStateCd: "NY",
    isCreditReduction: true,
    isSuccessorEmployer: false,
    isBusinessClosed: false,
    isMultiState: false,
    
    wagesAmt: 0,
    exemptWagesAmt: 0,

    isFringeBenfs: false,
    isGrpTermLifeIns: false,
    isRetrmntOrPension: false,
    isDepCare: false,
    isOtherExempt: false,

    totDepositAmt: 0,

    firstQtrTaxLiabilityAmt: 0,
    secondQtrTaxLiabilityAmt: 0,
    thirdQtrTaxLiabilityAmt: 0,
    fourthQtrTaxLiabilityAmt: 0,

    overPaymentRecoveryType: null,

    // IRS Payment
    irsPaymentType: "EFTPS",
    bankRoutingNum: " ",
    accountType: "CHECKING",
    bankAccountNum: " ",
    paymentPhone: " ",

    // Schedule A
    scheduleAStateCd: "NY",
    totTaxableFUTAwagesAmt: 0,
    creditReductionRt: 0,
    creditReductionAmt: 0,
  });

  const [loading, setLoading] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [generatedJSON, setGeneratedJSON] = useState("");

  const handleChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleNumberChange = (field) => (event) => {
    const value = event.target.value === "" ? 0 : parseFloat(event.target.value);
    setFormData({
      ...formData,
      [field]: isNaN(value) ? 0 : value,
    });
  };

  const generatePayload = () => {
    const payload = {
      Form940Records: [
        {
          SequenceId: formData.sequenceId,
          ReturnHeader: {
            ReturnType: formData.formType,
            TaxYr: formData.taxYear,
            Business: {
              PhoneExtn: formData.phoneExt || null,
              Fax: null,
              BusinessType: formData.businessType,
              SigningAuthority: {
                Name: formData.signingAuthorityName,
                Phone: formData.signingAuthorityPhone,
                BusinessMemberType: formData.businessMemberType,
              },
              KindOfEmployer: null,
              KindOfPayer: null,
              IsBusinessTerminated: formData.isBusinessTerminated,
              IsForeign: formData.isForeign,
              USAddress: {
                Address1: formData.usAddressLine1,
                Address2: formData.usAddressLine2 || null,
                City: formData.usCity,
                State: formData.usState,
                ZipCd: formData.usZip,
              },
              ForeignAddress: formData.isForeign
                ? {
                    Address1: formData.foreignAddressLine1,
                    Address2: formData.foreignAddressLine2 || null,
                    City: formData.foreignCity,
                    ProvinceOrStateNm: formData.foreignProvince,
                    Country: formData.foreignCountry,
                    PostalCd: formData.foreignPostalCode,
                  }
                : null,
            },
            IsThirdPartyDesignee: formData.isThirdPartyDesignee,
            ThirdPartyDesignee: formData.isThirdPartyDesignee
              ? {
                  Name: formData.thirdPartyName,
                  Phone: formData.thirdPartyPhone,
                  PIN: formData.thirdPartyPIN,
                }
              : null,
            SignatureDetails: {
              SignatureType: formData.signatureType,
              OnlineSignaturePIN:
                formData.signatureType === "ONLINE_SIGN_PIN"
                  ? {
                      PIN: formData.onlineSignaturePIN,
                    }
                  : null,
              ReportingAgentPIN: null,
              Form8453EMP: null,
            },
          },
          ReturnData: {
            Form940: {
              IsPymtsMadeToEmployees: formData.isPymtsMadeToEmployees,
              OneStateCd: formData.oneStateCd,
              IsCreditReduction: formData.isCreditReduction,
              IsSuccessorEmployer: formData.isSuccessorEmployer,
              IsBusinessClosed: formData.isBusinessClosed,
              IsMultiState: formData.isMultiState,
              WagesAmt: formData.wagesAmt,
              ExemptWagesAmt: formData.exemptWagesAmt,
              IsFringeBenfs: formData.isFringeBenfs,
              IsGrpTermLifeIns: formData.isGrpTermLifeIns,
              IsRetrmntOrPension: formData.isRetrmntOrPension,
              IsDepCare: formData.isDepCare,
              IsOtherExempt: formData.isOtherExempt,
              TotDepositAmt: formData.totDepositAmt,
              FirstQtrTaxLiabilityAmt: formData.firstQtrTaxLiabilityAmt,
              secondQtrTaxLiabilityAmt: formData.secondQtrTaxLiabilityAmt,
              ThirdQtrTaxLiabilityAmt: formData.thirdQtrTaxLiabilityAmt,
              FourthQtrTaxLiabilityAmt: formData.fourthQtrTaxLiabilityAmt,
              OverPaymentRecoveryType: formData.overPaymentRecoveryType,
            },
            IRSPaymentType: formData.irsPaymentType,
            IRSPayment: {
              BankRoutingNum: formData.bankRoutingNum,
              AccountType: formData.accountType,
              BankAccountNum: formData.bankAccountNum,
              Phone: formData.paymentPhone,
            },
            FinalPayRoll: null,
            ScheduleA: [
              {
                StateCd: formData.scheduleAStateCd,
                TotTaxableFUTAwagesAmt: formData.totTaxableFUTAwagesAmt,
                CreditReductionRt: formData.creditReductionRt,
                CreditReductionAmt: formData.creditReductionAmt,
              },
            ],
          },
        },
      ],
    };
    return payload;
  };

  const handleGenerateJSON = () => {
    const payload = generatePayload();
    setGeneratedJSON(JSON.stringify(payload, null, 2));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setSubmitResult(null);

    try {
      const payload = generatePayload();
      // Replace with your actual API endpoint
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form940/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const result = await response.json();
        setSubmitResult({
          type: "success",
          message: "Form 940 created successfully!",
          data: result,
        });
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      setSubmitResult({
        type: "error",
        message: `Error creating form: ${error.message}`,
      });
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  const businessTypes = ["ESTE", "PART", "CORP", "EORG", "SPRO"];
  const businessMemberTypes = [
    "CORPORATESECRETARY",
    "TAXOFFICER",
    "Member",
    "Director",
    "Chairman",
    "Partner",
  ];
  const signatureTypes = [
    "ONLINE_SIGN_PIN",
    "FORM_8453_EMP",
    "REPORTING_AGENT",
    "ERO",
  ];
  const accountTypes = ["BusinessChecking", "BusinessSaving", "CHECKING", "SAVING"];
  const overPaymentRecoveryTypes = ["REFUND", "APPLYTORETURN"];

  const states = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
    "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
    "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
    "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
    "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
  ];

  const inputStyles = "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
  const selectStyles = "w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
  const buttonStyles = "px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors";
  const sectionStyles = "bg-white p-6 rounded-lg shadow-md mb-6";

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Create Form 940 - Request JSON Generator</h1>

        {submitResult && (
          <div className={`p-4 rounded-md mb-6 ${
            submitResult.type === 'success' ? 'bg-green-100 border border-green-400 text-green-700' : 'bg-red-100 border border-red-400 text-red-700'
          }`}>
            {submitResult.message}
          </div>
        )}

        {/* Basic Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Form Type</label>
              <select
                className={selectStyles}
                value={formData.formType}
                onChange={handleChange("formType")}
              >
                <option value="FORM940">FORM940</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Year</label>
              <input
                type="number"
                className={inputStyles}
                value={formData.taxYear}
                onChange={handleChange("taxYear")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Extension</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.phoneExt}
                onChange={handleChange("phoneExt")}
              />
            </div>
          </div>
        </div>

        {/* Business Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Business Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
              <select
                className={selectStyles}
                value={formData.businessType}
                onChange={handleChange("businessType")}
              >
                {businessTypes.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isBusinessTerminated}
                onChange={handleChange("isBusinessTerminated")}
              />
              <span className="text-sm font-medium text-gray-700">Business Terminated</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isForeign}
                onChange={handleChange("isForeign")}
              />
              <span className="text-sm font-medium text-gray-700">Foreign Business</span>
            </label>
          </div>
        </div>

        {/* Signing Authority */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Signing Authority</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Signing Authority Name</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.signingAuthorityName}
                onChange={handleChange("signingAuthorityName")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Signing Authority Phone</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.signingAuthorityPhone}
                onChange={handleChange("signingAuthorityPhone")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Business Member Type</label>
              <select
                className={selectStyles}
                value={formData.businessMemberType}
                onChange={handleChange("businessMemberType")}
              >
                {businessMemberTypes.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">US Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.usAddressLine1}
                onChange={handleChange("usAddressLine1")}
                placeholder="Address Line 1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.usAddressLine2}
                onChange={handleChange("usAddressLine2")}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.usCity}
                onChange={handleChange("usCity")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
              <select
                className={selectStyles}
                value={formData.usState}
                onChange={handleChange("usState")}
              >
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zip Code</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.usZip}
                onChange={handleChange("usZip")}
              />
            </div>
          </div>
        </div>

        {/* Foreign Address - only show if isForeign is checked */}
        {formData.isForeign && (
          <div className={sectionStyles}>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Foreign Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Foreign Address Line 1</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.foreignAddressLine1}
                  onChange={handleChange("foreignAddressLine1")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Foreign Address Line 2</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.foreignAddressLine2}
                  onChange={handleChange("foreignAddressLine2")}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.foreignCity}
                  onChange={handleChange("foreignCity")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Province/State</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.foreignProvince}
                  onChange={handleChange("foreignProvince")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.foreignCountry}
                  onChange={handleChange("foreignCountry")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.foreignPostalCode}
                  onChange={handleChange("foreignPostalCode")}
                />
              </div>
            </div>
          </div>
        )}

        {/* Third Party Designee */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Third Party Designee</h2>
          <label className="flex items-center space-x-2 mb-4">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              checked={formData.isThirdPartyDesignee}
              onChange={handleChange("isThirdPartyDesignee")}
            />
            <span className="text-sm font-medium text-gray-700">Has Third Party Designee</span>
          </label>
          {formData.isThirdPartyDesignee && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Third Party Name</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.thirdPartyName}
                  onChange={handleChange("thirdPartyName")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Third Party Phone</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.thirdPartyPhone}
                  onChange={handleChange("thirdPartyPhone")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Third Party PIN</label>
                <input
                  type="text"
                  className={inputStyles}
                  value={formData.thirdPartyPIN}
                  onChange={handleChange("thirdPartyPIN")}
                />
              </div>
            </div>
          )}
        </div>

        {/* Signature Details */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Signature Details</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Signature Type</label>
            <div className="flex flex-wrap gap-4">
              {signatureTypes.map((type) => (
                <label key={type} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="signatureType"
                    value={type}
                    checked={formData.signatureType === type}
                    onChange={handleChange("signatureType")}
                    className="border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  />
                  <span className="text-sm text-gray-700">{type}</span>
                </label>
              ))}
            </div>
          </div>
          {formData.signatureType === "ONLINE_SIGN_PIN" && (
            <div className="max-w-sm">
              <label className="block text-sm font-medium text-gray-700 mb-2">Online Signature PIN</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.onlineSignaturePIN}
                onChange={handleChange("onlineSignaturePIN")}
              />
            </div>
          )}
        </div>

        {/* Form 940 Tax Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Form 940 Tax Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isPymtsMadeToEmployees}
                onChange={handleChange("isPymtsMadeToEmployees")}
              />
              <span className="text-sm font-medium text-gray-700">Payments Made to Employees</span>
            </label>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">One State Code</label>
              <select
                className={selectStyles}
                value={formData.oneStateCd}
                onChange={handleChange("oneStateCd")}
              >
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isCreditReduction}
                onChange={handleChange("isCreditReduction")}
              />
              <span className="text-sm font-medium text-gray-700">Credit Reduction</span>
            </label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isSuccessorEmployer}
                onChange={handleChange("isSuccessorEmployer")}
              />
              <span className="text-sm font-medium text-gray-700">Successor Employer</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isBusinessClosed}
                onChange={handleChange("isBusinessClosed")}
              />
              <span className="text-sm font-medium text-gray-700">Business Closed</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isMultiState}
                onChange={handleChange("isMultiState")}
              />
              <span className="text-sm font-medium text-gray-700">Multi State</span>
            </label>
          </div>
        </div>

        {/* Wage Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Wage Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Wages Amount</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.wagesAmt}
                onChange={handleNumberChange("wagesAmt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exempt Wages Amount</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.exemptWagesAmt}
                onChange={handleNumberChange("exemptWagesAmt")}
              />
            </div>
          </div>
        </div>

        {/* Benefits Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Benefits Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isFringeBenfs}
                onChange={handleChange("isFringeBenfs")}
              />
              <span className="text-sm font-medium text-gray-700">Fringe Benefits</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isGrpTermLifeIns}
                onChange={handleChange("isGrpTermLifeIns")}
              />
              <span className="text-sm font-medium text-gray-700">Group Term Life Ins</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isRetrmntOrPension}
                onChange={handleChange("isRetrmntOrPension")}
              />
              <span className="text-sm font-medium text-gray-700">Retirement/Pension</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isDepCare}
                onChange={handleChange("isDepCare")}
              />
              <span className="text-sm font-medium text-gray-700">Dependent Care</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                checked={formData.isOtherExempt}
                onChange={handleChange("isOtherExempt")}
              />
              <span className="text-sm font-medium text-gray-700">Other Exempt</span>
            </label>
          </div>
        </div>

        {/* Tax Liability Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Tax Liability Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Deposit Amount</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.totDepositAmt}
                onChange={handleNumberChange("totDepositAmt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Overpayment Recovery Type</label>
              <select
                className={selectStyles}
                value={formData.overPaymentRecoveryType || ""}
                onChange={handleChange("overPaymentRecoveryType")}
              >
                <option value="">None</option>
                {overPaymentRecoveryTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Quarter Tax Liability</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.firstQtrTaxLiabilityAmt}
                onChange={handleNumberChange("firstQtrTaxLiabilityAmt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Second Quarter Tax Liability</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.secondQtrTaxLiabilityAmt}
                onChange={handleNumberChange("secondQtrTaxLiabilityAmt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Third Quarter Tax Liability</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.thirdQtrTaxLiabilityAmt}
                onChange={handleNumberChange("thirdQtrTaxLiabilityAmt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fourth Quarter Tax Liability</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.fourthQtrTaxLiabilityAmt}
                onChange={handleNumberChange("fourthQtrTaxLiabilityAmt")}
              />
            </div>
          </div>
        </div>

        {/* IRS Payment Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">IRS Payment Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">IRS Payment Type</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.irsPaymentType}
                onChange={handleChange("irsPaymentType")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank Routing Number</label>
              <input
                type="text"
                className={inputStyles}
                value={formData.bankRoutingNum}
                onChange={handleChange("bankRoutingNum")}
                 placeholder="Bank Routing Number"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank Account Number</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.bankAccountNum}
                onChange={handleNumberChange("bankAccountNum")}
                placeholder="Bank Account Number"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <select
                className={selectStyles}
                value={formData.accountType}
                onChange={handleChange("accountType")}
              >
                {accountTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Phone</label>
              <input
                type="tel"
                className={inputStyles}
                value={formData.paymentPhone}   
                onChange={handleChange("paymentPhone")}
                placeholder="Enter Payment Phone"
              />
            </div>
          </div>
        </div>

        {/* Schedule A Information */}
        <div className={sectionStyles}>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Schedule A Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State Code</label>
              <select
                className={selectStyles}
                value={formData.scheduleAStateCd}
                onChange={handleChange("scheduleAStateCd")}
              >
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Taxable FUTA Wages</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.totTaxableFUTAwagesAmt}
                onChange={handleNumberChange("totTaxableFUTAwagesAmt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Credit Reduction Rate</label>
              <input
                type="number"
                step="0.001"
                className={inputStyles}
                value={formData.creditReductionRt}
                onChange={handleNumberChange("creditReductionRt")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Credit Reduction Amount</label>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                value={formData.creditReductionAmt}
                onChange={handleNumberChange("creditReductionAmt")}
              />
            </div>
          </div>
        </div>

        {/* Generated JSON Display */}
        {generatedJSON && (
          <div className={sectionStyles}>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Generated JSON</h2>
            <pre className="bg-gray-100 p-4 rounded-md overflow-auto max-h-96 text-sm">
              {generatedJSON}
            </pre>
            <button
              onClick={() => navigator.clipboard.writeText(generatedJSON)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
              Copy JSON to Clipboard
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          
         
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating...' : 'Create Form 940'}
          </button>
        </div>
      </div>
    </div>
  );
}