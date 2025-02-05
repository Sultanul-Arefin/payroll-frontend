import React, { useContext, useEffect, useState } from "react";
import {
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { useTranslation } from "react-i18next";
import { AuthContext } from "src/app/context/AuthProvider";

export default function StaffInteraction() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = React.useState("");
  const [roles, setRoles] = useState([]);
  const [role, setRole] = React.useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loader, setLoader] = useState(false);
  const { videos } = useContext(AuthContext);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  //get employees
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user?is_staff_panel_given=0`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setEmployees(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //get roles
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/roles`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setRoles(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //active user
  const handleActiveUser = () => {
    setLoader(true);
    const formData = new FormData();
    formData.append("user_id", employee);
    formData.append("role_id", role);
    formData.append("password", password);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/activate-user`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          navigate("/staffpanel/view");
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <section className="p-12 sm:p-24 flex flex-col gap-16 items-center justify-center">
      <Paper className="p-24 sm:w-1/2 flex flex-col gap-8">
        <div className="flex items-center gap-8">
          <Typography variant="h6" className="font-semibold">
            {t("CreateStaffPanel")}
          </Typography>
          {videos !== null && (
            <Button
              target="_blank"
              component={Link}
              to={videos[5]?.video_link}
            >
              <YouTubeIcon color="error" />
            </Button>
          )}
        </div>

        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">
            {t("SelectEmployee")}
          </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={employee}
            label={t("SelectEmployee")}
            onChange={(e) => setEmployee(e.target.value)}
          >
            {employees?.map((e) => (
              <MenuItem key={e.id} value={e.id}>
                {e.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">
            {t("SelectRole")}
          </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={role}
            label={t("SelectRole")}
            onChange={(e) => setRole(e.target.value)}
          >
            {roles?.map((r) => (
              <MenuItem key={r.id} value={r.id}>
                {r.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label={t("EnterPassword")}
          name="password"
          fullWidth
          required
          onChange={(e) => setPassword(e.target.value)}
          type={showPassword ? "text" : "password"}
          variant="outlined"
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
        <div className="flex justify-between">
          <Button variant="contained" color="error">
            {t("Cancel")}
          </Button>
          <Button
            onClick={handleActiveUser}
            variant="contained"
            color="secondary"
            className="flex items-center gap-8"
            disabled={employee === "" || role === "" || loader}
          >
            {t("Save")}
            {loader && <CircularProgress size={16} color="inherit" />}
          </Button>
        </div>
      </Paper>
      <p className="text-justify font-semibold text-navy sm:w-1/2">
        *Here you can create unique employee dashboard for dedicated staff
        security access to receive, view and print payslip. View holiday time
        management and email admin.*
      </p>
    </section>
  );
}
