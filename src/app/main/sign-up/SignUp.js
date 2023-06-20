import React from "react";
import {
  Avatar,
  AvatarGroup,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { Controller } from "react-hook-form";
import { Link } from "react-router-dom";

export default function SignUp() {
  return (
    <div className="flex flex-col sm:flex-row items-center md:items-start sm:justify-center md:justify-start flex-1 min-w-0">
      <Paper className="h-full sm:h-auto md:flex md:items-center md:justify-center w-full sm:w-auto md:h-full md:w-1/2 py-8 px-16 sm:p-48 md:p-64 sm:rounded-2xl md:rounded-none sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full mx-auto sm:mx-0">
          <img className="w-48" src="assets/images/logo/logo.svg" alt="logo" />

          <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
            Sign up
          </Typography>

          <form
            name="registerForm"
            noValidate
            className="flex flex-col justify-center w-full mt-16"
          >
            <Typography variant="h6" className="font-semibold my-12">
              Account Information
            </Typography>
            <div className="grid gap-16 sm:grid-cols-2">
              <TextField
                label="Enter name"
                name="name"
                autoFocus
                type="name"
                variant="outlined"
                required
                fullWidth
              />

              <TextField
                label="Email"
                type="email"
                name="email"
                variant="outlined"
                required
                fullWidth
              />

              <TextField
                label="Password"
                type="password"
                name="password"
                variant="outlined"
                required
                fullWidth
              />
              <TextField
                label="Password (Confirm)"
                type="password"
                name="password_confirmation"
                variant="outlined"
                required
                fullWidth
              />
            </div>
            <Typography variant="h6" className="font-semibold my-12">
              Company Information
            </Typography>
            <div className="grid gap-16 sm:grid-cols-2">
              <TextField
                label="Company Name"
                type="text"
                name="company_name"
                variant="outlined"
                required
                fullWidth
              />
              <TextField
                label="Company Email"
                type="text"
                name="company_email"
                variant="outlined"
                required
                fullWidth
              />
              <TextField
                label="Company Phone Number"
                type="text"
                name="company_phone"
                variant="outlined"
                required
                fullWidth
              />
            </div>
            <Typography variant="h6" className="font-semibold my-12">
              User Information
            </Typography>
            <div className="grid gap-16 sm:grid-cols-2">
              <TextField
                label="Package Id"
                type="text"
                name="package_id"
                variant="outlined"
                required
                fullWidth
              />
              <TextField
                label="Enter User Phone"
                type="text"
                name="user_phone"
                variant="outlined"
                required
                fullWidth
              />
              <TextField
                label="Enter User Area"
                type="text"
                name="user_area"
                variant="outlined"
                required
                fullWidth
              />
              <TextField
                label="Enter User City"
                type="text"
                name="user_city"
                variant="outlined"
                required
                fullWidth
              />
            </div>

            <Button
              variant="contained"
              color="secondary"
              className="w-full mt-24"
              type="submit"
              size="large"
            >
              Create your free account
            </Button>
          </form>
        </div>
      </Paper>

      <Box
        className="relative hidden md:flex flex-auto items-center justify-center h-full p-64 lg:px-112 overflow-hidden"
        sx={{ backgroundColor: "primary.main" }}
      >
        <svg
          className="absolute inset-0 pointer-events-none"
          viewBox="0 0 960 540"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMax slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <Box
            component="g"
            sx={{ color: "primary.light" }}
            className="opacity-20"
            fill="none"
            stroke="currentColor"
            strokeWidth="100"
          >
            <circle r="234" cx="196" cy="23" />
            <circle r="234" cx="790" cy="491" />
          </Box>
        </svg>
        <Box
          component="svg"
          className="absolute -top-64 -right-64 opacity-20"
          sx={{ color: "primary.light" }}
          viewBox="0 0 220 192"
          width="220px"
          height="192px"
          fill="none"
        >
          <defs>
            <pattern
              id="837c3e70-6c3a-44e6-8854-cc48c737b659"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <rect x="0" y="0" width="4" height="4" fill="currentColor" />
            </pattern>
          </defs>
          <rect
            width="220"
            height="192"
            fill="url(#837c3e70-6c3a-44e6-8854-cc48c737b659)"
          />
        </Box>

        <div className="z-10 relative w-full max-w-2xl">
        <div className="text-7xl font-bold leading-none text-gray-100">
            <div>Dedicated Payroll,</div>
            <div>HR & Project Manager Login</div>
          </div>
          <div className="mt-24 text-justify text-lg tracking-tight leading-6 text-gray-400">
            If you need support or have any query, contact us at
            finbco@gmail.com or skype: bfin.ltd .We will reply you with in 24
            hours from Sunday to Thursday and with in 48 hours from Friday to
            Saturday. While getting response from us you can check the FAQ
            section.
          </div>
        </div>
      </Box>
    </div>
  );
}
