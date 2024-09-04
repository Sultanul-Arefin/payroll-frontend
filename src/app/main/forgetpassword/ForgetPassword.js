import { Email } from "@mui/icons-material";
import {
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function ForgetPassword() {
  const [loader, setLoader] = useState(false);

  const [logo, setLogo] = useState("");
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_ROOT}/site-settings`)
      .then((res) => res.json())
      .then((data) => {
        setLogo(data?.data?.data?.logo);
        localStorage.setItem("Loader", data?.data?.data?.loader);
      });
  }, []);

  const handleForgetPassword = (e) => {
    setLoader(true);
    e.preventDefault();
    const email = e.target.email.value;
    fetch(`${process.env.REACT_APP_API_ROOT}/forgot-password`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ email: email }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          toast.success(data.message);
          setLoader(false);
        } else if (data.status === "error") {
          toast.error(data.message);
          setLoader(false);
        }
      })
      .catch((e) => console.error(e));
  };
  return (
    <div className="flex flex-col sm:flex-row items-center sm:justify-center flex-1 min-w-0">
      <Paper className="h-full sm:h-auto w-full sm:w-auto py-8 px-16 sm:p-48 sm:rounded-2xl sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
          <img src={logo} alt="logo" />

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
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      edge="end"
                    >
                      <Email />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              variant="contained"
              color="secondary"
              className=" w-full mt-16"
              aria-label="Sign in"
              type="submit"
              size="large"
            >
              {loader ? (
                <MoonLoader
                  color={"#ffffff"}
                  size={20}
                  aria-label="Loading Spinner"
                  data-testid="loader"
                />
              ) : (
                "Submit"
              )}
            </Button>
          </form>
        </div>
      </Paper>
    </div>
  );
}
