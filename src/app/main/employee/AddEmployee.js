import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function AddEmployee() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const [userImage, setUserImage] = useState(null);
  const [gender, setGender] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [assign, setAssign] = useState("");
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [employees, setEmployess] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  //add employee
  const handleAddEmployee = (e) => {
    e.preventDefault();
    const form = e.target;
    // personal information
    const name = form.name.value;
    const date_of_birth = form.date_of_birth.value;
    const user_phone = form.user_phone.value;
    const user_area = form.user_area.value;
    const user_city = form.user_city.value;
    const zip_code = form.zip_code.value;
    const country_id = form.country_id.value;
    const passport = form.passport.value;
    const nid = form.nid.value;
    const tin = form.tin.value;
    // company information
    const company_id = form.company_id.value;
    const joining_date = form.joining_date.value;
    // account information
    const email = form.email.value;
    const password = form.password.value;
    // bank information
    const bank_name = form.bank_name.value;
    const bank_bic_or_swift_code = form.bank_bic_or_swift_code.value;
    const bank_iban_or_account_no = form.bank_iban_or_account_no.value;

    const formData = new FormData();
    formData.append("user_image", userImage);
    formData.append("name", name);
    formData.append("date_of_birth", date_of_birth);
    formData.append("gender", gender);
    formData.append("user_phone", user_phone);
    formData.append("user_area", user_area);
    formData.append("user_city", user_city);
    formData.append("zip_code", zip_code);
    formData.append("country_id", country_id);
    formData.append("passport", passport);
    formData.append("nid", nid);
    formData.append("tin", tin);
    formData.append("company_id", company_id);
    formData.append("joining_date", joining_date);
    formData.append("department_id", department);
    formData.append("designation_id", designation);
    formData.append("assign_to", assign);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("bank_name", bank_name);
    formData.append("bank_bic_or_swift_code", bank_bic_or_swift_code);
    formData.append("bank_iban_or_account_no", bank_iban_or_account_no);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    fetch(`https://tellpe.com/api/v1/user`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          navigate("/company/employee");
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
  //get employee data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/user", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }

        const jsonData = await response.json();
        setEmployess(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //get designation
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/designation", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        const jsonData = await response.json();
        setDesignations(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //get department
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/departments", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        const jsonData = await response.json();
        setDepartments(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="p-24 min-h-screen">
      <Box sx={{ width: "100%" }} component={Paper}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            aria-label="basic tabs example"
            variant="fullWidth"
          >
            <Tab label="Employee Info" {...a11yProps(0)} />
            <Tab label="Office Info" {...a11yProps(1)} />
            <Tab label="Contract Docs" {...a11yProps(2)} />
            <Tab label="Official Docs" {...a11yProps(3)} />
            <Tab label="Other Docs" {...a11yProps(4)} />
          </Tabs>
        </Box>
        <form onSubmit={handleAddEmployee}>
          <CustomTabPanel value={value} index={0}>
            <div className="relative bg-gray-500 rounded-full border h-[150px] w-[150px] overflow-hidden">
              {userImage && (
                <img src={URL.createObjectURL(userImage)} alt="preview_image" />
              )}
              <div className="absolute top-0 h-full w-full flex justify-center items-center">
                <div className="flex gap-2">
                  <label htmlFor="user_image">
                    <CameraAltIcon className="text-white cursor-pointer" />
                  </label>
                  <DeleteIcon
                    className="text-white cursor-pointer"
                    onClick={() => setUserImage(null)}
                  />
                </div>
              </div>
              <TextField
                type="file"
                id="user_image"
                accept="image/jpeg, image/jpg, image/png"
                onChange={(e) => setUserImage(e.target.files[0])}
                name="user_image"
                className="hidden"
              />
            </div>
            <div>
              <Typography variant="h6" className="font-semibold mb-16">
                Personal Information
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField label="Enter Name" name="name" />
                <TextField name="date_of_birth" type="date" />
                <FormControl fullWidth>
                  <InputLabel id="gender-label">Select Gender</InputLabel>
                  <Select
                    defaultValue=""
                    onChange={(e) => setGender(e.target.value)}
                    labelId="gender-label"
                    name="gender"
                    id="gender"
                    label="Select Gender"
                  >
                    <MenuItem value={0}>Female</MenuItem>
                    <MenuItem value={1}>Male</MenuItem>
                    <MenuItem value={2}>Other</MenuItem>
                  </Select>
                </FormControl>
                <TextField label="Enter Phone Number" name="user_phone" />
                <TextField label="Enter Area" name="user_area" />
                <TextField label="Enter City" name="user_city" />
                <TextField label="Enter Zip Code" name="zip_code" />
                <TextField label="Enter Country" name="country_id" />
                <TextField label="Enter Passport Number" name="passport" />
                <TextField label="Enter NID Number" name="nid" />
                <TextField label="Enter Tin Number" name="tin" />
              </div>
            </div>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <div>
              <Typography variant="h6" className="font-semibold mb-16">
                Company Information
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField label="Enter Company Id" name="company_id" />
                <FormControl fullWidth>
                  <InputLabel id="department-label">
                    Enter Department
                  </InputLabel>
                  <Select
                    defaultValue=""
                    labelId="department-label"
                    id="department_id"
                    label="Enter Department"
                    onChange={(e) => setDepartment(e.target.value)}
                  >
                    {departments.map((e, i) => (
                      <MenuItem key={i} value={e.id}>
                        {e.department_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel id="designation-label">
                    Enter Designation
                  </InputLabel>
                  <Select
                    defaultValue=""
                    labelId="designation-label"
                    id="designation_id"
                    label="Enter Designation"
                    onChange={(e) => setDesignation(e.target.value)}
                  >
                    {designations.map((e, i) => (
                      <MenuItem key={i} value={e.id}>
                        {e.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel id="assign-label">Assign To</InputLabel>
                  <Select
                    defaultValue=""
                    onChange={(e) => setAssign(e.target.value)}
                    labelId="assign-label"
                    id="assign_to"
                    label="Assign To"
                  >
                    {employees.map((e, i) => (
                      <MenuItem key={i} value={e.id}>
                        {e.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField name="joining_date" type="date" />
              </div>
              <div>
                <Typography variant="h6" className="font-semibold my-16">
                  Account Information
                </Typography>
                <div className="grid sm:grid-cols-2 gap-16">
                  <TextField label="Enter Email" name="email" />
                  <TextField
                    label="Enter Password"
                    name="password"
                    type="password"
                  />
                </div>
              </div>
              <div>
                <Typography variant="h6" className="font-semibold my-16">
                  Bank Information
                </Typography>
                <div className="grid sm:grid-cols-2 gap-16">
                  <TextField label="Enter Bank Name" name="bank_name" />
                  <TextField
                    label="Enter Swift Code"
                    name="bank_bic_or_swift_code"
                  />
                  <TextField
                    label="Enter Account Number"
                    name="bank_iban_or_account_no"
                  />
                </div>
              </div>

              <Button
                variant="contained"
                color="secondary"
                type="submit"
                className="w-fit"
              >
                Add Employee
              </Button>
            </div>
          </CustomTabPanel>
        </form>
      </Box>
    </div>
  );
}
