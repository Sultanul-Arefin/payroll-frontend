import React, { useState } from 'react'
import { Button, Paper, TextField, Typography } from "@mui/material";

export default function ResetPassword() {
    const [err,  setErr] = useState("");
    const handleResetPassword =(e)=>{
        e.preventDefault();
        const password = e.target.password.value;
        const password_confirmation = e.target.password_confirmation.value;
        if (password !== password_confirmation) return setErr("Password didn't match!") 
        console.log(password, password_confirmation);
    }
  return (
    <div className="flex flex-col sm:flex-row items-center sm:justify-center flex-1 min-w-0">
      <Paper className="h-full sm:h-auto w-full sm:w-auto py-8 px-16 sm:p-48 sm:rounded-2xl sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
          <img className="w-48" src="assets/images/logo/logo.svg" alt="logo" />

          <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
            Reset Password
          </Typography>

          <form
            noValidate
            className="flex flex-col justify-center w-full mt-32"
            onSubmit={handleResetPassword}
          >
            <TextField
              className="mb-24"
              label="Enter Password"
              name="password"
              autoFocus
              type="password"
              variant="outlined"
              required
              fullWidth
            />
            <TextField
              className="mb-24"
              label="Confirm Password"
              name="password_confirmation"
              autoFocus
              type="password"
              variant="outlined"
              required
              fullWidth
            />
            <p className='mb-24 text-red-500'>
                {
                    err ? err : ""
                }
            </p>

            <Button
              variant="contained"
              color="secondary"
              className=" w-full mt-16"
              aria-label="Sign in"
              type="submit"
              size="large"
            >
              Reset Password
            </Button>
          </form>
        </div>
      </Paper>
    </div>
  )
}
