import { Button, Divider, Paper, TextField } from "@mui/material";
import React from "react";

export default function DedicatedTaxReport() {
  return (
    <Paper className="m-24 min-h-[80vh] p-24">
      <h2 className="text-xl font-semibold text-navy">
        Choose Your Own Dedicated Payslip
      </h2>
      <Divider className="my-16" />
      <p>
        Upload your dedicated payslip here,clicking upload will send it to
        softdrive on receipt. Softdrive will install your dedicated country
        payslip into your software. SoftDrive will update you on the installation
        progress by email.
      </p>
      <form className="flex flex-col items-center gap-12 mt-24">
        <TextField fullWidth label="User Email" className="md:w-1/2" />
        <TextField fullWidth label="Enter Country" className="md:w-1/2" />
        <TextField fullWidth type="file" className="md:w-1/2"  />
        <Button className="md:w-1/2" variant="contained" color="secondary">
          Upload
        </Button>
        <p className="font-semibold">User name and Password will be emailed to the employee.</p>
      </form>
    </Paper>
  );
}
