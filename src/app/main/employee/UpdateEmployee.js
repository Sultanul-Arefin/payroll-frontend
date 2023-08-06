import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Loader from "src/components/Loader";
import { toast } from "react-toastify";

export default function UpdateEmployee() {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const [employee, setEmployee] = useState({});
  const {
    assign_to,
    company_id,
    // created_at,
    department_id,
    designation_id,
    email,
    name,
    user_details,
  } = employee;
  const [userImage, setUserImage] = useState(null);
  const [updatedGender, setUpdatedGender] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [assign, setAssign] = useState("");
  const [paymentType, setPaymentType] = useState("");
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  //update employee
  const handleUpdateEmployee = (e) => {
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
    // const email = form.email.value;
    // const password = form.password.value;
    const payment_type = form.payment_type.value;
    // bank information
    const bank_name = form.bank_name.value;
    const bank_bic_or_swift_code = form.bank_bic_or_swift_code.value;
    const bank_iban_or_account_no = form.bank_iban_or_account_no.value;
    console.log(designation, assign, department);
    const formData = new FormData();
    formData.append("user_image", userImage);
    formData.append("name", name);
    formData.append("date_of_birth", date_of_birth);
    formData.append("gender", updatedGender);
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
    // formData.append("email", email);
    // formData.append("password", password);
    formData.append("payment_type", paymentType);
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
    fetch(`https://tellpe.com/api/v1/user/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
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
  //get individual employee data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://tellpe.com/api/v1/user/${id}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        
        const jsonData = await response.json();
        setEmployee(jsonData.data);
        setDepartment(jsonData.data.department_id);
        setDesignation(jsonData.data.designation_id);
        setAssign(jsonData.data.assign_to);
        setUpdatedGender(jsonData.data.user_details.gender);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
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
        setEmployees(jsonData.data);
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
      {loading ? (
        <Loader />
      ) : (
        <form
          onSubmit={handleUpdateEmployee}
          className="flex flex-col p-24 gap-16 w-full bg-white h-fit rounded-lg"
        >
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
              <TextField label="Enter Name" name="name" defaultValue={name} />
              <TextField
                name="date_of_birth"
                type="date"
                defaultValue={user_details?.date_of_birth}
              />
              <FormControl fullWidth>
                <InputLabel id="gender-label">Select Gender</InputLabel>
                <Select
                  defaultValue={user_details?.gender}
                  onChange={(e) => setUpdatedGender(e.target.value)}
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
              <TextField
                label="Enter Phone Number"
                name="user_phone"
                defaultValue={user_details?.user_phone}
              />
              <TextField
                label="Enter Area"
                name="user_area"
                defaultValue={user_details?.user_area}
              />
              <TextField
                label="Enter City"
                name="user_city"
                defaultValue={user_details?.user_city}
              />
              <TextField
                label="Enter Zip Code"
                name="zip_code"
                defaultValue={user_details?.zip_code}
              />
              <TextField
                label="Enter Country"
                name="country_id"
                defaultValue={user_details?.country_id}
              />
              <TextField
                label="Enter Passport Number"
                name="passport"
                defaultValue={user_details?.passport}
              />
              <TextField
                label="Enter NID Number"
                name="nid"
                defaultValue={user_details?.nid}
              />
              <TextField
                label="Enter Tin Number"
                name="tin"
                defaultValue={user_details?.tin}
              />
            </div>
          </div>

          <div>
            <Typography variant="h6" className="font-semibold mb-16">
              Company Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <TextField
                label="Enter Company Id"
                name="company_id"
                defaultValue={company_id}
              />
              <FormControl fullWidth>
                <InputLabel id="department-label">Enter Department</InputLabel>
                <Select
                  defaultValue={department_id}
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
                  defaultValue={designation_id}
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
                  defaultValue={assign_to}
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
              <TextField
                name="joining_date"
                type="date"
                defaultValue={user_details?.joining_date}
              />
            </div>
          </div>

          <div>
            <Typography variant="h6" className="font-semibold mb-16">
              Account Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <TextField
                disabled
                label="Enter Email"
                name="email"
                defaultValue={email}
              />
              <FormControl fullWidth>
                <InputLabel id="payment-type-label">Payment Type</InputLabel>
                <Select
                  defaultValue={user_details?.payment_type}
                  onChange={(e) => setPaymentType(e.target.value)}
                  labelId="payment-type-label"
                  name="payment_type"
                  id="payment_type"
                  label="Payment Type"
                >
                  <MenuItem value={0}>Hourly</MenuItem>
                  <MenuItem value={1}>Weekly</MenuItem>
                  <MenuItem value={2}>Monthly</MenuItem>
                </Select>
              </FormControl>
              {/* <TextField
                label="Payment Type"
                name="payment_type"
                defaultValue={user_details?.payment_type}
              /> */}
            </div>
          </div>
          <div>
            <Typography variant="h6" className="font-semibold mb-16">
              Bank Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <TextField
                label="Enter Bank Name"
                name="bank_name"
                defaultValue={user_details?.bank_name}
              />
              <TextField
                label="Enter Swift Code"
                name="bank_bic_or_swift_code"
                defaultValue={user_details?.bank_bic_or_swift_code}
              />
              <TextField
                label="Enter Account Number"
                name="bank_iban_or_account_no"
                defaultValue={user_details?.bank_iban_or_account_no}
              />
            </div>
          </div>

          <Button
            variant="contained"
            color="secondary"
            type="submit"
            className="w-fit"
          >
            Update Employee
          </Button>
        </form>
      )}
    </div>
  );
}
