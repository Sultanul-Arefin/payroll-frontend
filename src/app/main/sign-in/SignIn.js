import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import _ from "@lodash";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { useNavigate } from "react-router-dom/dist";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { MoonLoader } from "react-spinners";
import { IconButton, InputAdornment } from "@mui/material";
import { Email, Visibility, VisibilityOff } from "@mui/icons-material";

function SignInPage() {
  const navigate = useNavigate();
  const [logo, setLogo] = useState("");
  // omada unayhr staffmatters bookkeeperatwork
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_ROOT}/site-settings?domain=omada`)
    // fetch(`${process.env.REACT_APP_API_ROOT}/site-settings?domain=unayhr`)
    // fetch(`${process.env.REACT_APP_API_ROOT}/site-settings?domain=staffmatters`)
    // fetch(`${process.env.REACT_APP_API_ROOT}/site-settings?domain=bookkeeperatwork`)
      .then((res) => res.json())
      .then((data) => {
        setLogo(data?.data?.data?.logo);
        localStorage.setItem("Loader", data?.data?.data?.loader);
      });
  }, []);
  // useEffect(() => {
  //   const accessToken = localStorage.getItem("accessToken");
  //   if (accessToken) {
  //     navigate("/home");
  //   }
  // }, []);
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  
  //handle sign in
  const handleSubmit = (e) => {
    setLoader(true);
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    if (email === "") {
      toast.error("Enter a registered email");
      setLoader(false);
      return;
    }
    if (password === "") {
      toast.error("Enter a valid password");
      setLoader(false);
      return;
    }
    const loginData = { email, password };
    fetch(`${process.env.REACT_APP_API_ROOT}/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(loginData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          caches.keys().then((names) => {
            for (let name of names) caches.delete(name);
          });
          localStorage.setItem("accessToken", data.data.token);
          localStorage.setItem("userInfo", JSON.stringify(data.data.user_info));
          localStorage.setItem(
            "companyInfo",
            JSON.stringify(data.data.company_info)
          );
          localStorage.setItem(
            "packageInfo",
            JSON.stringify(data.data.package_info)
          );
          localStorage.setItem("userId", data.data.id);
          localStorage.setItem("packageId", data.data.packageId);
          localStorage.setItem("role", data.data.role);
          // Additional API Call
          fetch(`${process.env.REACT_APP_API_ROOT}/permissions/users`, {
            headers: {
              Authorization: `Bearer ${data.data.token}`,
            },
          })
            .then((response) => response.json())
            .then((jsonData) => {
              // Save the second API response to local storage
              localStorage.setItem(
                "permissions",
                JSON.stringify(jsonData.data)
              );
              navigate("/home");
              setLoader(false);
            })
            .catch((error) => {
              console.error(error);
            });

          // toast.success(data.message);
        } else if (data.status === "error") {
          toast.error(data.message);
          setLoader(false);
        }
      })
      .catch((e) => console.error(e));
  };

  return (
    <div className="flex flex-col sm:flex-row items-center md:items-start sm:justify-center md:justify-start flex-1 min-w-0">
      <Paper className="h-full sm:h-auto md:flex md:items-center md:justify-center w-full sm:w-auto md:h-full md:w-1/2 py-8 px-16 sm:p-48 md:p-64 sm:rounded-2xl md:rounded-none sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
        <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
          <div className="flex justify-center">
            <img src={logo} alt="" className="h-[100px]" />
          </div>

          <Typography className="mt-16 text-4xl font-extrabold tracking-tight leading-tight">
            Sign in
          </Typography>

          <form
            name="loginForm"
            noValidate
            className="flex flex-col justify-center w-full mt-32"
            onSubmit={handleSubmit}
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

            <TextField
              className="mb-24"
              label="Password"
              name="password"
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

            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between">
              <Link className="text-md font-medium" to="/forget-password">
                Forgot password?
              </Link>
            </div>

            <Button
              variant="contained"
              color="secondary"
              className="flex gap-4 items-center w-full mt-16"
              aria-label="Sign in"
              type="submit"
              size="large"
              disabled={loader}
            >
              {loader ? (
                <MoonLoader
                  color={"#ffffff"}
                  size={18}
                  aria-label="Loading Spinner"
                  data-testid="loader"
                />
              ) : (
                "Sign in"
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
          <div className="text-4xl font-bold leading-none text-gray-100">
            <p>Dedicated Payroll,</p>
            <p>HR & Project Manager Login</p>
            {/* <p>
              Mepejo HRM is a one-stop platform for dedicated Payroll, HR &
              Project management featuring staff portal, attendance tracking,
              leave management, and robust reporting.
            </p> */}
          </div>

          <div className="mt-24 text-justify text-lg tracking-tight leading-6 text-gray-400">
            If you need support or have any query, contact us at finbco@gmail.com
            or skype: bfin.ltd. We will reply you with in 24 hours from Sunday
            to Thursday and with in 48 hours from Friday to Saturday. While
            getting response from us you can check the FAQ section.
          </div>

          {/* <div className="mt-24 text-justify text-lg tracking-tight leading-6 text-gray-400">
            If you need support or have any query, contact us at
            unayhrsoft@gmail.com. We will reply you with in 24
            hours from Sunday to Thursday and with in 48 hours from Friday to
            Saturday. While getting response from us you can check the FAQ
            section.
          </div> */}

          {/* <div className="mt-24 text-justify text-lg tracking-tight leading-6 text-gray-400">
            If you need support or have any query, contact us at
            hrm@mepejo.com. We will reply you within 24 hours from Monday
            to Friday. While getting response from us you can check the FAQ
            section or use the Support ticket.
          </div> */}

          {/* <div className="mt-24 text-justify text-lg tracking-tight leading-6 text-gray-400">
            If you need support or have any query, contact us at
            maria.roca@bookkeepersatwork.net. We will reply you with in 24
            hours from Sunday to Thursday and with in 48 hours from Friday to
            Saturday. While getting response from us you can check the FAQ
            section.
          </div> */}
        </div>
      </Box>
    </div>
  );
}

export default SignInPage;
