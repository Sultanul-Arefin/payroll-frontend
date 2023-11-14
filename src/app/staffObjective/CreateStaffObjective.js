import {
  FormControl,
  InputLabel,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import React from "react";

export default function CreateStaffObjective() {
  return (
    <Paper className="m-24 p-24">
      <h2 className="text-xl font-semibold text-navy">
        Staff Objective & Performance Review
      </h2>
      <div className="grid md:grid-cols-2 gap-8 mt-16">
        <div>
          <p>Select Date</p>
          <TextField type="Date" fullWidth className="mt-8" />
        </div>
        <div>
          <p>Select Employee</p>
          <FormControl fullWidth className="mt-8">
            <Select
              defaultValue=""
              labelId="leave-label"
              name="leave_type"
              id="leave_type"
            >
              {/* {types.map((t) => (
                <MenuItem key={t.id} value={t.id}>
                  {t.name}
                </MenuItem>
              ))} */}
            </Select>
          </FormControl>
        </div>
        <div>
          <p>Review By</p>
          <TextField type="text" fullWidth className="mt-8" />
        </div>
        <div>
          <p>Meeting Details</p>
          <TextField type="text" fullWidth className="mt-8" />
        </div>
        <div>
          <p>Review Note</p>
          <TextField type="text" fullWidth className="mt-8" />
        </div>
        <div>
          <p>Official Review</p>
          <TextField type="text" fullWidth className="mt-8" />
        </div>
        <div>
          <p>Review Document</p>
          <TextField type="file" fullWidth className="mt-8" />
        </div>
      </div>
    </Paper>
  );
}
