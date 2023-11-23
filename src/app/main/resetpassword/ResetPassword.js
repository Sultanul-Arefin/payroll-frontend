import React, { useEffect, useState } from "react";
import {
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { MoonLoader } from "react-spinners";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function ResetPassword() {
  const [loader, setLoader] = useState(false);
  const { token } = useParams();
  const location = useLocation();
  const [err, setErr] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const quereyEmail = searchParams.get("email");
    setEmail(quereyEmail);
  }, [location.search, token]);

  const handleResetPassword = (e) => {
    setLoader(true);
    e.preventDefault();
    const password = e.target.password.value;
    const password_confirmation = e.target.password_confirmation.value;

    const formData = new FormData();
    formData.append("token", token);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("password_confirmation", password_confirmation);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    };
    if (password.length < 8) {
      setErr("Password minimum 8 charecter!");
      setLoader(false);
    } else if (password !== password_confirmation) {
      setErr("Password & confirm password didn't match!");
      setLoader(false);
    } else {
      setErr("");
      fetch(`https://tellpe.com/api/v1/reset-password`, requestOptions)
        .then((response) => response.json())
        .then((jsonResponse) => {
          if (jsonResponse.status === "success") {
            console.log(jsonResponse);
            toast.success(jsonResponse.message);
            setLoader(false);
            navigate("/sign-in");
          } else if (jsonResponse.status === "error") {
            if (jsonResponse.message === "Unauthenticated Request!") {
              navigate("/sign-in");
            } else {
              toast.error(jsonResponse.message);
              setLoader(false);
            }
          }
        })
        .catch((error) => console.error(error));
    }
  };
  return (
    <div className="flex flex-col sm:flex-row items-center sm:justify-center flex-1 min-w-0">
      <Paper className="h-full sm:h-auto w-full sm:w-auto py-8 px-16 sm:p-48 sm:rounded-2xl sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
          <img
            src="https://tellpe.com/storage/uploads/company/logo/omada-logo.jpeg"
            alt="logo"
          />

          <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
            Reset Password
          </Typography>

          <form
            className="flex flex-col justify-center w-full mt-32"
            onSubmit={handleResetPassword}
          >
            <TextField
              className="mb-24"
              label="Enter Password"
              name="password"
              autoFocus
              type={showPassword ? "text" : "password"}
              variant="outlined"
              required
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              className="mb-24"
              label="Confirm Password"
              name="password_confirmation"
              autoFocus
              type={showConfirmPassword ? "text" : "password"}
              variant="outlined"
              required
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowConfirmPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <p className="mb-24 text-red-500">{err ? err : ""}</p>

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
                "Reset Password"
              )}
            </Button>
          </form>
        </div>
      </Paper>
    </div>
  );
}
