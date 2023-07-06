import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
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

export default function UpdateEmployee() {
  const { id } = useParams();
  const accessToken = localStorage.getItem("accessToken");
  const [employee, setEmployee] = useState({});
  console.log(employee);
  const [userImage, setUserImage] = useState(null);
  const [gender, setGender] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [assign, setAssign] = useState("");
  const navigate = useNavigate();
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  //get employee data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://tellpe.com/api/v1/user/${id}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const jsonData = await response.json();
        setEmployee(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="p-24 min-h-screen">
      <form
        // onSubmit={handleAddEmployee}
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

        <div>
          <Typography variant="h6" className="font-semibold mb-16">
            Company Information
          </Typography>
          <div className="grid sm:grid-cols-2 gap-16">
            <TextField label="Enter Company Id" name="company_id" />
            <FormControl fullWidth>
              <InputLabel id="department-label">Enter Department</InputLabel>
              <Select
                defaultValue=""
                labelId="department-label"
                id="department_id"
                label="Enter Department"
                onChange={(e) => setDepartment(e.target.value)}
              >
                {/* {departments.map((e, i) => (
                  <MenuItem key={i} value={e.id}>
                    {e.department_name}
                  </MenuItem>
                ))} */}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id="designation-label">Enter Designation</InputLabel>
              <Select
                defaultValue=""
                labelId="designation-label"
                id="designation_id"
                label="Enter Designation"
                onChange={(e) => setDesignation(e.target.value)}
              >
                {/* {designations.map((e, i) => (
                  <MenuItem key={i} value={e.id}>
                    {e.name}
                  </MenuItem>
                ))} */}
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
                {/* {employees.map((e, i) => (
                  <MenuItem key={i} value={e.id}>
                    {e.name}
                  </MenuItem>
                ))} */}
              </Select>
            </FormControl>
            <TextField name="joining_date" type="date" />
          </div>
        </div>

        <div>
          <Typography variant="h6" className="font-semibold mb-16">
            Account Information
          </Typography>
          <div className="grid sm:grid-cols-2 gap-16">
            <TextField label="Enter Email" name="email" />
            <TextField label="Enter Password" name="password" type="password" />
          </div>
        </div>
        <div>
          <Typography variant="h6" className="font-semibold mb-16">
            Bank Information
          </Typography>
          <div className="grid sm:grid-cols-2 gap-16">
            <TextField label="Enter Bank Name" name="bank_name" />
            <TextField label="Enter Swift Code" name="bank_bic_or_swift_code" />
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
          Update Employee
        </Button>
      </form>
    </div>
  )
}
