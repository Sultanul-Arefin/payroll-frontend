"use client";
import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Grid,
  Paper,
  Button,
  MenuItem,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import axios from "axios";

const CreateForm940 = () => {
  const [formData, setFormData] = useState({
    // ReturnHeader
    sequenceId: "004",
    taxYear: "2024",
    businessType: "CORP",
    signingAuthorityName: "",
    signingAuthorityPhone: "",
    businessMemberType: "CORPORATESECRETARY",
    kindOfEmployer: null,
    kindOfPayer: null,
    isBusinessTerminated: false,
    isForeign: false,
    address1: "",
    address2: "",
    city: "",
    state: "",
    zipCd: "",

    // ReturnData.Form940
    isPymtsMadeToEmployees: false,
    oneStateCd: "NY",
    isCreditReduction: false,
    isSuccessorEmployer: false,
    isBusinessClosed: false,
    isMultiState: false,

    wagesAmt: "",
    exemptWagesAmt: "",

    isFringeBenfs: false,
    isGrpTermLifeIns: false,
    isRetrmntOrPension: false,
    isDepCare: false,
    isOtherExempt: false,

    totDepositAmt: "",
    firstQtrTaxLiabilityAmt: "",
    secondQtrTaxLiabilityAmt: "",
    thirdQtrTaxLiabilityAmt: "",
    fourthQtrTaxLiabilityAmt: "",

    overPaymentRecoveryType: null,

    // IRS Payment
    irsPaymentType: "EFTPS",
    taxTypeCode: "94001",
    paymentAmount: "",
    paymentDate: "",
    accountType: "BusinessChecking",

    // Schedule A
    scheduleStateCd: "NY",
    totTaxableFUTAwagesAmt: "",
    creditReductionRt: "",
    creditReductionAmt: "",
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleCheckboxChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.checked }));
  };

  const generatePayload = () => ({
    Form940Records: [
      {
        SequenceId: formData.sequenceId,
        ReturnHeader: {
          ReturnType: "FORM940",
          TaxYr: formData.taxYear,
          Business: {
            PhoneExtn: null,
            Fax: null,
            BusinessType: formData.businessType,
            SigningAuthority: {
              Name: formData.signingAuthorityName,
              Phone: formData.signingAuthorityPhone,
              BusinessMemberType: formData.businessMemberType,
            },
            KindOfEmployer: formData.kindOfEmployer,
            KindOfPayer: formData.kindOfPayer,
            IsBusinessTerminated: formData.isBusinessTerminated,
            IsForeign: formData.isForeign,
            USAddress: {
              Address1: formData.address1,
              Address2: formData.address2 || null,
              City: formData.city,
              State: formData.state,
              ZipCd: formData.zipCd,
            },
            ForeignAddress: null,
          },
          IsThirdPartyDesignee: false,
          ThirdPartyDesignee: null,
          SignatureDetails: {
            SignatureType: "ONLINE_SIGN_PIN",
            OnlineSignaturePIN: {
              PIN: "6097583142",
            },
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

            WagesAmt: Number(formData.wagesAmt),
            ExemptWagesAmt: Number(formData.exemptWagesAmt),

            IsFringeBenfs: formData.isFringeBenfs,
            IsGrpTermLifeIns: formData.isGrpTermLifeIns,
            IsRetrmntOrPension: formData.isRetrmntOrPension,
            IsDepCare: formData.isDepCare,
            IsOtherExempt: formData.isOtherExempt,

            TotDepositAmt: Number(formData.totDepositAmt),

            FirstQtrTaxLiabilityAmt: Number(formData.firstQtrTaxLiabilityAmt),
            secondQtrTaxLiabilityAmt: Number(formData.secondQtrTaxLiabilityAmt),
            ThirdQtrTaxLiabilityAmt: Number(formData.thirdQtrTaxLiabilityAmt),
            FourthQtrTaxLiabilityAmt: Number(formData.fourthQtrTaxLiabilityAmt),

            OverPaymentRecoveryType: formData.overPaymentRecoveryType || null,
          },
          IRSPaymentType: formData.irsPaymentType,
          IRSPayment: {
            TaxTypeCode: formData.taxTypeCode,
            PaymentAmount: Number(formData.paymentAmount),
            PaymentDate: formData.paymentDate,
            AccountType: formData.accountType,
          },
          FinalPayRoll: null,
          ScheduleA: [
            {
              StateCd: formData.scheduleStateCd,
              TotTaxableFUTAwagesAmt: Number(formData.totTaxableFUTAwagesAmt),
              CreditReductionRt: Number(formData.creditReductionRt),
              CreditReductionAmt: Number(formData.creditReductionAmt),
            },
          ],
        },
      },
    ],
  });

  const handleSubmit = async () => {
    try {
      const payload = generatePayload();
      const token = localStorage.getItem("accessToken");
      const response = await axios.post(
        `${process.env.REACT_APP_API_ROOT}/irs/form940/create`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("Success:", response.data);
      alert("Form 940 Created Successfully");
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert("Failed to create Form 940");
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 5 }}>
        <Typography variant="h4" gutterBottom>
          Create Form 940 - Complete
        </Typography>

        <Grid container spacing={2}>
          {/* Example: Business Info */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Business Address"
              value={formData.address1}
              onChange={handleChange("address1")}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="City"
              value={formData.city}
              onChange={handleChange("city")}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="State"
              value={formData.state}
              onChange={handleChange("state")}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Zip Code"
              value={formData.zipCd}
              onChange={handleChange("zipCd")}
            />
          </Grid>

          {/* Wages */}
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Total Wages"
              type="number"
              value={formData.wagesAmt}
              onChange={handleChange("wagesAmt")}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Exempt Wages"
              type="number"
              value={formData.exemptWagesAmt}
              onChange={handleChange("exemptWagesAmt")}
            />
          </Grid>

          {/* Quarters */}
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Q1 Liability"
              type="number"
              value={formData.firstQtrTaxLiabilityAmt}
              onChange={handleChange("firstQtrTaxLiabilityAmt")}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Q2 Liability"
              type="number"
              value={formData.secondQtrTaxLiabilityAmt}
              onChange={handleChange("secondQtrTaxLiabilityAmt")}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Q3 Liability"
              type="number"
              value={formData.thirdQtrTaxLiabilityAmt}
              onChange={handleChange("thirdQtrTaxLiabilityAmt")}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Q4 Liability"
              type="number"
              value={formData.fourthQtrTaxLiabilityAmt}
              onChange={handleChange("fourthQtrTaxLiabilityAmt")}
            />
          </Grid>

          {/* IRS Payment */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Payment Amount"
              type="number"
              value={formData.paymentAmount}
              onChange={handleChange("paymentAmount")}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="date"
              label="Payment Date"
              InputLabelProps={{ shrink: true }}
              value={formData.paymentDate}
              onChange={handleChange("paymentDate")}
            />
          </Grid>
        </Grid>

        <Button
          sx={{ mt: 3 }}
          variant="contained"
          color="primary"
          onClick={handleSubmit}
        >
          Submit Form 940
        </Button>
      </Paper>
    </Container>
  );
};

export default CreateForm940;
