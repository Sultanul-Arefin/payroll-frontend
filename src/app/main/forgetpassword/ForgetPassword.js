import { Button, Paper, TextField, Typography } from "@mui/material";
import React from "react";
import { toast } from "react-toastify";

export default function ForgetPassword() {
  const handleForgetPassword = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    fetch("https://tellpe.com/api/v1/forgot-password", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({email :email}),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
            toast.success(data.message);
          } else if (data.status === "error") {
            toast.error(data.message);
          }
      })
      .catch((e) => console.error(e));
  };
  return (
    <div className="flex flex-col sm:flex-row items-center sm:justify-center flex-1 min-w-0">
      <Paper className="h-full sm:h-auto w-full sm:w-auto py-8 px-16 sm:p-48 sm:rounded-2xl sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
          <img className="w-48" src="assets/images/logo/logo.svg" alt="logo" />

          <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
            Forget Password?
          </Typography>

          <form
            noValidate
            className="flex flex-col justify-center w-full mt-32"
            onSubmit={handleForgetPassword}
          >
            <TextField
              className="mb-24"
              label="Email"
              name="email"
              autoFocus
              type="email"
              variant="outlined"
              required
              fullWidth
            />

            <Button
              variant="contained"
              color="secondary"
              className=" w-full mt-16"
              aria-label="Sign in"
              type="submit"
              size="large"
            >
              Submit
            </Button>
          </form>
        </div>
      </Paper>
    </div>
  );
}
