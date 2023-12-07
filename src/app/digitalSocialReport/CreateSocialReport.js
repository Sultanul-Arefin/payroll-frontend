import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import React from "react";

export default function CreateSocialReport() {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const years = ["2020", "2021", "2022", "2023", "2024"];

  const [month, setMonth] = React.useState("");
  const [year, setYear] = React.useState("");
  return (
    <Paper className="m-24 min-h-[80vh] p-24">
      <h2 className="text-xl font-semibold text-navy">
        Government Deduction and Contribution Report
      </h2>
      <form className="mt-16">
        <div className="mb-16 grid md:grid-cols-2 gap-12">
          <TextField fullWidth label="Company Name" />
          <TextField fullWidth label="Address" />
          <TextField fullWidth label="Contact Phone No" />
          <TextField fullWidth label="Company Government No" />
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Select Period</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={month}
              label="Select Period"
              onChange={(e) => setMonth(e.target.value)}
            >
              {months.map((m) => (
                <MenuItem value={m} key={m}>
                  {m}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Select Year</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={year}
              label="Select Year"
              onChange={(e) => setYear(e.target.value)}
            >
              {years.map((y) => (
                <MenuItem key={y} value={y}>
                  {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField fullWidth label="Bank Name" />
          <TextField fullWidth label="BIC/Swift Code" />
          <TextField fullWidth label="IBAN/Account No" />
          <TextField fullWidth label="Email" />
        </div>
        <Button variant="contained" color="secondary">
          Preview
        </Button>
      </form>
    </Paper>
  );
}
