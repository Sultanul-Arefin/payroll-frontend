import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const taxTypes = [
  { value: "Form 940", label: "Form 940" },
  { value: "Form 941", label: "Form 941" },
];

const paymentModes = [
  { value: "manual", label: "Manual" },
//   { value: "automatic", label: "Automatic" },
//   { value: "scheduled", label: "Scheduled" },
];

export default function RecordPayments() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    taxType: "",
    amount: "",
    taxPeriod: "",
    paymentDate: null,
    paymentMode: "manual",
    eftpsConfirmationNumber: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
  };

  const handleDateChange = (date) => {
    setFormData({
      ...formData,
      paymentDate: date,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const submitData = new FormData();
    submitData.append("tax_type", formData.taxType);
    submitData.append("amount", formData.amount);
    submitData.append("period", formData.taxPeriod);
    submitData.append(
      "payment_date",
      formData.paymentDate
        ? formData.paymentDate.toISOString().split("T")[0]
        : ""
    );
    submitData.append("payment_mode", formData.paymentMode);
    submitData.append("confirmation_number", formData.eftpsConfirmationNumber);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: submitData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/eftps/manual-pay`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        setLoading(false);
        if (jsonResponse.status === "success") {
          toast.success(
            jsonResponse.message || "EFTPS payment recorded successfully!"
          );
          // Reset form
          setFormData({
            taxType: "",
            amount: "",
            taxPeriod: "",
            paymentDate: null,
            paymentMode: "manual",
            eftpsConfirmationNumber: "",
          });
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message || "Failed to record payment");
          }
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        toast.error("An error occurred while recording the payment");
      });
  };

  const isFormValid = () => {
    return (
      formData.taxType &&
      formData.amount &&
      formData.taxPeriod &&
      formData.paymentDate &&
      formData.paymentMode &&
      formData.eftpsConfirmationNumber
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
        <Card
          elevation={0}
          sx={{ bgcolor: "#f8f9fa", border: "1px solid #e9ecef" }}
        >
          <CardContent sx={{ p: 4 }}>
            <Typography
              variant="h4"
              component="h1"
              gutterBottom
              sx={{ fontWeight: "bold", mb: 4 }}
            >
              Record EFTPS Payment
            </Typography>

            <form onSubmit={handleSubmit}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {/* Tax Type */}
                <FormControl fullWidth>
                  <InputLabel>Select Tax Type</InputLabel>
                  <Select
                    value={formData.taxType}
                    onChange={handleInputChange("taxType")}
                    label="Select Tax Type"
                    displayEmpty
                  >
                    {taxTypes.map((type) => (
                      <MenuItem key={type.value} value={type.value}>
                        {type.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Amount */}
                <TextField
                  fullWidth
                  label="Amount ($)"
                  type="number"
                  value={formData.amount}
                  onChange={handleInputChange("amount")}
                  placeholder="Enter amount paid"
                  inputProps={{ step: "0.01", min: "0" }}
                />

                {/* Tax Period */}
                <TextField
                  fullWidth
                  label="Tax Period"
                  value={formData.taxPeriod}
                  onChange={handleInputChange("taxPeriod")}
                  placeholder="e.g., 2024-Q2"
                />

                {/* Payment Date */}
                <DatePicker
                  label="Payment Date"
                  value={formData.paymentDate}
                  onChange={handleDateChange}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />

                {/* Payment Mode */}
                <FormControl fullWidth>
                  <InputLabel>Payment Mode</InputLabel>
                  <Select
                    value={formData.paymentMode}
                    onChange={handleInputChange("paymentMode")}
                    label="Payment Mode"
                  >
                    {paymentModes.map((mode) => (
                      <MenuItem key={mode.value} value={mode.value}>
                        {mode.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* EFTPS Confirmation Number */}
                <TextField
                  fullWidth
                  label="EFTPS Confirmation Number"
                  value={formData.eftpsConfirmationNumber}
                  onChange={handleInputChange("eftpsConfirmationNumber")}
                  placeholder="Enter EFTPS confirmation number"
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={!isFormValid() || loading}
                  sx={{
                    bgcolor: "#4caf50",
                    color: "white",
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    "&:hover": {
                      bgcolor: "#45a049",
                    },
                    "&:disabled": {
                      bgcolor: "#cccccc",
                    },
                  }}
                >
                  {loading ? "Saving..." : "Save EFTPS Payment"}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </LocalizationProvider>
  );
}
