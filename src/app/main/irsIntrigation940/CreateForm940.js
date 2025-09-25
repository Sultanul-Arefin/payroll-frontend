import React, { useState } from "react";
import {
  Grid,
  Paper,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  RadioGroup,
  Radio,
  Button,
  CircularProgress,
  Box,
  Divider,
  Menu,
  Stack,
  FormHelperText,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function CreateForm940Mui() {
  const [formData, setFormData] = useState({
    // SequenceId re-added
    // sequenceId: "004",

    // Basic Info
    formType: "FORM940",
    taxYear: "",

    // Business Info
    phoneExt: "",
    businessType: "CORP",

    // Signing Authority
    signingAuthorityName: "",
    signingAuthorityPhone: "",
    businessMemberType: "",

    // Business Status
    isBusinessTerminated: false,
    isForeign: false,

    // US Address
    usAddressLine1: "",
    usAddressLine2: "",
    usCity: "",
    usState: "",
    usZip: "",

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
    onlineSignaturePIN: "",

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

    overPaymentRecoveryType: "",

    // IRS Payment
    irsPaymentType: "EFTPS",
    bankRoutingNum: "",
    accountType: "CHECKING",
    bankAccountNum: "",
    paymentPhone: "",

    // Schedule A
    scheduleAStateCd: "NY",
    totTaxableFUTAwagesAmt: 0,
    creditReductionRt: 0,
    creditReductionAmt: 0,
  });

  const [loading, setLoading] = useState(false);

  // Helpers
  const handleChange = (field) => (event) => {
    const value =
      event?.target?.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNumberChange = (field) => (event) => {
    const raw = event.target.value;
    // allow empty -> 0, otherwise parse
    const parsed = raw === "" ? 0 : parseFloat(raw);
    setFormData((prev) => ({ ...prev, [field]: isNaN(parsed) ? 0 : parsed }));
  };

  const generatePayload = () => {
    const payload = {
      Form940Records: [
        {
          SequenceId: formData.sequenceId || null,
          ReturnHeader: {
            ReturnType: formData.formType,
            TaxYr: formData.taxYear || null,
            Business: {
              PhoneExtn: formData.phoneExt || null,
              Fax: null,
              BusinessType: formData.businessType || null,
              SigningAuthority: {
                Name: formData.signingAuthorityName || null,
                Phone: formData.signingAuthorityPhone || null,
                BusinessMemberType: formData.businessMemberType || null,
              },
              KindOfEmployer: null,
              KindOfPayer: null,
              IsBusinessTerminated: !!formData.isBusinessTerminated,
              IsForeign: !!formData.isForeign,
              USAddress: {
                Address1: formData.usAddressLine1 || null,
                Address2: formData.usAddressLine2 || null,
                City: formData.usCity || null,
                State: formData.usState || null,
                ZipCd: formData.usZip || null,
              },
              ForeignAddress: formData.isForeign
                ? {
                    Address1: formData.foreignAddressLine1 || null,
                    Address2: formData.foreignAddressLine2 || null,
                    City: formData.foreignCity || null,
                    ProvinceOrStateNm: formData.foreignProvince || null,
                    Country: formData.foreignCountry || null,
                    PostalCd: formData.foreignPostalCode || null,
                  }
                : null,
            },
            IsThirdPartyDesignee: !!formData.isThirdPartyDesignee,
            ThirdPartyDesignee: formData.isThirdPartyDesignee
              ? {
                  Name: formData.thirdPartyName || null,
                  Phone: formData.thirdPartyPhone || null,
                  PIN: formData.thirdPartyPIN || null,
                }
              : null,
            SignatureDetails: {
              SignatureType: formData.signatureType || null,
              OnlineSignaturePIN:
                formData.signatureType === "ONLINE_SIGN_PIN"
                  ? { PIN: formData.onlineSignaturePIN || null }
                  : null,
              ReportingAgentPIN: null,
              Form8453EMP: null,
            },
          },
          ReturnData: {
            Form940: {
              IsPymtsMadeToEmployees: !!formData.isPymtsMadeToEmployees,
              OneStateCd: formData.oneStateCd || null,
              IsCreditReduction: !!formData.isCreditReduction,
              IsSuccessorEmployer: !!formData.isSuccessorEmployer,
              IsBusinessClosed: !!formData.isBusinessClosed,
              IsMultiState: !!formData.isMultiState,
              WagesAmt: formData.wagesAmt || 0,
              ExemptWagesAmt: formData.exemptWagesAmt || 0,
              IsFringeBenfs: !!formData.isFringeBenfs,
              IsGrpTermLifeIns: !!formData.isGrpTermLifeIns,
              IsRetrmntOrPension: !!formData.isRetrmntOrPension,
              IsDepCare: !!formData.isDepCare,
              IsOtherExempt: !!formData.isOtherExempt,
              TotDepositAmt: formData.totDepositAmt || 0,
              FirstQtrTaxLiabilityAmt: formData.firstQtrTaxLiabilityAmt || 0,
              SecondQtrTaxLiabilityAmt: formData.secondQtrTaxLiabilityAmt || 0,
              ThirdQtrTaxLiabilityAmt: formData.thirdQtrTaxLiabilityAmt || 0,
              FourthQtrTaxLiabilityAmt: formData.fourthQtrTaxLiabilityAmt || 0,
              OverPaymentRecoveryType: formData.overPaymentRecoveryType || null,
            },
            IRSPaymentType: formData.irsPaymentType || null,
            IRSPayment: {
              BankRoutingNum: formData.bankRoutingNum || null,
              AccountType: formData.accountType || null,
              BankAccountNum: formData.bankAccountNum || null,
              Phone: formData.paymentPhone || null,
            },
            FinalPayRoll: null,
            ScheduleA: [
              {
                StateCd: formData.scheduleAStateCd || null,
                TotTaxableFUTAwagesAmt: formData.totTaxableFUTAwagesAmt || 0,
                CreditReductionRt: formData.creditReductionRt || 0,
                CreditReductionAmt: formData.creditReductionAmt || 0,
              },
            ],
          },
        },
      ],
    };

    return payload;
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = generatePayload();
      // NOTE: replace endpoint with your real API
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT || ""}/irs/form940/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              localStorage.getItem("accessToken") || ""
            }`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const result = await response.json();
        toast.success(result.message);
      } else {
        const text = await response.text();
        throw new Error(
          `HTTP ${response.status} ${response.statusText} - ${
            text || "no details"
          }`
        );
      }
    } catch (error) {
      console.error("Submit Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Options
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
  const accountTypes = [
    "BusinessChecking",
    "BusinessSaving",
    "CHECKING",
    "SAVING",
  ];
  const overPaymentRecoveryTypes = ["REFUND", "APPLYTORETURN"];
  const states = [
    "AL",
    "AK",
    "AZ",
    "AR",
    "CA",
    "CO",
    "CT",
    "DE",
    "FL",
    "GA",
    "HI",
    "ID",
    "IL",
    "IN",
    "IA",
    "KS",
    "KY",
    "LA",
    "ME",
    "MD",
    "MA",
    "MI",
    "MN",
    "MS",
    "MO",
    "MT",
    "NE",
    "NV",
    "NH",
    "NJ",
    "NM",
    "NY",
    "NC",
    "ND",
    "OH",
    "OK",
    "OR",
    "PA",
    "RI",
    "SC",
    "SD",
    "TN",
    "TX",
    "UT",
    "VT",
    "VA",
    "WA",
    "WV",
    "WI",
    "WY",
  ];

  return (
    <Box sx={{ mx: "auto", p: 4 }}>
      <div className="flex justify-between items-center">
        <Typography variant="h5" gutterBottom>
          Create Form 940
        </Typography>
        <Button
          color="secondary"
          component={Link}
          variant="contained"
          to="/create-irs-form-940"
        >
          Help Docs
        </Button>
      </div>

      {/* Basic Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Basic Information
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Form Type</InputLabel>
              <Select
                value={formData.formType}
                label="Form Type"
                onChange={handleChange("formType")}
              >
                <MenuItem value="FORM940">FORM940</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Tax Year"
              type="number"
              fullWidth
              value={formData.taxYear}
              onChange={(e) =>
                setFormData((p) => ({ ...p, taxYear: e.target.value }))
              }
              placeholder="e.g., 2024"
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="Phone Extension"
              fullWidth
              value={formData.phoneExt}
              onChange={handleChange("phoneExt")}
            />
          </Grid>
        </Grid>
      </div>

      {/* Business Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Business Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Business Type</InputLabel>
              <Select
                value={formData.businessType}
                label="Business Type"
                onChange={handleChange("businessType")}
              >
                {businessTypes.map((b) => (
                  <MenuItem key={b} value={b}>
                    {b}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isBusinessTerminated}
                  onChange={handleChange("isBusinessTerminated")}
                />
              }
              label="Business Terminated"
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isForeign}
                  onChange={handleChange("isForeign")}
                />
              }
              label="Foreign Business"
            />
          </Grid>
        </Grid>
      </div>

      {/* Signing Authority */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Signing Authority
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Signing Authority Name"
              fullWidth
              value={formData.signingAuthorityName}
              onChange={handleChange("signingAuthorityName")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="Signing Authority Phone"
              fullWidth
              value={formData.signingAuthorityPhone}
              onChange={handleChange("signingAuthorityPhone")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Business Member Type</InputLabel>
              <Select
                value={formData.businessMemberType}
                label="Business Member Type"
                onChange={handleChange("businessMemberType")}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {businessMemberTypes.map((b) => (
                  <MenuItem key={b} value={b}>
                    {b}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </div>

      {/* Address Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          US Address
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Address Line 1"
              fullWidth
              value={formData.usAddressLine1}
              onChange={handleChange("usAddressLine1")}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Address Line 2"
              fullWidth
              value={formData.usAddressLine2}
              onChange={handleChange("usAddressLine2")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="City"
              fullWidth
              value={formData.usCity}
              onChange={handleChange("usCity")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>State</InputLabel>
              <Select
                value={formData.usState}
                label="State"
                onChange={handleChange("usState")}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {states.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="Zip Code"
              fullWidth
              value={formData.usZip}
              onChange={handleChange("usZip")}
            />
          </Grid>
        </Grid>

        {/* Foreign Address - conditional */}
        {formData.isForeign && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Foreign Address
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Foreign Address Line 1"
                  fullWidth
                  value={formData.foreignAddressLine1}
                  onChange={handleChange("foreignAddressLine1")}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Foreign Address Line 2"
                  fullWidth
                  value={formData.foreignAddressLine2}
                  onChange={handleChange("foreignAddressLine2")}
                />
              </Grid>

              <Grid item xs={12} sm={3}>
                <TextField
                  label="City"
                  fullWidth
                  value={formData.foreignCity}
                  onChange={handleChange("foreignCity")}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Province/State"
                  fullWidth
                  value={formData.foreignProvince}
                  onChange={handleChange("foreignProvince")}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Country"
                  fullWidth
                  value={formData.foreignCountry}
                  onChange={handleChange("foreignCountry")}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Postal Code"
                  fullWidth
                  value={formData.foreignPostalCode}
                  onChange={handleChange("foreignPostalCode")}
                />
              </Grid>
            </Grid>
          </>
        )}
      </div>

      {/* Third Party Designee */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Third Party Designee
        </Typography>

        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isThirdPartyDesignee}
              onChange={handleChange("isThirdPartyDesignee")}
            />
          }
          label="Has Third Party Designee"
        />

        {formData.isThirdPartyDesignee && (
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Third Party Name"
                fullWidth
                value={formData.thirdPartyName}
                onChange={handleChange("thirdPartyName")}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Third Party Phone"
                fullWidth
                value={formData.thirdPartyPhone}
                onChange={handleChange("thirdPartyPhone")}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Third Party PIN"
                fullWidth
                value={formData.thirdPartyPIN}
                onChange={handleChange("thirdPartyPIN")}
              />
            </Grid>
          </Grid>
        )}
      </div>

      {/* Signature Details */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Signature Details
        </Typography>

        <FormControl component="fieldset" sx={{ mb: 1 }}>
          <RadioGroup
            row
            aria-label="signatureType"
            name="signatureType"
            value={formData.signatureType}
            onChange={handleChange("signatureType")}
          >
            {signatureTypes.map((t) => (
              <FormControlLabel
                key={t}
                value={t}
                control={<Radio />}
                label={t}
              />
            ))}
          </RadioGroup>
          <FormHelperText>Select a signature type</FormHelperText>
        </FormControl>

        {formData.signatureType === "ONLINE_SIGN_PIN" && (
          <TextField
            label="Online Signature PIN"
            value={formData.onlineSignaturePIN}
            onChange={handleChange("onlineSignaturePIN")}
            fullWidth
          />
        )}
      </div>

      {/* Form 940 Tax Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Form 940 Tax Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isPymtsMadeToEmployees}
                  onChange={handleChange("isPymtsMadeToEmployees")}
                />
              }
              label="Payments Made to Employees"
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>One State Code</InputLabel>
              <Select
                value={formData.oneStateCd}
                label="One State Code"
                onChange={handleChange("oneStateCd")}
              >
                {states.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isCreditReduction}
                  onChange={handleChange("isCreditReduction")}
                />
              }
              label="Credit Reduction"
            />
          </Grid>

          <Grid item xs={12} sm={3}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isSuccessorEmployer}
                  onChange={handleChange("isSuccessorEmployer")}
                />
              }
              label="Successor Employer"
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isBusinessClosed}
                  onChange={handleChange("isBusinessClosed")}
                />
              }
              label="Business Closed"
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isMultiState}
                  onChange={handleChange("isMultiState")}
                />
              }
              label="Multi State"
            />
          </Grid>
        </Grid>
      </div>

      {/* Wage Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Wage Information
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Wages Amount"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.wagesAmt}
              onChange={handleNumberChange("wagesAmt")}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Exempt Wages Amount"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.exemptWagesAmt}
              onChange={handleNumberChange("exemptWagesAmt")}
            />
          </Grid>
        </Grid>
      </div>

      {/* Benefits Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Benefits Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isFringeBenfs}
                  onChange={handleChange("isFringeBenfs")}
                />
              }
              label="Fringe Benefits"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isGrpTermLifeIns}
                  onChange={handleChange("isGrpTermLifeIns")}
                />
              }
              label="Group Term Life Ins"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isRetrmntOrPension}
                  onChange={handleChange("isRetrmntOrPension")}
                />
              }
              label="Retirement/Pension"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isDepCare}
                  onChange={handleChange("isDepCare")}
                />
              }
              label="Dependent Care"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.isOtherExempt}
                  onChange={handleChange("isOtherExempt")}
                />
              }
              label="Other Exempt"
            />
          </Grid>
        </Grid>
      </div>

      {/* Tax Liability Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Tax Liability Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Total Deposit Amount"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.totDepositAmt}
              onChange={handleNumberChange("totDepositAmt")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Overpayment Recovery Type</InputLabel>
              <Select
                value={formData.overPaymentRecoveryType}
                label="Overpayment Recovery Type"
                onChange={handleChange("overPaymentRecoveryType")}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {overPaymentRecoveryTypes.map((o) => (
                  <MenuItem key={o} value={o}>
                    {o}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
              Quarterly Tax Liability
            </Typography>
          </Grid>

          <Grid item xs={12} sm={3}>
            <TextField
              label="First Quarter"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.firstQtrTaxLiabilityAmt}
              onChange={handleNumberChange("firstQtrTaxLiabilityAmt")}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              label="Second Quarter"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.secondQtrTaxLiabilityAmt}
              onChange={handleNumberChange("secondQtrTaxLiabilityAmt")}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              label="Third Quarter"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.thirdQtrTaxLiabilityAmt}
              onChange={handleNumberChange("thirdQtrTaxLiabilityAmt")}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              label="Fourth Quarter"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.fourthQtrTaxLiabilityAmt}
              onChange={handleNumberChange("fourthQtrTaxLiabilityAmt")}
            />
          </Grid>
        </Grid>
      </div>

      {/* IRS Payment Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          IRS Payment Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              label="IRS Payment Type"
              fullWidth
              value={formData.irsPaymentType}
              onChange={handleChange("irsPaymentType")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="Bank Routing Number"
              fullWidth
              value={formData.bankRoutingNum}
              onChange={handleChange("bankRoutingNum")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="Bank Account Number"
              fullWidth
              value={formData.bankAccountNum}
              onChange={(e) =>
                setFormData((p) => ({ ...p, bankAccountNum: e.target.value }))
              }
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Account Type</InputLabel>
              <Select
                value={formData.accountType}
                label="Account Type"
                onChange={handleChange("accountType")}
              >
                {accountTypes.map((a) => (
                  <MenuItem key={a} value={a}>
                    {a}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              label="Payment Phone"
              fullWidth
              value={formData.paymentPhone}
              onChange={handleChange("paymentPhone")}
            />
          </Grid>
        </Grid>
      </div>

      {/* Schedule A Information */}
      <div sx={{ p: 2, mb: 2 }} variant="outlined">
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Schedule A Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth>
              <InputLabel>State Code</InputLabel>
              <Select
                value={formData.scheduleAStateCd}
                label="State Code"
                onChange={handleChange("scheduleAStateCd")}
              >
                {states.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={3}>
            <TextField
              label="Total Taxable FUTA Wages"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.totTaxableFUTAwagesAmt}
              onChange={handleNumberChange("totTaxableFUTAwagesAmt")}
            />
          </Grid>

          <Grid item xs={12} sm={3}>
            <TextField
              label="Credit Reduction Rate"
              type="number"
              inputProps={{ step: "0.001" }}
              fullWidth
              value={formData.creditReductionRt}
              onChange={handleNumberChange("creditReductionRt")}
            />
          </Grid>

          <Grid item xs={12} sm={3}>
            <TextField
              label="Credit Reduction Amount"
              type="number"
              inputProps={{ step: "0.01" }}
              fullWidth
              value={formData.creditReductionAmt}
              onChange={handleNumberChange("creditReductionAmt")}
            />
          </Grid>
        </Grid>
      </div>

      {/* Action Buttons */}
      <Stack direction="row" spacing={2} justifyContent="center" sx={{ my: 2 }}>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            "Create Form 940"
          )}
        </Button>
      </Stack>
    </Box>
  );
}
