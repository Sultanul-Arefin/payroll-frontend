import React, { useEffect, useState } from "react";
import {
  Autocomplete,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { MoonLoader } from "react-spinners";

export default function SignUp() {
  const [packages, setPackages] = useState([]);
  const [coutnries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const handleCountryChange = (event, newValue) => {
    const selectedCountry = coutnries.find(
      (country) => country.name === newValue
    );
    setSelectedCountry(selectedCountry ? selectedCountry.id : null);
  };

  const [loader, setLoader] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  // get package list
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/package-list");
        const jsonData = await response.json();
        setPackages(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  // get country list
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/country-list");
        const jsonData = await response.json();
        setCountries(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //handle registration
  const handleRegistration = (e) => {
    setLoader(true);
    e.preventDefault();
    setErr("");
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const password_confirmation = form.password_confirmation.value;
    const company_name = form.company_name.value;
    const company_email = form.company_email.value;
    const company_phone = form.company_phone.value;
    const package_id = form.package_id.value;
    const user_phone = form.user_phone.value;
    const user_area = form.user_area.value;
    const user_city = form.user_city.value;
    if (password !== password_confirmation)
      return setErr("Password doesn't match!");
    else {
      const registerationData = {
        name,
        email,
        password,
        password_confirmation,
        company_name,
        company_email,
        company_phone,
        package_id,
        user_phone,
        user_area,
        user_city,
        country_id: selectedCountry,
      };
      console.log(registerationData);
      fetch("https://tellpe.com/api/v1/register", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(registerationData),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.status === "success") {
            toast.success(data.message);
            navigate("/sign-in");
            form.reset();
            setLoader(false);
          }
          if (data.status === "error") {
            toast.error(data.message);
            setLoader(false);
          }
        })
        .catch((e) => console.error(e));
    }
  };
  return (
    <div className="flex flex-col sm:flex-row items-center md:items-start sm:justify-center md:justify-start flex-1 min-w-0">
      <Paper className="h-full sm:h-auto md:flex md:items-center md:justify-center w-full sm:w-auto md:h-full md:w-1/2 py-8 px-16 sm:p-48 md:p-64 sm:rounded-2xl md:rounded-none sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full max-w-360 sm:w-360 mx-auto sm:mx-0">
          <img src="https://tellpe.com/storage/uploads/company/logo/omada-logo.jpeg" alt="logo" />

          <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
            Sign up
          </Typography>

          <form
            onSubmit={handleRegistration}
            name="registerForm"
            noValidate
            className="flex flex-col justify-center w-full mt-16"
          >
            <Typography variant="h6" className="font-semibold my-16">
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
            <p className="text-red-500 mt-16">{err && err}</p>
            <Typography variant="h6" className="font-semibold my-16">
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
              <FormControl fullWidth>
                <InputLabel id="Select-Package-Id">
                  Select Package Id
                </InputLabel>
                <Select
                  labelId="Select-Package-Id"
                  id="Select-Package-Id"
                  label="Select Package Id"
                  name="package_id"
                  defaultValue=""
                  required
                >
                  {packages.map((p) => (
                    <MenuItem value={p.id} key={p.id}>
                      {p.package_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
            <Typography variant="h6" className="font-semibold my-16">
              User Information
            </Typography>
            <div className="grid gap-16 sm:grid-cols-2">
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
              <Stack spacing={2}>
                <Autocomplete
                  freeSolo
                  id="free-solo-2-demo"
                  disableClearable
                  required
                  options={coutnries.map((option) => option.name)}
                  onChange={handleCountryChange}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Country"
                      InputProps={{
                        ...params.InputProps,
                        type: "search",
                      }}
                    />
                  )}
                />
              </Stack>
            </div>
            <Button
              variant="contained"
              color="secondary"
              className="flex gap-4 items-center w-full mt-16"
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
                "Create account"
              )}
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
