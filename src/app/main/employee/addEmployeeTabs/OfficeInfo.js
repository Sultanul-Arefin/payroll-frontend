import React, { useState } from "react";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

export default function OfficeInfo({
  departments,
  designations,
  employees,
  setDepartment,
  setDesignation,
  setAssign,
}) {
  const [fixed, isFixed] = useState(false);
  return (
    <div>
      <div>
        <Typography variant="h6" className="font-semibold mb-16">
          Company Information
        </Typography>
        <div className="grid sm:grid-cols-2 gap-16">
          <TextField label="Enter Company Id" name="company_id" />
          <TextField name="joining_date" type="date" />
          <FormControl fullWidth>
            <InputLabel id="department-label">Enter Department</InputLabel>
            <Select
              defaultValue=""
              labelId="department-label"
              id="department_id"
              label="Enter Department"
              onChange={(e) => setDepartment(e.target.value)}
            >
              {departments.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="designation-label">Enter Designation</InputLabel>
            <Select
              defaultValue=""
              labelId="designation-label"
              id="designation_id"
              label="Enter Designation"
              onChange={(e) => setDesignation(e.target.value)}
            >
              {designations.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="assign-label">Assign To</InputLabel>
            <Select
              defaultValue=""
              onChange={(e) => setAssign(e.target.value)}
              labelId="assign-label"
              id="assign_to"
              label="Assign To"
            >
              {employees.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="gender-label">Payslip Type</InputLabel>
            <Select
              defaultValue=""
              onChange={(e) => setGender(e.target.value)}
              labelId="gender-label"
              name="gender"
              id="gender"
              label="Payslip Type"
              required
            >
              <MenuItem value={0}>Universal</MenuItem>
              <MenuItem value={1}>French</MenuItem>
            </Select>
          </FormControl>
        </div>
        <div>
          <Typography variant="h6" className="font-semibold my-16">
            Account Information
          </Typography>
          <div className="grid sm:grid-cols-2 gap-16">
            <TextField label="Enter Email" name="email" type="text" />
            <TextField label="Enter Password" name="password" type="password" />
          </div>
        </div>
        <div>
          <Typography variant="h6" className="font-semibold my-16">
            Bank Information
          </Typography>
          <div className="grid sm:grid-cols-2 gap-16">
            <TextField label="Enter Bank Name" name="bank_name" />
            <TextField label="Enter Swift Code" name="bank_bic_or_swift_code" />
            <TextField
              label="Enter Account Number"
              name="bank_iban_or_account_no"
            />
          </div>
        </div>
        <div>
          <Typography variant="h6" className="font-semibold my-16">
            Wages Setup(This is minimum wage setup for company edit for
            individual staff setup)
          </Typography>
          <div className="flex flex-col sm:flex-row gap-16 text-[14px] mb-16">
            <div className="flex items-center gap-4 w-1/2">
              <input
                checked={fixed}
                type="checkbox"
                id="role"
                name="role"
                onChange={(e) => isFixed(e.target.checked)}
              />
              <p>Wages Setup(Fixed Pay)</p>
            </div>
            {fixed && <TextField label="Enter Amount" className="w-full sm:w-1/2" />}
          </div>

          <div className="grid sm:grid-cols-2 gap-16">
            <TextField
              label="ORDINARY TIME RATE (PER HR):"
              name="MATERNITY LEAVE RATE (PER HR):"
            />
            <TextField
              label="MATERNITY LEAVE RATE (PER HR):"
              name="MATERNITY LEAVE RATE (PER HR):"
            />
            <TextField
              label="PAID SICK LEAVE RATE (PER HR):"
              name="PAID SICK LEAVE RATE (PER HR):"
            />
            <TextField
              label="UNPAID SICK LEAVE RATE (PER HR):"
              name="UNPAID SICK LEAVE RATE (PER HR):"
            />
            <TextField label="ABSENT:" name="ABSENT:" />
            <TextField
              label="DOUBLE OVERTIME RATE (PER HR):"
              name="DOUBLE OVERTIME RATE (PER HR):"
            />
            <TextField
              label="RECUPERATED HOURS (PER HR):"
              name="RECUPERATED HOURS (PER HR):"
            />
            <TextField label="BONUS (PER HR):" name="BONUS (PER HR):" />
            <TextField
              label="OVERTIME RATE (PER HR):"
              name="OVERTIME RATE (PER HR):"
            />
            <TextField
              label="HOLIDAY RATE (PER HR):"
              name="HOLIDAY RATE (PER HR):"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
