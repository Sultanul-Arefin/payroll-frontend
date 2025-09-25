import React, { useState } from "react";
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
  Checkbox,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function CreateForm() {
  const [formData, setFormData] = useState({
    // Return Header
    formType: "FORM941",
    taxYear: "2025",
    quarter: "Q1",

    // Business Info
    contactName: "",
    phone: "",
    phoneExt: "",
    businessType: "CORP",

    // Signing Authority
    signingAuthorityName: "",
    signingAuthorityPhone: "",
    businessMemberType: "TAXOFFICER",

    // Business Status
    isBusinessTerminated: false,
    isForeign: false,

    // US Address
    usAddressLine1: "",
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

    // Return Header Details
    kindOfEmployer: "NONEAPPLY",
    kindOfPayer: "REGULAR941",

    // Third Party Designee
    isThirdPartyDesignee: false,
    thirdPartyName: "",
    thirdPartyPhone: "",
    thirdPartyPIN: "",

    // Signature Details
    signatureType: "ONLINE_SIGN_PIN",
    onlineSignaturePIN: "",

    // Business Status Details
    isBusinessClosed: false,
    isBusinessTransferred: false,
    isSeasonalEmployer: false,

    // Form 941 Tax Details
    wagesNotSubjToSSMedcrTaxInd: false,
    taxableSocSecTipsAmt: 0,
    txblWageTipsSubjAddnlMedcrAmt: 0,
    taxOnSocialSecurityTipsAmt: 0,
    taxOnWageTipsSubjAddnlMedcrAmt: 0,
    taxOnUnreportedTips3121qAmt: 0,
    currentQtrFractionsCentsAmt: 0,
    currentQuarterSickPaymentAmt: 0,
    currQtrTipGrpTermLifeInsAdjAmt: 0,
    overpaidAmt: 0,
    overPaymentRecoveryType: null,

    // IRS Payment
    irsPaymentType: "EFTPS",
    bankRoutingNum: "",
    accountType: "CHECKING",
    bankAccountNum: "",
    paymentPhone: "",

    // Deposit Schedule
    depositorType: "NONE",
    taxLiabilityMonth1: 0,
    taxLiabilityMonth2: 0,
    taxLiabilityMonth3: 0,
    totalQuarterTaxLiabilityAmt: 0,
  });

  const [loading, setLoading] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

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
    setFormData({
      ...formData,
      [field]: parseFloat(event.target.value) || 0,
    });
  };

  const calculateTotalTaxLiability = () => {
    const total =
      formData.taxLiabilityMonth1 +
      formData.taxLiabilityMonth2 +
      formData.taxLiabilityMonth3;
    setFormData({
      ...formData,
      totalQuarterTaxLiabilityAmt: total,
    });
  };

  const generatePayload = () => {
    return {
      Form941Records: [
        {
          ReturnHeader: {
            ReturnType: formData.formType,
            TaxYr: formData.taxYear,
            Qtr: formData.quarter,
            Business: {
              ContactNm: formData.contactName,
              Phone: formData.phone,
              PhoneExtn: formData.phoneExt,
              BusinessType: formData.businessType,
              SigningAuthority: {
                Name: formData.signingAuthorityName,
                Phone: formData.signingAuthorityPhone,
                BusinessMemberType: formData.businessMemberType,
              },
              IsBusinessTerminated: formData.isBusinessTerminated,
              IsForeign: formData.isForeign,
              USAddress: {
                Address1: formData.usAddressLine1,
                City: formData.usCity,
                State: formData.usState,
                ZipCd: formData.usZip,
              },
              ForeignAddress: formData.isForeign
                ? {
                    Address1: formData.foreignAddressLine1,
                    Address2: formData.foreignAddressLine2,
                    City: formData.foreignCity,
                    ProvinceOrStateNm: formData.foreignProvince,
                    Country: formData.foreignCountry,
                    PostalCd: formData.foreignPostalCode,
                  }
                : null,
              ReturnHeader: {
                KindOfEmployer: formData.kindOfEmployer,
                KindOfPayer: formData.kindOfPayer,
                IsBusinessTerminated: formData.isBusinessTerminated,
              },
            },
            IsThirdPartyDesignee: formData.isThirdPartyDesignee,
            ThirdPartyDesignee: formData.isThirdPartyDesignee
              ? {
                  Name: formData.thirdPartyName,
                  Phone: formData.thirdPartyPhone,
                  PIN: formData.thirdPartyPIN,
                }
              : {
                  Name: null,
                  Phone: null,
                  PIN: null,
                },
            SignatureDetails: {
              SignatureType: formData.signatureType,
              OnlineSignaturePIN:
                formData.signatureType === "ONLINE_SIGN_PIN"
                  ? {
                      PIN: formData.onlineSignaturePIN,
                    }
                  : null,
            },
            BusinessStatusDetails: {
              IsBusinessClosed: formData.isBusinessClosed,
              IsBusinessTransferred: formData.isBusinessTransferred,
              IsSeasonalEmployer: formData.isSeasonalEmployer,
            },
          },
          ReturnData: {
            Form941: {
              WagesNotSubjToSSMedcrTaxInd: formData.wagesNotSubjToSSMedcrTaxInd,
              TaxableSocSecTipsAmt_Col1: formData.taxableSocSecTipsAmt,
              TxblWageTipsSubjAddnlMedcrAmt_Col1:
                formData.txblWageTipsSubjAddnlMedcrAmt,
              TaxOnSocialSecurityTipsAmt_Col2:
                formData.taxOnSocialSecurityTipsAmt,
              TaxOnWageTipsSubjAddnlMedcrAmt_Col2:
                formData.taxOnWageTipsSubjAddnlMedcrAmt,
              TaxOnUnreportedTips3121qAmt: formData.taxOnUnreportedTips3121qAmt,
              CurrentQtrFractionsCentsAmt: formData.currentQtrFractionsCentsAmt,
              CurrentQuarterSickPaymentAmt:
                formData.currentQuarterSickPaymentAmt,
              CurrQtrTipGrpTermLifeInsAdjAmt:
                formData.currQtrTipGrpTermLifeInsAdjAmt,
              OverpaidAmt: formData.overpaidAmt,
              OverPaymentRecoveryType: formData.overPaymentRecoveryType,
            },
            IRSPaymentType: formData.irsPaymentType,
            IRSPayment: {
              BankRoutingNum: formData.bankRoutingNum,
              AccountType: formData.accountType,
              BankAccountNum: formData.bankAccountNum,
              Phone: formData.paymentPhone,
            },
            DepositScheduleType: {
              DepositorType: formData.depositorType,
              MonthlyDepositor:
                formData.depositorType === "MONTHLY"
                  ? {
                      TaxLiabilityMonth1: formData.taxLiabilityMonth1,
                      TaxLiabilityMonth2: formData.taxLiabilityMonth2,
                      TaxLiabilityMonth3: formData.taxLiabilityMonth3,
                    }
                  : null,
              SemiWeeklyDepositor: null,
              TotalQuarterTaxLiabilityAmt: formData.totalQuarterTaxLiabilityAmt,
            },
          },
        },
      ],
    };
  };

  const accessToken = localStorage.getItem("accessToken");

  const handleSubmit = async () => {
    setLoading(true);
    setSubmitResult(null);

    try {
      const payload = generatePayload();
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form941/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const result = await response.json();
        setSubmitResult({
          type: "success",
          message: "Form 941 created successfully!",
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

  const quarters = ["Q1", "Q2", "Q3", "Q4"];
  const businessTypes = ["ESTE", "PART", "CORP", "EORG", "SPRO"];
  const businessMemberTypes = [
    "TAXOFFICER",
    "Member",
    "Director",
    "Chairman",
    "Partner",
  ];
  const kindOfEmployerOptions = [
    "FEDERALGOVT",
    "STATEORLOCAL501C",
    "NONGOVT501C",
    "STATEORLOCALNON501C",
    "NONEAPPLY",
  ];
  const kindOfPayerOptions = [
    "REGULAR941",
    "REGULAR944",
    "AGRICULTURAL943",
    "HOUSEHOLD",
    "MILITARY",
    "MEDICAREQUALGOVEM",
    "RAILROADFORMCT1",
  ];
  const signatureTypes = [
    "ONLINE_SIGN_PIN",
    "FORM_8453_EMP",
    "REPORTING_AGENT",
    "ERO",
  ];
  const accountTypes = ["CHECKING", "SAVING"];
  const depositorTypes = ["NONE", "BMINTAXLIABILITY", "MONTHLY", "SEMIWEEKLY"];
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
    <Box
      sx={{
        mx: "auto",
        p: 4,
      }}
    >
      <div className="flex justify-between items-center">
        <Typography variant="h5" gutterBottom>
          Create Form 941
        </Typography>

        <Button
          color="secondary"
          component={Link}
          variant="contained"
          to="/create-irs-form-941"
        >
          Help Docs
        </Button>
      </div>

      {submitResult && (
        <Alert severity={submitResult.type} sx={{ mb: 3 }}>
          {submitResult.message}
        </Alert>
      )}

      {/* Return Header */}
      <Typography variant="h6" mt={4} mb={2}>
        Return Header
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Form Type</InputLabel>
            <Select
              value={formData.formType}
              onChange={handleChange("formType")}
              label="Form Type"
            >
              {["FORM941"].map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Tax Year"
            type="number"
            value={formData.taxYear}
            onChange={handleChange("taxYear")}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Quarter</InputLabel>
            <Select
              value={formData.quarter}
              onChange={handleChange("quarter")}
              label="Quarter"
            >
              {quarters.map((q) => (
                <MenuItem key={q} value={q}>
                  {q}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Business Information */}
      <Typography variant="h6" mb={2}>
        Business Information
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Contact Name"
            value={formData.contactName}
            onChange={handleChange("contactName")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Phone"
            value={formData.phone}
            onChange={handleChange("phone")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Phone Extension"
            value={formData.phoneExt}
            onChange={handleChange("phoneExt")}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Business Type</InputLabel>
            <Select
              value={formData.businessType}
              onChange={handleChange("businessType")}
              label="Business Type"
            >
              {businessTypes.map((b) => (
                <MenuItem key={b} value={b}>
                  {b}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Kind of Employer</InputLabel>
            <Select
              value={formData.kindOfEmployer}
              onChange={handleChange("kindOfEmployer")}
              label="Kind of Employer"
            >
              {kindOfEmployerOptions.map((k) => (
                <MenuItem key={k} value={k}>
                  {k}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Kind of Payer</InputLabel>
            <Select
              value={formData.kindOfPayer}
              onChange={handleChange("kindOfPayer")}
              label="Kind of Payer"
            >
              {kindOfPayerOptions.map((k) => (
                <MenuItem key={k} value={k}>
                  {k}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {/* Business Status Checkboxes */}
      <Box sx={{ mt: 3 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isBusinessTerminated}
              onChange={handleChange("isBusinessTerminated")}
            />
          }
          label="Business Terminated"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isForeign}
              onChange={handleChange("isForeign")}
            />
          }
          label="Foreign Business"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isBusinessClosed}
              onChange={handleChange("isBusinessClosed")}
            />
          }
          label="Business Closed"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isBusinessTransferred}
              onChange={handleChange("isBusinessTransferred")}
            />
          }
          label="Business Transferred"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.isSeasonalEmployer}
              onChange={handleChange("isSeasonalEmployer")}
            />
          }
          label="Seasonal Employer"
        />
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Signing Authority */}
      <Typography variant="h6" mb={2}>
        Signing Authority
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Signing Authority Name"
            value={formData.signingAuthorityName}
            onChange={handleChange("signingAuthorityName")}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Signing Authority Phone"
            value={formData.signingAuthorityPhone}
            onChange={handleChange("signingAuthorityPhone")}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Business Member Type</InputLabel>
            <Select
              value={formData.businessMemberType}
              onChange={handleChange("businessMemberType")}
              label="Business Member Type"
            >
              {businessMemberTypes.map((b) => (
                <MenuItem key={b} value={b}>
                  {b}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Address Information */}
      <Typography variant="h6" mb={2}>
        Address Information
      </Typography>
      <Grid container spacing={4}>
        {/* US Address */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" gutterBottom>
            US Address
          </Typography>
          <TextField
            fullWidth
            label="Address Line 1"
            value={formData.usAddressLine1}
            onChange={handleChange("usAddressLine1")}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="City"
            value={formData.usCity}
            onChange={handleChange("usCity")}
            sx={{ mb: 2 }}
          />
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>State</InputLabel>
                <Select
                  value={formData.usState}
                  onChange={handleChange("usState")}
                  label="State"
                >
                  {states.map((state) => (
                    <MenuItem key={state} value={state}>
                      {state}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Zip Code"
                value={formData.usZip}
                onChange={handleChange("usZip")}
              />
            </Grid>
          </Grid>
        </Grid>

        {/* Foreign Address */}
        {formData.isForeign && (
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom>
              Foreign Address
            </Typography>
            <TextField
              fullWidth
              label="Address Line 1"
              value={formData.foreignAddressLine1}
              onChange={handleChange("foreignAddressLine1")}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Address Line 2"
              value={formData.foreignAddressLine2}
              onChange={handleChange("foreignAddressLine2")}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="City"
              value={formData.foreignCity}
              onChange={handleChange("foreignCity")}
              sx={{ mb: 2 }}
            />
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label="Province/State"
                  value={formData.foreignProvince}
                  onChange={handleChange("foreignProvince")}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label="Country"
                  value={formData.foreignCountry}
                  onChange={handleChange("foreignCountry")}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label="Postal Code"
                  value={formData.foreignPostalCode}
                  onChange={handleChange("foreignPostalCode")}
                />
              </Grid>
            </Grid>
          </Grid>
        )}
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Third Party Designee */}
      <Typography variant="h6" mb={2}>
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
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Third Party Name"
              value={formData.thirdPartyName}
              onChange={handleChange("thirdPartyName")}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Third Party Phone"
              value={formData.thirdPartyPhone}
              onChange={handleChange("thirdPartyPhone")}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Third Party PIN"
              value={formData.thirdPartyPIN}
              onChange={handleChange("thirdPartyPIN")}
            />
          </Grid>
        </Grid>
      )}

      <Divider sx={{ my: 4 }} />

      {/* Signature Type */}
      <Typography variant="h6" mb={2}>
        Signature Type
      </Typography>
      <FormControl component="fieldset">
        <FormLabel component="legend">Choose one</FormLabel>
        <RadioGroup
          row
          name="signatureType"
          value={formData.signatureType}
          onChange={handleChange("signatureType")}
        >
          {signatureTypes.map((type) => (
            <FormControlLabel
              key={type}
              value={type}
              control={<Radio />}
              label={type}
            />
          ))}
        </RadioGroup>
      </FormControl>
      {formData.signatureType === "ONLINE_SIGN_PIN" && (
        <TextField
          fullWidth
          label="Online Signature PIN"
          value={formData.onlineSignaturePIN}
          onChange={handleChange("onlineSignaturePIN")}
          sx={{ mt: 2, maxWidth: 300 }}
        />
      )}

      <Divider sx={{ my: 4 }} />

      {/* Tax Information */}
      <Typography variant="h6" mb={2}>
        Tax Information
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.wagesNotSubjToSSMedcrTaxInd}
                onChange={handleChange("wagesNotSubjToSSMedcrTaxInd")}
              />
            }
            label="Wages Not Subject to SS/Medicare Tax"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Taxable Social Security Tips Amount"
            type="number"
            value={formData.taxableSocSecTipsAmt}
            onChange={handleNumberChange("taxableSocSecTipsAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Taxable Wage Tips Subject to Additional Medicare"
            type="number"
            value={formData.txblWageTipsSubjAddnlMedcrAmt}
            onChange={handleNumberChange("txblWageTipsSubjAddnlMedcrAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Tax on Social Security Tips Amount"
            type="number"
            value={formData.taxOnSocialSecurityTipsAmt}
            onChange={handleNumberChange("taxOnSocialSecurityTipsAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Tax on Wage Tips Subject to Additional Medicare"
            type="number"
            value={formData.taxOnWageTipsSubjAddnlMedcrAmt}
            onChange={handleNumberChange("taxOnWageTipsSubjAddnlMedcrAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Tax on Unreported Tips"
            type="number"
            value={formData.taxOnUnreportedTips3121qAmt}
            onChange={handleNumberChange("taxOnUnreportedTips3121qAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Current Quarter Fractions Cents"
            type="number"
            value={formData.currentQtrFractionsCentsAmt}
            onChange={handleNumberChange("currentQtrFractionsCentsAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Current Quarter Sick Payment"
            type="number"
            value={formData.currentQuarterSickPaymentAmt}
            onChange={handleNumberChange("currentQuarterSickPaymentAmt")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Current Quarter Group Term Life Insurance Adjustment"
            type="number"
            value={formData.currQtrTipGrpTermLifeInsAdjAmt}
            onChange={handleNumberChange("currQtrTipGrpTermLifeInsAdjAmt")}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Overpaid Amount"
            type="number"
            value={formData.overpaidAmt}
            onChange={handleNumberChange("overpaidAmt")}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth>
            <InputLabel>Over Payment Recovery Type</InputLabel>
            <Select
              value={formData.overPaymentRecoveryType || ""}
              onChange={handleChange("overPaymentRecoveryType")}
              label="Over Payment Recovery Type"
            >
              <MenuItem value="">None</MenuItem>
              {overPaymentRecoveryTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* IRS Payment Information */}
      <Typography variant="h6" mb={2}>
        IRS Payment Information
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="IRS Payment Type"
            value={formData.irsPaymentType}
            onChange={handleChange("irsPaymentType")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Bank Routing Number"
            value={formData.bankRoutingNum}
            onChange={handleChange("bankRoutingNum")}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Account Type</InputLabel>
            <Select
              value={formData.accountType}
              onChange={handleChange("accountType")}
              label="Account Type"
            >
              {accountTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Bank Account Number"
            value={formData.bankAccountNum}
            onChange={handleChange("bankAccountNum")}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Payment Phone"
            value={formData.paymentPhone}
            onChange={handleChange("paymentPhone")}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Deposit Schedule */}
      <Typography variant="h6" mb={2}>
        Deposit Schedule
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth>
            <InputLabel>Depositor Type</InputLabel>
            <Select
              value={formData.depositorType}
              onChange={handleChange("depositorType")}
              label="Depositor Type"
            >
              {depositorTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        {formData.depositorType === "MONTHLY" && (
          <>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Tax Liability Month 1"
                type="number"
                value={formData.taxLiabilityMonth1}
                onChange={handleNumberChange("taxLiabilityMonth1")}
                onBlur={calculateTotalTaxLiability}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Tax Liability Month 2"
                type="number"
                value={formData.taxLiabilityMonth2}
                onChange={handleNumberChange("taxLiabilityMonth2")}
                onBlur={calculateTotalTaxLiability}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Tax Liability Month 3"
                type="number"
                value={formData.taxLiabilityMonth3}
                onChange={handleNumberChange("taxLiabilityMonth3")}
                onBlur={calculateTotalTaxLiability}
              />
            </Grid>
          </>
        )}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Total Quarter Tax Liability"
            type="number"
            value={formData.totalQuarterTaxLiabilityAmt}
            onChange={handleNumberChange("totalQuarterTaxLiabilityAmt")}
          />
        </Grid>
      </Grid>

      {/* Submit Button */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 4 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : null}
        >
          {loading ? "Creating..." : "Create Form 941"}
        </Button>
      </Box>
    </Box>
  );
}
