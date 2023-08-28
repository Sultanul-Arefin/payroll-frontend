import {
  Box,
  Paper,
  Tab,
  Tabs,
  FormControl,
  InputLabel,
  Select,
  TextField,
  MenuItem,
  Typography,
  Button,
} from "@mui/material";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import UploadFileIcon from "@mui/icons-material/UploadFile";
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
  // personal information states
  const [userImage, setUserImage] = useState(null);
  const [userName, setUserName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userArea, setUserArea] = useState("");
  const [userCity, setUserCity] = useState("");
  const [userZipCide, setUserZipCide] = useState("");
  const [userCountry, setUserCountry] = useState("");
  const [userPassportNumber, setUserPassportNumber] = useState("");
  const [userNidNumber, setUserNidNumber] = useState("");
  const [userTinNumber, setUserTinNumber] = useState("");
  // ofiice information states
  const [companyId, setCompanyId] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [assign, setAssign] = useState("");
  const [payslipType, setPayslipType] = useState("");
  // account information
  const [accountEmail, setAccountEmail] = useState("");
  const [accountPassword, setAccountPassword] = useState("");
  // bank information
  const [bankName, setBankName] = useState("");
  const [swiftCode, setSwiftCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  //wages setup states
  const [fixed, isFixed] = useState(false);
  const [wages, setWages] = useState("");
  const [ordinaryTimeRate, setOrdinaryTimeRate] = useState("");
  const [maternityLeaveRate, setMaternityLeaveRate] = useState("");
  const [paidSickLeaveRate, setPaidSickLeaveRate] = useState("");
  const [unPaidSickLeaveRate, setUnPaidSickLeaveRate] = useState("");
  const [absent, setAbsent] = useState("");
  const [doubleOverTimeRate, setDoubleOverTimeRate] = useState("");
  const [recuperatedHours, setRecuperatedHours] = useState("");
  const [bonus, setBonus] = useState("");
  const [overTimeRate, setOverTimeRate] = useState("");
  const [holidayRate, setHolidayRate] = useState("");
  //contract docs
  const [contractLetter, setContractLetter] = useState(null);
  const [changeContractLetter, setChangeContractLetter] = useState(null);
  const [nid, setNid] = useState(null);
  const [cv, setCv] = useState(null);
  //official docs
  const [passport, setPassport] = useState(null);
  const [visa, setVisa] = useState(null);
  const [permit, setPermit] = useState(null);
  const [immigration, setImmigration] = useState(null);
  //other documents
  const [otherDocs1, setOtherDocs1] = useState(null);
  const [otherDocs2, setOtherDocs2] = useState(null);
  const [otherDocs3, setOtherDocs3] = useState(null);
  const [otherDocs4, setOtherDocs4] = useState(null);
  const [otherDocs5, setOtherDocs5] = useState(null);
  const handleImageChange = (setStateFunction, file) => {
    setStateFunction(file);
  };
  const handleImageDelete = (setStateFunction) => {
    setStateFunction(null);
  };
  //states of data array
  const [employees, setEmployess] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  //add a employee
  const handleAddEmployee = () => {
    // e.preventDefault();
    // const form = e.target;
    // personal information
    // const name = form.name.value;
    // const date_of_birth = form.date_of_birth.value;
    // const user_phone = form.user_phone.value;
    // const user_area = form.user_area.value;
    // const user_city = form.user_city.value;
    // const zip_code = form.zip_code.value;
    // const country_id = form.country_id.value;
    // const passport = form.passport.value;
    // const nid = form.nid.value;
    // const tin = form.tin.value;
    // company information
    // const company_id = form.company_id.value;
    // const joining_date = form.joining_date.value;
    // account information
    // const email = form.email.value;
    // const password = form.password.value;
    // bank information
    // const bank_name = form.bank_name.value;
    // const bank_bic_or_swift_code = form.bank_bic_or_swift_code.value;
    // const bank_iban_or_account_no = form.bank_iban_or_account_no.value;

    const formData = new FormData();
    // personal information
    formData.append("user_image", userImage);
    formData.append("name", userName);
    formData.append("date_of_birth", dob);
    formData.append("gender", gender);
    formData.append("user_phone", userPhone);
    formData.append("user_area", userArea);
    formData.append("user_city", userCity);
    formData.append("zip_code", userZipCide);
    formData.append("country_id", userCountry);
    formData.append("passport", userPassportNumber);
    formData.append("nid", userNidNumber);
    formData.append("tin", userTinNumber);
    // company information
    formData.append("company_id", companyId);
    formData.append("joining_date", joiningDate);
    formData.append("department_id", department);
    formData.append("designation_id", designation);
    formData.append("assign_to", assign);
    formData.append("payslip_type", payslipType);
    // account information
    formData.append("email", accountEmail);
    formData.append("password", accountPassword);
    // bank information
    formData.append("bank_name", bankName);
    formData.append("bank_bic_or_swift_code", swiftCode);
    formData.append("bank_iban_or_account_no", accountNumber);
    //wages setup states
    formData.append("wages", wages);
    formData.append("ordinary_time_rate", ordinaryTimeRate);
    formData.append("maternity_time_rate", maternityLeaveRate);
    formData.append("paid_sick_leave_rate", paidSickLeaveRate);
    formData.append("unpaid_sick_leave_rate", unPaidSickLeaveRate);
    formData.append("absent", absent);
    formData.append("double_overtime_rate", doubleOverTimeRate);
    formData.append("recuperated_hour", recuperatedHours);
    formData.append("bonus", bonus);
    formData.append("overtime_rate", overTimeRate);
    formData.append("holiday_rate", holidayRate);
    //contarct docs
    formData.append("contract_letter", contractLetter);
    formData.append("change_contract-letter", changeContractLetter);
    formData.append("national_id_card", nid);
    formData.append("cv", cv);
    //official docs
    formData.append("passport", passport);
    formData.append("visa", visa);
    formData.append("work_permit", permit);
    formData.append("immigration_application", immigration);
    //other docs
    formData.append("other_docs_1", otherDocs1);
    formData.append("other_docs_2", otherDocs2);
    formData.append("other_docs_3", otherDocs3);
    formData.append("other_docs_4", otherDocs4);
    formData.append("other_docs_5", otherDocs5);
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
  //get employees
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
        {/* personal information data field */}
        <CustomTabPanel value={value} index={0}>
          <div>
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
              <input
                type="file"
                id="user_image"
                accept="image/jpeg, image/jpg, image/png"
                onChange={(e) => setUserImage(e.target.files[0])}
                name="user_image"
                className="hidden"
              />
            </div>
            <div>
              <Typography variant="h6" className="font-semibold my-16">
                Personal Information
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  required
                  label="Enter Name"
                  name="name"
                  defaultValue={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
                <TextField
                  required
                  name="date_of_birth"
                  type="date"
                  label="Enter DOB"
                  defaultValue={dob}
                  onChange={(e) => setDob(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <FormControl fullWidth>
                  <InputLabel id="gender-label">Select Gender</InputLabel>
                  <Select
                    defaultValue={gender}
                    onChange={(e) => setGender(e.target.value)}
                    labelId="gender-label"
                    name="gender"
                    id="gender"
                    label="Select Gender"
                    required
                  >
                    <MenuItem value={0}>Female</MenuItem>
                    <MenuItem value={1}>Male</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  required
                  label="Enter Phone Number"
                  name="user_phone"
                  defaultValue={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                />
                <TextField
                  required
                  label="Enter Area"
                  name="user_area"
                  defaultValue={userArea}
                  onChange={(e) => setUserArea(e.target.value)}
                />
                <TextField
                  required
                  label="Enter City"
                  name="user_city"
                  defaultValue={userCity}
                  onChange={(e) => setUserCity(e.target.value)}
                />
                <TextField
                  required
                  label="Enter Zip Code"
                  name="zip_code"
                  defaultValue={userZipCide}
                  onChange={(e) => setUserZipCide(e.target.value)}
                />
                <TextField
                  required
                  label="Enter Country"
                  name="country_id"
                  defaultValue={userCountry}
                  onChange={(e) => setUserCountry(e.target.value)}
                />
                <TextField
                  required
                  label="Enter Passport Number"
                  name="passport"
                  defaultValue={userPassportNumber}
                  onChange={(e) => setUserPassportNumber(e.target.value)}
                />
                <TextField
                  required
                  label="Enter NID Number"
                  name="nid"
                  defaultValue={userNidNumber}
                  onChange={(e) => setUserNidNumber(e.target.value)}
                />
                <TextField
                  required
                  label="Enter Tin Number"
                  name="tin"
                  defaultValue={userTinNumber}
                  onChange={(e) => setUserTinNumber(e.target.value)}
                />
              </div>
              <div className="flex justify-center mt-24">
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setValue(1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </CustomTabPanel>
        {/* office information data field */}
        <CustomTabPanel value={value} index={1}>
          <div>
            <Typography variant="h6" className="font-semibold mb-16">
              Company Information
            </Typography>
            <div className="grid sm:grid-cols-2 gap-16">
              <TextField
                label="Enter Company Id"
                name="company_id"
                defaultValue={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
              />
              <TextField
                name="joining_date"
                type="date"
                label="Enter Joining Date"
                InputLabelProps={{
                  shrink: true,
                }}
                defaultValue={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
              />
              <FormControl fullWidth>
                <InputLabel id="department-label">Enter Department</InputLabel>
                <Select
                  defaultValue={department}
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
                  defaultValue={designation}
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
                  defaultValue={assign}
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
              <FormControl fullWidth>
                <InputLabel id="payslip-label">Payslip Type</InputLabel>
                <Select
                  defaultValue={payslipType}
                  onChange={(e) => setPayslipType(e.target.value)}
                  labelId="payslip-label"
                  name="payslip"
                  id="payslip"
                  label="Payslip Type"
                  required
                >
                  <MenuItem value={0}>Universal</MenuItem>
                  <MenuItem value={1}>French</MenuItem>
                </Select>
              </FormControl>
            </div>
            <div>
              <Typography variant="h6" className="font-semibold my-16">
                Account Information
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  label="Enter Email"
                  name="email"
                  type="text"
                  defaultValue={accountEmail}
                  onChange={(e) => setAccountEmail(e.target.value)}
                />
                <TextField
                  label="Enter Password"
                  name="password"
                  type="password"
                  defaultValue={accountPassword}
                  onChange={(e) => setAccountPassword(e.target.value)}
                />
              </div>
            </div>
            <div>
              <Typography variant="h6" className="font-semibold my-16">
                Bank Information
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  label="Enter Bank Name"
                  name="bank_name"
                  defaultValue={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                />
                <TextField
                  label="Enter Swift Code"
                  name="bank_bic_or_swift_code"
                  defaultValue={swiftCode}
                  onChange={(e) => setSwiftCode(e.target.value)}
                />
                <TextField
                  label="Enter Account Number"
                  name="bank_iban_or_account_no"
                  defaultValue={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                />
              </div>
            </div>
            <div>
              <Typography variant="h6" className="font-semibold my-16">
                Wages Setup(This is minimum wage setup for company edit for
                individual staff setup)
              </Typography>
              <div className="flex flex-col sm:flex-row gap-16 text-[14px] mb-16">
                <div className="flex items-center gap-4 w-1/2">
                  <input
                    checked={fixed}
                    type="checkbox"
                    id="role"
                    name="role"
                    onChange={(e) => isFixed(e.target.checked)}
                  />
                  <p>Wages Setup(Fixed Pay)</p>
                </div>
                {fixed && (
                  <TextField
                    label="Enter Amount"
                    className="w-full sm:w-1/2"
                    defaultValue={wages}
                    onChange={(e) => setWages(e.target.value)}
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  label="ORDINARY TIME RATE (PER HR)"
                  name="MATERNITY LEAVE RATE (PER HR)"
                  defaultValue={ordinaryTimeRate}
                  onChange={(e) => setOrdinaryTimeRate(e.target.value)}
                />
                <TextField
                  label="MATERNITY LEAVE RATE (PER HR)"
                  name="MATERNITY LEAVE RATE (PER HR)"
                  defaultValue={maternityLeaveRate}
                  onChange={(e) => setMaternityLeaveRate(e.target.value)}
                />
                <TextField
                  label="PAID SICK LEAVE RATE (PER HR)"
                  name="PAID SICK LEAVE RATE (PER HR)"
                  defaultValue={paidSickLeaveRate}
                  onChange={(e) => setPaidSickLeaveRate(e.target.value)}
                />
                <TextField
                  label="UNPAID SICK LEAVE RATE (PER HR)"
                  name="UNPAID SICK LEAVE RATE (PER HR)"
                  defaultValue={unPaidSickLeaveRate}
                  onChange={(e) => setUnPaidSickLeaveRate(e.target.value)}
                />
                <TextField
                  label="ABSENT"
                  name="ABSENT"
                  defaultValue={absent}
                  onChange={(e) => setAbsent(e.target.value)}
                />
                <TextField
                  label="DOUBLE OVERTIME RATE (PER HR)"
                  name="DOUBLE OVERTIME RATE (PER HR)"
                  defaultValue={doubleOverTimeRate}
                  onChange={(e) => setDoubleOverTimeRate(e.target.value)}
                />
                <TextField
                  label="RECUPERATED HOURS (PER HR)"
                  name="RECUPERATED HOURS (PER HR)"
                  defaultValue={recuperatedHours}
                  onChange={(e) => setRecuperatedHours(e.target.value)}
                />
                <TextField
                  label="BONUS (PER HR)"
                  name="BONUS (PER HR)"
                  defaultValue={bonus}
                  onChange={(e) => setBonus(e.target.value)}
                />
                <TextField
                  label="OVERTIME RATE (PER HR)"
                  name="OVERTIME RATE (PER HR)"
                  defaultValue={overTimeRate}
                  onChange={(e) => setOverTimeRate(e.target.value)}
                />
                <TextField
                  label="HOLIDAY RATE (PER HR)"
                  name="HOLIDAY RATE (PER HR)"
                  defaultValue={holidayRate}
                  onChange={(e) => setHolidayRate(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-center mt-24 gap-8">
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setValue(0)}
              >
                Prev
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setValue(2)}
              >
                Next
              </Button>
            </div>
            <div className="flex justify-end">
              <Button
                variant="contained"
                color="success"
                onClick={handleAddEmployee}
              >
                Save
              </Button>
            </div>
          </div>
        </CustomTabPanel>
        {/* contract documents */}
        <CustomTabPanel value={value} index={2}>
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
            {[
              { state: nid, setState: setNid, label: "National ID Card" },
              { state: cv, setState: setCv, label: "CV/Resume" },
              {
                state: contractLetter,
                setState: setContractLetter,
                label: "Contract Letter",
              },
              {
                state: changeContractLetter,
                setState: setChangeContractLetter,
                label: "Change Contract Letter",
              },
            ].map((item, index) => (
              <div key={index} className="flex flex-col gap-8 p-8 items-center">
                <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                  {item.state && (
                    <div>
                      {item.state.type.startsWith("image") ? (
                        <img
                          src={URL.createObjectURL(item.state)}
                          alt={`${item.label} preview`}
                          className="min-h-full"
                        />
                      ) : (
                        <p className="text-center font-semibold">
                          {item.state.name}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="absolute top-0 h-full w-full flex justify-center items-center">
                    <div className="flex gap-2">
                      <label htmlFor={`image_${index}`}>
                        <UploadFileIcon className="text-white cursor-pointer" />
                      </label>
                      <DeleteIcon
                        className="text-white cursor-pointer"
                        onClick={() => handleImageDelete(item.setState)}
                      />
                    </div>
                  </div>
                  <input
                    type="file"
                    id={`image_${index}`}
                    accept="image/jpeg, image/jpg, image/png, .doc, .docx, .pdf"
                    onChange={(e) =>
                      handleImageChange(item.setState, e.target.files[0])
                    }
                    name="user_image"
                    className="hidden"
                  />
                </div>
                <p className="font-semibold">{item.label}</p>
              </div>
            ))}
          </section>
          <div className="flex justify-center mt-24 gap-8">
            <Button
              variant="contained"
              color="secondary"
              onClick={() => setValue(1)}
            >
              Prev
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => setValue(3)}
            >
              Next
            </Button>
          </div>
          <div className="flex justify-end">
            <Button
              variant="contained"
              color="success"
              onClick={handleAddEmployee}
            >
              Save
            </Button>
          </div>
        </CustomTabPanel>
        {/* officials documents */}
        <CustomTabPanel value={value} index={3}>
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
            {[
              { state: passport, setState: setPassport, label: "Passport" },
              { state: visa, setState: setVisa, label: "Visa" },
              { state: permit, setState: setPermit, label: "Permit" },
              {
                state: immigration,
                setState: setImmigration,
                label: "Immigration",
              },
            ].map((item, index) => (
              <div key={index} className="flex flex-col gap-8 p-8 items-center">
                <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                  {item.state && (
                    <div>
                      {item.state.type.startsWith("image") ? (
                        <img
                          src={URL.createObjectURL(item.state)}
                          alt={`${item.label} preview`}
                          className="min-h-full"
                        />
                      ) : (
                        <p className="text-center font-semibold">
                          {item.state.name}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="absolute top-0 h-full w-full flex justify-center items-center">
                    <div className="flex gap-2">
                      <label htmlFor={`image_${index}`}>
                        <UploadFileIcon className="text-white cursor-pointer" />
                      </label>
                      <DeleteIcon
                        className="text-white cursor-pointer"
                        onClick={() => handleImageDelete(item.setState)}
                      />
                    </div>
                  </div>
                  <input
                    type="file"
                    id={`image_${index}`}
                    accept="image/jpeg, image/jpg, image/png, .doc, .docx, .pdf"
                    onChange={(e) =>
                      handleImageChange(item.setState, e.target.files[0])
                    }
                    name="user_image"
                    className="hidden"
                  />
                </div>
                <p className="font-semibold">{item.label}</p>
              </div>
            ))}
          </section>
          <div className="flex justify-center mt-24 gap-8">
            <Button
              variant="contained"
              color="secondary"
              onClick={() => setValue(2)}
            >
              Prev
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => setValue(4)}
            >
              Next
            </Button>
          </div>
          <div className="flex justify-end">
            <Button
              variant="contained"
              color="success"
              onClick={handleAddEmployee}
            >
              Save
            </Button>
          </div>
        </CustomTabPanel>
        {/* Other documents */}
        <CustomTabPanel value={value} index={4}>
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
            {[
              {
                state: otherDocs1,
                setState: setOtherDocs1,
                label: "Other Document 1",
              },
              {
                state: otherDocs2,
                setState: setOtherDocs2,
                label: "Other Document 2",
              },
              {
                state: otherDocs3,
                setState: setOtherDocs3,
                label: "Other Document 3",
              },
              {
                state: otherDocs4,
                setState: setOtherDocs4,
                label: "Other Document 4",
              },
              {
                state: otherDocs5,
                setState: setOtherDocs5,
                label: "Other Document 5",
              },
            ].map((item, index) => (
              <div key={index} className="flex flex-col gap-8 p-8 items-center">
                <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                  {item.state && (
                    <div>
                      {item.state.type.startsWith("image") ? (
                        <img
                          src={URL.createObjectURL(item.state)}
                          alt={`${item.label} preview`}
                          className="min-h-full"
                        />
                      ) : (
                        <p className="text-center font-semibold">
                          {item.state.name}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="absolute top-0 h-full w-full flex justify-center items-center">
                    <div className="flex gap-2">
                      <label htmlFor={`image_${index}`}>
                        <UploadFileIcon className="text-white cursor-pointer" />
                      </label>
                      <DeleteIcon
                        className="text-white cursor-pointer"
                        onClick={() => handleImageDelete(item.setState)}
                      />
                    </div>
                  </div>
                  <input
                    type="file"
                    id={`image_${index}`}
                    accept="image/jpeg, image/jpg, image/png, .doc, .docx, .pdf"
                    onChange={(e) =>
                      handleImageChange(item.setState, e.target.files[0])
                    }
                    name="user_image"
                    className="hidden"
                  />
                </div>
                <p className="font-semibold">{item.label}</p>
              </div>
            ))}
          </section>
          <div className="flex justify-center mt-24 gap-8">
            <Button
              variant="contained"
              color="secondary"
              onClick={() => setValue(3)}
            >
              Prev
            </Button>
          </div>
          <div className="flex justify-end">
            <Button
              variant="contained"
              color="success"
              onClick={handleAddEmployee}
            >
              Save
            </Button>
          </div>
        </CustomTabPanel>
      </Box>
    </div>
  );
}
