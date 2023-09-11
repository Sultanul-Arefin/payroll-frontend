import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { t } from "i18next";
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
import Loader from "src/components/Loader";
import { toast } from "react-toastify";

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

export default function UpdateEmployee() {
  const { id } = useParams();
  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const [loading, setLoading] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const [employee, setEmployee] = useState({});
  console.log(employee);
  const {
    assign_to,
    company_id,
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
    // const password = form.password.value
    // bank information
    const bank_name = form.bank_name.value;
    const bank_bic_or_swift_code = form.bank_bic_or_swift_code.value;
    const bank_iban_or_account_no = form.bank_iban_or_account_no.value;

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
        // <form
        //   onSubmit={handleUpdateEmployee}
        //   className="flex flex-col p-24 gap-16 w-full bg-white h-fit rounded-lg"
        // >
        //   <div className="relative bg-gray-500 rounded-full border h-[150px] w-[150px] overflow-hidden">
        //     {userImage && (
        //       <img src={URL.createObjectURL(userImage)} alt="preview_image" />
        //     )}
        //     <div className="absolute top-0 h-full w-full flex justify-center items-center">
        //       <div className="flex gap-2">
        //         <label htmlFor="user_image">
        //           <CameraAltIcon className="text-white cursor-pointer" />
        //         </label>
        //         <DeleteIcon
        //           className="text-white cursor-pointer"
        //           onClick={() => setUserImage(null)}
        //         />
        //       </div>
        //     </div>
        //     <TextField
        //       type="file"
        //       id="user_image"
        //       accept="image/jpeg, image/jpg, image/png"
        //       onChange={(e) => setUserImage(e.target.files[0])}
        //       name="user_image"
        //       className="hidden"
        //     />
        //   </div>
        //   <div>
        //     <Typography variant="h6" className="font-semibold mb-16">
        //       Personal Information
        //     </Typography>
        //     <div className="grid sm:grid-cols-2 gap-16">
        //       <TextField label="Enter Name" name="name" defaultValue={name} />
        //       <TextField
        //         name="date_of_birth"
        //         type="date"
        //         defaultValue={user_details?.date_of_birth}
        //       />
        //       <FormControl fullWidth>
        //         <InputLabel id="gender-label">Select Gender</InputLabel>
        //         <Select
        //           defaultValue={user_details?.gender}
        //           onChange={(e) => setUpdatedGender(e.target.value)}
        //           labelId="gender-label"
        //           name="gender"
        //           id="gender"
        //           label="Select Gender"
        //         >
        //           <MenuItem value={0}>Female</MenuItem>
        //           <MenuItem value={1}>Male</MenuItem>
        //           <MenuItem value={2}>Other</MenuItem>
        //         </Select>
        //       </FormControl>
        //       <TextField
        //         label="Enter Phone Number"
        //         name="user_phone"
        //         defaultValue={user_details?.user_phone}
        //       />
        //       <TextField
        //         label="Enter Area"
        //         name="user_area"
        //         defaultValue={user_details?.user_area}
        //       />
        //       <TextField
        //         label="Enter City"
        //         name="user_city"
        //         defaultValue={user_details?.user_city}
        //       />
        //       <TextField
        //         label="Enter Zip Code"
        //         name="zip_code"
        //         defaultValue={user_details?.zip_code}
        //       />
        //       <TextField
        //         label="Enter Country"
        //         name="country_id"
        //         defaultValue={user_details?.country_id}
        //       />
        //       <TextField
        //         label="Enter Passport Number"
        //         name="passport"
        //         defaultValue={user_details?.passport}
        //       />
        //       <TextField
        //         label="Enter NID Number"
        //         name="nid"
        //         defaultValue={user_details?.nid}
        //       />
        //       <TextField
        //         label="Enter Tin Number"
        //         name="tin"
        //         defaultValue={user_details?.tin}
        //       />
        //     </div>
        //   </div>

        //   <div>
        //     <Typography variant="h6" className="font-semibold mb-16">
        //       Company Information
        //     </Typography>
        //     <div className="grid sm:grid-cols-2 gap-16">
        //       <TextField
        //         label="Enter Company Id"
        //         name="company_id"
        //         defaultValue={company_id}
        //       />
        //       <FormControl fullWidth>
        //         <InputLabel id="department-label">Enter Department</InputLabel>
        //         <Select
        //           defaultValue={department_id}
        //           labelId="department-label"
        //           id="department_id"
        //           label="Enter Department"
        //           onChange={(e) => setDepartment(e.target.value)}
        //         >
        //           {departments.map((e, i) => (
        //             <MenuItem key={i} value={e.id}>
        //               {e.department_name}
        //             </MenuItem>
        //           ))}
        //         </Select>
        //       </FormControl>
        //       <FormControl fullWidth>
        //         <InputLabel id="designation-label">
        //           Enter Designation
        //         </InputLabel>
        //         <Select
        //           defaultValue={designation_id}
        //           labelId="designation-label"
        //           id="designation_id"
        //           label="Enter Designation"
        //           onChange={(e) => setDesignation(e.target.value)}
        //         >
        //           {designations.map((e, i) => (
        //             <MenuItem key={i} value={e.id}>
        //               {e.name}
        //             </MenuItem>
        //           ))}
        //         </Select>
        //       </FormControl>
        //       <FormControl fullWidth>
        //         <InputLabel id="assign-label">Assign To</InputLabel>
        //         <Select
        //           defaultValue={assign_to}
        //           onChange={(e) => setAssign(e.target.value)}
        //           labelId="assign-label"
        //           id="assign_to"
        //           label="Assign To"
        //         >
        //           {employees.map((e, i) => (
        //             <MenuItem key={i} value={e.id}>
        //               {e.name}
        //             </MenuItem>
        //           ))}
        //         </Select>
        //       </FormControl>
        //       <TextField
        //         name="joining_date"
        //         type="date"
        //         defaultValue={user_details?.joining_date}
        //       />
        //     </div>
        //   </div>

        //   <div>
        //     <Typography variant="h6" className="font-semibold mb-16">
        //       Account Information
        //     </Typography>
        //     <div className="grid sm:grid-cols-2 gap-16">
        //       <TextField
        //         disabled
        //         label="Enter Email"
        //         name="email"
        //         defaultValue={email}
        //       />
        //       <FormControl fullWidth>
        //         <InputLabel id="payment-type-label">Payment Type</InputLabel>
        //         <Select
        //           defaultValue={user_details?.payment_type}
        //           onChange={(e) => setPaymentType(e.target.value)}
        //           labelId="payment-type-label"
        //           name="payment_type"
        //           id="payment_type"
        //           label="Payment Type"
        //         >
        //           <MenuItem value={0}>Hourly</MenuItem>
        //           <MenuItem value={1}>Weekly</MenuItem>
        //           <MenuItem value={2}>Monthly</MenuItem>
        //         </Select>
        //       </FormControl>
        //     </div>
        //   </div>
        //   <div>
        //     <Typography variant="h6" className="font-semibold mb-16">
        //       Bank Information
        //     </Typography>
        //     <div className="grid sm:grid-cols-2 gap-16">
        //       <TextField
        //         label="Enter Bank Name"
        //         name="bank_name"
        //         defaultValue={user_details?.bank_name}
        //       />
        //       <TextField
        //         label="Enter Swift Code"
        //         name="bank_bic_or_swift_code"
        //         defaultValue={user_details?.bank_bic_or_swift_code}
        //       />
        //       <TextField
        //         label="Enter Account Number"
        //         name="bank_iban_or_account_no"
        //         defaultValue={user_details?.bank_iban_or_account_no}
        //       />
        //     </div>
        //   </div>

        //   <Button
        //     variant="contained"
        //     color="secondary"
        //     type="submit"
        //     className="w-fit"
        //   >
        //     Update Employee
        //   </Button>
        // </form>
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
              <Tab label={t("EmployeeInfo")} {...a11yProps(0)} />
              <Tab label={t("OfficeInfo")} {...a11yProps(1)} />
              <Tab label={t("ContractDocs")} {...a11yProps(2)} />
              <Tab label={t("OfficialDocs")} {...a11yProps(3)} />
              <Tab label={t("OtherDocs")} {...a11yProps(4)} />
            </Tabs>
          </Box>
          {/* personal information data field */}
          <CustomTabPanel value={value} index={0}>
            <div>
              <div className="relative bg-gray-500 rounded-full border h-[150px] w-[150px] overflow-hidden">
                {userImage && (
                  <img
                    src={URL.createObjectURL(userImage)}
                    alt="preview_image"
                  />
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
                  {t("PersonalInformation")}
                </Typography>
                <div className="grid sm:grid-cols-2 gap-16">
                  <TextField
                    required
                    label={t("EnterName")}
                    name="name"
                    defaultValue={name}
                    // onChange={(e) => setUserName(e.target.value)}
                  />
                  <TextField
                    required
                    name="date_of_birth"
                    type="date"
                    label={t("EnterDOB")}
                    defaultValue={user_details?.date_of_birth}
                    // onChange={(e) => setDob(e.target.value)}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  <FormControl fullWidth>
                    <InputLabel id="gender-label">Select Gender</InputLabel>
                    <Select
                      defaultValue={user_details?.gender}
                      onChange={(e) => setUpdatedGender(e.target.value)}
                      labelId="gender-label"
                      name="gender"
                      id="gender"
                      label={t("SelectGender")}
                      required
                    >
                      <MenuItem value={0}>Female</MenuItem>
                      <MenuItem value={1}>Male</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    required
                    label={t("EnterPhoneNumber")}
                    name="user_phone"
                    defaultValue={user_details?.user_phone}
                    // onChange={(e) => setUserPhone(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterArea")}
                    name="user_area"
                    defaultValue={user_details?.user_area}
                    // onChange={(e) => setUserArea(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterCity")}
                    name="user_city"
                    defaultValue={user_details?.user_city}
                    // onChange={(e) => setUserCity(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterZipCode")}
                    name="zip_code"
                    // defaultValue={userZipCide}
                    // onChange={(e) => setUserZipCide(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterCountry")}
                    name="country_id"
                    defaultValue={user_details?.country_id}
                    // onChange={(e) => setUserCountry(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterPassportNumber")}
                    name="passport"
                    defaultValue={user_details?.passport}
                    // onChange={(e) => setUserPassportNumber(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterNIDNumber")}
                    name="nid"
                    defaultValue={user_details?.nid}
                    // onChange={(e) => setUserNidNumber(e.target.value)}
                  />
                  <TextField
                    required
                    label={t("EnterTinNumber")}
                    name="tin"
                    defaultValue={user_details?.tin}
                    // onChange={(e) => setUserTinNumber(e.target.value)}
                  />
                </div>
                <div className="flex justify-center mt-24">
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => setValue(1)}
                  >
                    {t("Next")}
                  </Button>
                </div>
              </div>
            </div>
          </CustomTabPanel>
          {/* office information data field */}
          <CustomTabPanel value={value} index={1}>
            <div>
              <Typography variant="h6" className="font-semibold mb-16">
                {t("CompanyInformation")}
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  label={t("EnterCompanyId")}
                  name="company_id"
                  defaultValue={company_id}
                  // onChange={(e) => setCompanyId(e.target.value)}
                />
                <TextField
                  name="joining_date"
                  type="date"
                  label={t("EnterJoiningDate")}
                  defaultValue={user_details?.joining_date}
                  // onChange={(e) => setJoiningDate(e.target.value)}
                />
                <FormControl fullWidth>
                  <InputLabel id="department-label">
                    {t("EnterDepartment")}
                  </InputLabel>
                  <Select
                    defaultValue={department_id}
                    labelId="department-label"
                    id="department_id"
                    label={t("EnterDepartment")}
                    // onChange={(e) => setDepartment(e.target.value)}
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
                    {t("EnterDesignation")}
                  </InputLabel>
                  <Select
                    defaultValue={designation_id}
                    labelId="designation-label"
                    id="designation_id"
                    label={t("EnterDesignation")}
                    // onChange={(e) => setDesignation(e.target.value)}
                  >
                    {designations.map((e, i) => (
                      <MenuItem key={i} value={e.id}>
                        {e.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel id="assign-label">{t("AssignTo")}</InputLabel>
                  <Select
                    defaultValue={assign_to}
                    onChange={(e) => setAssign(e.target.value)}
                    labelId="assign-label"
                    id="assign_to"
                    label={t("AssignTo")}
                  >
                    {employees.map((e, i) => (
                      <MenuItem key={i} value={e.id}>
                        {e.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel id="payslip-label">{t("PayslipType")}</InputLabel>
                  <Select
                    // defaultValue={payslipType}
                    onChange={(e) => setPayslipType(e.target.value)}
                    labelId="payslip-label"
                    name="payslip"
                    id="payslip"
                    label={t("PayslipType")}
                    required
                  >
                    <MenuItem value={0}>Universal</MenuItem>
                    <MenuItem value={1}>French</MenuItem>
                  </Select>
                </FormControl>
              </div>
              <div>
                <Typography variant="h6" className="font-semibold my-16">
                  {t("AccountInformation")}
                </Typography>
                <div className="grid sm:grid-cols-2 gap-16">
                  <TextField
                    label={t("EnterEmail")}
                    name="email"
                    type="text"
                    defaultValue={email}
                    // onChange={(e) => setAccountEmail(e.target.value)}
                  />
                  {/* <TextField
                    label={t("EnterPassword")}
                    name="password"
                    type="password"
                    defaultValue={accountPassword}
                    onChange={(e) => setAccountPassword(e.target.value)}
                  /> */}
                </div>
              </div>
              <div>
                <Typography variant="h6" className="font-semibold my-16">
                  {t("BankInformation")}
                </Typography>
                <div className="grid sm:grid-cols-2 gap-16">
                  <FormControl fullWidth>
                    <InputLabel id="payment-type-label">
                      Payment Type
                    </InputLabel>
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
                  <TextField
                    label={t("EnterBankName")}
                    name="bank_name"
                    defaultValue={user_details?.bank_name}
                    // onChange={(e) => setBankName(e.target.value)}
                  />
                  <TextField
                    label={t("EnterSwiftCode")}
                    name="bank_bic_or_swift_code"
                    defaultValue={user_details?.bank_bic_or_swift_code}
                    // onChange={(e) => setSwiftCode(e.target.value)}
                  />
                  <TextField
                    label={t("EnterAccountNumber")}
                    name="bank_iban_or_account_no"
                    defaultValue={user_details?.bank_iban_or_account_no}
                    // onChange={(e) => setAccountNumber(e.target.value)}
                  />
                </div>
              </div>
              {/* <div>
                <Typography variant="h6" className="font-semibold my-16">
                  {t("WagesSetup")}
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
                    <p>{t("WagesSetup(FixedPay)")}</p>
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
                    label={t("Ordinary")}
                    name="MATERNITY LEAVE RATE (PER HR)"
                    defaultValue={ordinaryTimeRate}
                    onChange={(e) => setOrdinaryTimeRate(e.target.value)}
                  />
                  <TextField
                    label={t("Maternity")}
                    name="MATERNITY LEAVE RATE (PER HR)"
                    defaultValue={maternityLeaveRate}
                    onChange={(e) => setMaternityLeaveRate(e.target.value)}
                  />
                  <TextField
                    label={t("PaidSick")}
                    name="PAID SICK LEAVE RATE (PER HR)"
                    defaultValue={paidSickLeaveRate}
                    onChange={(e) => setPaidSickLeaveRate(e.target.value)}
                  />
                  <TextField
                    label={t("UnPaidSick")}
                    name="UNPAID SICK LEAVE RATE (PER HR)"
                    defaultValue={unPaidSickLeaveRate}
                    onChange={(e) => setUnPaidSickLeaveRate(e.target.value)}
                  />
                  <TextField
                    label={t("Absent")}
                    name="ABSENT"
                    defaultValue={absent}
                    onChange={(e) => setAbsent(e.target.value)}
                  />
                  <TextField
                    label={t("DoubleOvertime")}
                    name="DOUBLE OVERTIME RATE (PER HR)"
                    defaultValue={doubleOverTimeRate}
                    onChange={(e) => setDoubleOverTimeRate(e.target.value)}
                  />
                  <TextField
                    label={t("RecuperatedHours")}
                    name="RECUPERATED HOURS (PER HR)"
                    defaultValue={recuperatedHours}
                    onChange={(e) => setRecuperatedHours(e.target.value)}
                  />
                  <TextField
                    label={t("Bonus")}
                    name="BONUS (PER HR)"
                    defaultValue={bonus}
                    onChange={(e) => setBonus(e.target.value)}
                  />
                  <TextField
                    label={t("Overtime")}
                    name="OVERTIME RATE (PER HR)"
                    defaultValue={overTimeRate}
                    onChange={(e) => setOverTimeRate(e.target.value)}
                  />
                  <TextField
                    label={t("HolidayRate")}
                    name="HOLIDAY RATE (PER HR)"
                    defaultValue={holidayRate}
                    onChange={(e) => setHolidayRate(e.target.value)}
                  />
                </div>
              </div> */}
              <div className="flex justify-center mt-24 gap-8">
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setValue(0)}
                >
                  {t("Prev")}
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setValue(2)}
                >
                  {t("Next")}
                </Button>
              </div>
              <div className="flex justify-end">
                <Button
                  variant="contained"
                  color="success"
                  onClick={handleUpdateEmployee}
                >
                  {t("Save")}
                </Button>
              </div>
            </div>
          </CustomTabPanel>
          {/* contract documents */}
          <CustomTabPanel value={value} index={2}>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
              {[
                { state: nid, setState: setNid, label: t("NationalIDCard") },
                { state: cv, setState: setCv, label: t("CV/Resume") },
                {
                  state: contractLetter,
                  setState: setContractLetter,
                  label: t("ContractLetter"),
                },
                {
                  state: changeContractLetter,
                  setState: setChangeContractLetter,
                  label: t("ChangeContractLetter"),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-8 p-8 items-center"
                >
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
                {t("Prev")}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setValue(3)}
              >
                {t("Next")}
              </Button>
            </div>
            <div className="flex justify-end">
              <Button
                variant="contained"
                color="success"
                onClick={handleUpdateEmployee}
              >
                {t("Save")}
              </Button>
            </div>
          </CustomTabPanel>
          {/* officials documents */}
          <CustomTabPanel value={value} index={3}>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
              {[
                {
                  state: passport,
                  setState: setPassport,
                  label: t("Passport"),
                },
                { state: visa, setState: setVisa, label: t("Visa") },
                { state: permit, setState: setPermit, label: t("Permit") },
                {
                  state: immigration,
                  setState: setImmigration,
                  label: t("Immigration"),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-8 p-8 items-center"
                >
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
                {t("Prev")}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setValue(4)}
              >
                {t("Next")}
              </Button>
            </div>
            <div className="flex justify-end">
              <Button
                variant="contained"
                color="success"
                onClick={handleUpdateEmployee}
              >
                {t("Save")}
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
                  label: t("OtherDocument"),
                },
                {
                  state: otherDocs2,
                  setState: setOtherDocs2,
                  label: t("OtherDocument"),
                },
                {
                  state: otherDocs3,
                  setState: setOtherDocs3,
                  label: t("OtherDocument"),
                },
                {
                  state: otherDocs4,
                  setState: setOtherDocs4,
                  label: t("OtherDocument"),
                },
                {
                  state: otherDocs5,
                  setState: setOtherDocs5,
                  label: t("OtherDocument"),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-8 p-8 items-center"
                >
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
                  <p className="font-semibold">
                    {item.label} {index + 1}
                  </p>
                </div>
              ))}
            </section>
            <div className="flex justify-center mt-24 gap-8">
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setValue(3)}
              >
                {t("Prev")}
              </Button>
            </div>
            <div className="flex justify-end">
              <Button
                variant="contained"
                color="success"
                onClick={handleUpdateEmployee}
              >
                {t("Save")}
              </Button>
            </div>
          </CustomTabPanel>
        </Box>
      )}
    </div>
  );
}
