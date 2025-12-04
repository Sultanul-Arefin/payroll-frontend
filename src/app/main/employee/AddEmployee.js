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
  Stack,
  Autocomplete,
  FormGroup,
  FormControlLabel,
  Switch,
  Modal,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DeleteIcon from "@mui/icons-material/Delete";
import { MoonLoader } from "react-spinners";
import { useTranslation } from "react-i18next";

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

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  padding: 2,
  bgcolor: "background.paper",
  borderRadius: "16px",
  boxShadow: 24,
};

export default function AddEmployee() {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  // personal information states
  const [userImage, setUserImage] = useState(null);
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userArea, setUserArea] = useState("");
  const [userCity, setUserCity] = useState("");
  const [userZipCode, setUserZipCode] = useState("");
  const [userState, setUserState] = useState("");
  const [userRegion, setUserRegion] = useState("");
  const [religion, setReligion] = useState("");
  // for india
  const [uanNo, setUanNo] = useState("");
  const [pfNo, setPfNo] = useState("");
  const [esiNo, setEsiNo] = useState("");
  // for australlia 
  const [abn, setAbn] = useState("");
  // for japanese
  const [dependent, setDependent] = useState("");
  const [openNID, setOpenNID] = useState(false);
  const [userNidNumber, setUserNidNumber] = useState("");

  const [healthInsurence, setHealthInsurence] = useState(false);
  const [healthInsurenceName, setHealthInsurenceName] = useState("");

  const [openOtherNumber, setOpenOtherNumber] = useState(false);
  const [otherNumberName, setOtherNumberName] = useState("");
  const [otherNumber, setOtherNumber] = useState("");
  const [otherNumbersList, setOtherNumbersList] = useState([]);

  const [openTaxNumber, setOpenTaxNumber] = useState(false);
  const [taxNumber, setTaxNumber] = useState("");

  const [openVisaNumber, setOpenVisaNumber] = useState(false);
  const [visaNumber, setVisaNumber] = useState("");

  const [openSocialNumber, setOpenSocialNumber] = useState(false);
  const [socialNumber, setSocialNumber] = useState("");

  const [openPensionNumber, setOpenPensionNumber] = useState(false);
  const [pensionNumber, setPensionNumber] = useState("");

  const [openPensionPin, setOpenPensionPin] = useState(false);
  const [pensionPin, setPensionPin] = useState("");

  const [openPensionAdminstration, setOpenPensionAdminstration] =
    useState(false);
  const [pensionAdminstration, setPensionAdminstration] = useState("");

  const [openWorkNumber, setOpenWorkNumber] = useState(false);
  const [workNumber, setWorkNumber] = useState("");

  const [openNICategory, setOpenNICategory] = useState(false);
  const [niCategory, setNICategory] = useState("");

  const [openInNumber, setOpenInNumber] = useState(false);
  const [inNumber, setInNumber] = useState("");

  const [openTINNumber, setOpenTINNumber] = useState(false);
  const [tinNumber, setTINNumber] = useState("");

  const handleAddNumber = () => {
    // Create a new object with the current input values
    const newNumber = {
      type: otherNumberName,
      value: otherNumber,
    };

    // Add the new object to the list
    setOtherNumbersList([...otherNumbersList, newNumber]);

    // Clear the input fields after adding
    setOtherNumberName("");
    setOtherNumber("");
  };
  const [coutnries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  const handleCountryChange = (event, newValue) => {
    const selectedCountry = coutnries.find(
      (country) => country.name === newValue
    );
    setSelectedCountry(selectedCountry ? selectedCountry.id : null);
  };
  // ofiice information states
  // const [companyId, setCompanyId] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [assign, setAssign] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  const [payslipType, setPayslipType] = useState("");
  const [attendanceType, setAttendanceType] = useState("");
  // account information
  const [accountEmail, setAccountEmail] = useState("");
  // const [accountPassword, setAccountPassword] = useState("");
  // bank information
  const [bankName, setBankName] = useState("");
  const [swiftCode, setSwiftCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  //wages setup states
  const [fixed, isFixed] = useState(false);
  const [wages, setWages] = useState(null);
  const [ordinaryTimeRate, setOrdinaryTimeRate] = useState(null);
  const [maternityLeaveRate, setMaternityLeaveRate] = useState(null);
  const [paidSickLeaveRate, setPaidSickLeaveRate] = useState(null);
  const [unPaidSickLeaveRate, setUnPaidSickLeaveRate] = useState(null);
  const [absent, setAbsent] = useState(null);
  const [doubleOverTimeRate, setDoubleOverTimeRate] = useState(null);
  const [recuperatedHours, setRecuperatedHours] = useState(null);
  const [bonus, setBonus] = useState(null);
  const [overTimeRate, setOverTimeRate] = useState(null);
  const [holidayRate, setHolidayRate] = useState(null);

  // get country list
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/country-list`
        );
        const jsonData = await response.json();
        setCountries(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //get calculation values
  const companyInfoLS = JSON.parse(localStorage.getItem("companyInfo"));
  const workDays = companyInfoLS.no_of_working_days_per_week;
  const workHours = companyInfoLS.working_hours_per_day;

  let payHour = ((workDays * workHours * 52) / 12).toFixed(0);

  useEffect(() => {
    // Check if wages is updated and fixed is true
    if (wages !== null && fixed) {
      // Update other states based on 10% of wages
      setOrdinaryTimeRate((wages / payHour).toFixed(2));
      setMaternityLeaveRate((wages / payHour).toFixed(2));
      setPaidSickLeaveRate((wages / payHour).toFixed(2));
      setUnPaidSickLeaveRate((wages / payHour).toFixed(2));
      setAbsent((wages / payHour).toFixed(2));
      setDoubleOverTimeRate(((wages / payHour) * 2).toFixed(2));
      setRecuperatedHours((wages / payHour).toFixed(2));
      setBonus((wages / payHour).toFixed(2));
      setOverTimeRate(((wages / payHour) * 1.5).toFixed(2));
      setHolidayRate((wages / payHour).toFixed(2));
    }
    // Check if fixed is default and user updated the value of ordinary time rate
    else if (!fixed && ordinaryTimeRate !== null) {
      // Update other states based on 10 times more the ordinary time rate
      setMaternityLeaveRate(ordinaryTimeRate * 1);
      setPaidSickLeaveRate(ordinaryTimeRate * 1);
      setUnPaidSickLeaveRate(ordinaryTimeRate * 1);
      setAbsent(ordinaryTimeRate * 1);
      setDoubleOverTimeRate(ordinaryTimeRate * 2);
      setRecuperatedHours(ordinaryTimeRate * 1);
      setBonus(ordinaryTimeRate * 1);
      setOverTimeRate(ordinaryTimeRate * 1.5);
      setHolidayRate(ordinaryTimeRate * 1);
    }
  }, [wages, fixed, ordinaryTimeRate]);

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
  const [managers, setManagers] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  //add a employee
  const handleAddEmployee = () => {
    setLoader(true);
    const formData = new FormData();
    // personal information
    if (userImage !== null) {
      formData.append("user_image", userImage);
    }
    formData.append("name", userName);
    formData.append("date_of_birth", dob);
    formData.append("gender", gender);
    formData.append("user_phone", userPhone);
    formData.append("user_area", userArea);
    formData.append("user_city", userCity);
    formData.append("zip_code", userZipCode);
    formData.append("country_id", selectedCountry);
    formData.append("religion", religion);
    formData.append("state", userState);
    formData.append("region", userRegion);
    formData.append("national_insurance_number", inNumber);
    formData.append("ni_category", niCategory);
    formData.append("tin_number", tinNumber);
    formData.append("health_insurance", healthInsurenceName);

    if (selectedCountry === 100) {
      formData.append("uan_no", uanNo);
      formData.append("pf_no", pfNo);
      formData.append("esi_no", esiNo);
    }

    if (selectedCountry === 13) {
      formData.append("abn_number", abn);
    }

    if (selectedCountry === 111) {
      formData.append("dependent", dependent);
    }

    formData.append("national_identity_number", userNidNumber);
    formData.append("tax_number", taxNumber);
    formData.append("social_security_number", socialNumber);
    formData.append("pension_number", pensionNumber);
    formData.append("pension_pin", pensionPin);
    formData.append("pension_administrator", pensionAdminstration);
    formData.append("visa_number", visaNumber);
    formData.append("work_permit_number", workNumber);
    formData.append("others_number", JSON.stringify(otherNumbersList));
    // company information
    formData.append("customer_id", userId);
    formData.append("joining_date", joiningDate);
    formData.append("department_id", department);
    formData.append("designation_id", designation);
    formData.append("assign_to", assign);
    formData.append("payslip_type", payslipType);
    formData.append("employee_type", employeeType);
    formData.append("attendance_type", attendanceType);
    // account information
    formData.append("email", accountEmail);
    // formData.append("password", accountPassword);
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
    {
      contractLetter && formData.append("contract_letter", contractLetter);
    }
    {
      changeContractLetter &&
        formData.append("change_contract_letter", changeContractLetter);
    }
    {
      nid && formData.append("national_id_card", nid);
    }
    {
      cv && formData.append("cv", cv);
    }
    //official docs
    {
      passport && formData.append("passport", passport);
    }
    {
      visa && formData.append("visa", visa);
    }
    {
      permit && formData.append("work_permit", permit);
    }
    {
      immigration && formData.append("immigration_application", immigration);
    }
    //other docs
    {
      otherDocs1 && formData.append("other_docs_1", otherDocs1);
    }
    {
      otherDocs2 && formData.append("other_docs_2", otherDocs2);
    }
    {
      otherDocs3 && formData.append("other_docs_3", otherDocs3);
    }
    {
      otherDocs4 && formData.append("other_docs_4", otherDocs4);
    }
    {
      otherDocs5 && formData.append("other_docs_5", otherDocs5);
    }
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    if (wages === null && ordinaryTimeRate === null) {
      toast.error("Please Fill the wages field!");
      setLoader(false);
    } else {
      fetch(`${process.env.REACT_APP_API_ROOT}/user`, requestOptions)
        .then((response) => response.json())
        .then((jsonResponse) => {
          if (jsonResponse.status === "success") {
            toast.success(jsonResponse.message);
            setLoader(false);
            navigate("/company/employee");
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
  //get manager
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user?is_manager=1`,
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
        setManagers(jsonData.data);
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
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/designation`,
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

        setDesignations(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //get employee id
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/get-customer-id`,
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

        setUserId(jsonData?.data?.customer_id);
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
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/departments`,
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
            // onChange={handleChange}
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
                {t("PersonalInformation")}
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  required
                  label={t("EnterName")}
                  name="name"
                  defaultValue={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />

                <TextField required value={userId} disabled />

                <TextField
                  required
                  label={t("EnterEmail")}
                  name="email"
                  type="text"
                  defaultValue={accountEmail}
                  onChange={(e) => setAccountEmail(e.target.value)}
                />

                <TextField
                  label={t("EnterReligion")}
                  name="religion"
                  type="text"
                  defaultValue={religion}
                  onChange={(e) => setReligion(e.target.value)}
                />

                <TextField
                  required
                  name="date_of_birth"
                  type="date"
                  label={t("EnterDOB")}
                  defaultValue={dob}
                  onChange={(e) => setDob(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
                <FormControl fullWidth required>
                  <InputLabel id="gender-label">{t("SelectGender")}</InputLabel>
                  <Select
                    defaultValue={gender}
                    onChange={(e) => setGender(e.target.value)}
                    labelId="gender-label"
                    name="gender"
                    id="gender"
                    label={t("SelectGender")}
                  >
                    <MenuItem value={0}>{t("Female")}</MenuItem>
                    <MenuItem value={1}>{t("Male")}</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  required
                  label={t("EnterPhoneNumber")}
                  name="user_phone"
                  defaultValue={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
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
                        label={t("SelectCountry")}
                        InputProps={{
                          ...params.InputProps,
                          type: "search",
                        }}
                      />
                    )}
                  />
                </Stack>

                <TextField
                  label={t("EnterState")}
                  name="user_state"
                  defaultValue={userState}
                  onChange={(e) => setUserState(e.target.value)}
                />

                <TextField
                  label={t("EnterRegion")}
                  name="user_region"
                  defaultValue={userRegion}
                  onChange={(e) => setUserRegion(e.target.value)}
                />

                {/* <TextField
                  label={t("EnterINNumber")}
                  name="national_insurance_number"
                  defaultValue={nationalInsuranceNumber}
                  onChange={(e) => setNationalInsuranceNumber(e.target.value)}
                />

                <TextField
                  label={t("EnterNICategorey")}
                  name="ni_category"
                  defaultValue={niCategory}
                  onChange={(e) => setNiCategory(e.target.value)}
                /> */}

                {/* india  */}
                {selectedCountry === 100 && (
                  <>
                    <TextField
                      required
                      label={t("EnterUANNo")}
                      name="uan_no"
                      defaultValue={uanNo}
                      onChange={(e) => setUanNo(e.target.value)}
                    />
                    <TextField
                      required
                      label={t("EnterPFNo")}
                      name="pf_no"
                      defaultValue={pfNo}
                      onChange={(e) => setPfNo(e.target.value)}
                    />
                    <TextField
                      required
                      label={t("EnterESINo")}
                      name="esi_no"
                      defaultValue={esiNo}
                      onChange={(e) => setEsiNo(e.target.value)}
                    />
                  </>
                )}

                {/* australlia  */}
                {selectedCountry === 13 && (
                  <TextField
                    required
                    label={t("EnterABNNumber")}
                    name="abn_number"
                    defaultValue={abn}
                    onChange={(e) => setAbn(e.target.value)}
                  />
                )}

                {/* japanese  */}
                {selectedCountry === 111 && (
                  <TextField
                    required
                    label={t("EnterDependent")}
                    name="dependent"
                    defaultValue={dependent}
                    onChange={(e) => setDependent(e.target.value)}
                  />
                )}
                <TextField
                  required
                  label={t("EnterStreetAddress")}
                  name="user_area"
                  defaultValue={userArea}
                  onChange={(e) => setUserArea(e.target.value)}
                />

                <TextField
                  required
                  label={t("EnterCity")}
                  name="user_city"
                  defaultValue={userCity}
                  onChange={(e) => setUserCity(e.target.value)}
                />

                <TextField
                  required
                  label={t("EnterZipCode")}
                  name="zip_code"
                  defaultValue={userZipCode}
                  onChange={(e) => setUserZipCode(e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-16 mt-12">
                <div className="flex flex-col gap-8">
                  {/* nid number  */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openNID}
                          onChange={(e) => setOpenNID(e.target.checked)}
                        />
                      }
                      label={t("EnterNIDNumber")}
                    />
                  </FormGroup>
                  {openNID && (
                    <TextField
                      label={t("EnterNIDNumber")}
                      name="nid"
                      defaultValue={userNidNumber}
                      onChange={(e) => setUserNidNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* health Insurence */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={healthInsurence}
                          onChange={(e) => setHealthInsurence(e.target.checked)}
                        />
                      }
                      label={t("EnterHealthInsurence")}
                    />
                  </FormGroup>
                  {healthInsurence && (
                    <TextField
                      label={t("EnterHealthInsurence")}
                      name="nid"
                      defaultValue={healthInsurenceName}
                      onChange={(e) => setHealthInsurenceName(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* work number  */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openWorkNumber}
                          onChange={(e) => setOpenWorkNumber(e.target.checked)}
                        />
                      }
                      label={t("EnterWorkPermitNumber")}
                    />
                  </FormGroup>
                  {openWorkNumber && (
                    <TextField
                      label={t("EnterWorkPermitNumber")}
                      defaultValue={workNumber}
                      onChange={(e) => setWorkNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* tax number  */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openTaxNumber}
                          onChange={(e) => setOpenTaxNumber(e.target.checked)}
                        />
                      }
                      label={t("EnterTaxNumber")}
                    />
                  </FormGroup>
                  {openTaxNumber && (
                    <TextField
                      label={t("EnterTaxNumber")}
                      defaultValue={taxNumber}
                      onChange={(e) => setTaxNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* Visa Number */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openVisaNumber}
                          onChange={(e) => setOpenVisaNumber(e.target.checked)}
                        />
                      }
                      label={t("EnterVisaNumber")}
                    />
                  </FormGroup>
                  {openVisaNumber && (
                    <TextField
                      label={t("EnterVisaNumber")}
                      value={visaNumber}
                      onChange={(e) => setVisaNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* Social Security Number */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openSocialNumber}
                          onChange={(e) =>
                            setOpenSocialNumber(e.target.checked)
                          }
                        />
                      }
                      label={t("EnterSocialSecurityNumber")}
                    />
                  </FormGroup>
                  {openSocialNumber && (
                    <TextField
                      label={t("EnterSocialSecurityNumber")}
                      value={socialNumber}
                      onChange={(e) => setSocialNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* Pension Number */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openPensionNumber}
                          onChange={(e) =>
                            setOpenPensionNumber(e.target.checked)
                          }
                        />
                      }
                      label={t("EnterPensionNumber")}
                    />
                  </FormGroup>
                  {openPensionNumber && (
                    <TextField
                      label={t("EnterPensionNumber")}
                      value={pensionNumber}
                      onChange={(e) => setPensionNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* Pension PIN */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openPensionPin}
                          onChange={(e) => setOpenPensionPin(e.target.checked)}
                        />
                      }
                      label={t("EnterPensionPin")}
                    />
                  </FormGroup>
                  {openPensionPin && (
                    <TextField
                      label={t("EnterPensionPin")}
                      value={pensionPin}
                      onChange={(e) => setPensionPin(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* Pension Admin */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openPensionAdminstration}
                          onChange={(e) =>
                            setOpenPensionAdminstration(e.target.checked)
                          }
                        />
                      }
                      label={t("EnterPensionAdminstration")}
                    />
                  </FormGroup>
                  {openPensionAdminstration && (
                    <TextField
                      label={t("EnterPensionAdminstration")}
                      value={pensionAdminstration}
                      onChange={(e) => setPensionAdminstration(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* NI Category */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openNICategory}
                          onChange={(e) => setOpenNICategory(e.target.checked)}
                        />
                      }
                      label={t("EnterNINumber(UK)")}
                    />
                  </FormGroup>
                  {openNICategory && (
                    <TextField
                      label={t("EnterNINumber(UK)")}
                      name="niCategory"
                      value={niCategory}
                      onChange={(e) => setNICategory(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* In Number */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openInNumber}
                          onChange={(e) => setOpenInNumber(e.target.checked)}
                        />
                      }
                      label={t("EnterInNumber")}
                    />
                  </FormGroup>
                  {openInNumber && (
                    <TextField
                      label={t("EnterInNumber")}
                      name="inNumber"
                      value={inNumber}
                      onChange={(e) => setInNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  {/* TIN Number */}
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={openTINNumber}
                          onChange={(e) => setOpenTINNumber(e.target.checked)}
                        />
                      }
                      label={t("EnterTINNumber")}
                    />
                  </FormGroup>
                  {openTINNumber && (
                    <TextField
                      label={t("EnterTINNumber")}
                      name="tinNumber"
                      value={tinNumber}
                      onChange={(e) => setTINNumber(e.target.value)}
                      fullWidth
                    />
                  )}
                </div>

                <div className="flex flex-col gap-8">
                  <div className="flex justify-between">
                    <FormGroup>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={openOtherNumber}
                            onChange={(e) =>
                              setOpenOtherNumber(e.target.checked)
                            }
                          />
                        }
                        label={t("ExtraDocuments")}
                      />
                    </FormGroup>
                    <Button
                      onClick={handleOpen}
                      variant="contained"
                      disabled={otherNumbersList.length === 0}
                      color="secondary"
                      size="small"
                    >
                      {t("View")}
                    </Button>
                  </div>

                  {openOtherNumber && (
                    <div className="flex gap-8 items-center">
                      <TextField
                        required
                        label={t("EnterOtherDocumentName")}
                        value={otherNumberName}
                        onChange={(e) => setOtherNumberName(e.target.value)}
                        fullWidth
                      />
                      <TextField
                        required
                        label={t("EnterOtherDocumentNumber")}
                        value={otherNumber}
                        onChange={(e) => setOtherNumber(e.target.value)}
                        fullWidth
                      />
                      <Button
                        variant="contained"
                        color="secondary"
                        type="submit"
                        onClick={handleAddNumber}
                        disabled={otherNumber === "" || otherNumberName === ""}
                      >
                        {t("Add")}
                      </Button>
                    </div>
                  )}

                  <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                  >
                    <Box sx={style}>
                      <p className="font-semibold">
                        {t("ExtraDocumentsName&Numbers")}
                      </p>
                      <TableContainer className="rounded-xl my-8">
                        {" "}
                        {/* Add rounded class here */}
                        <Table aria-label="simple table" className="rounded-xl">
                          {" "}
                          {/* Add rounded class here */}
                          <TableHead className="bg-navy">
                            <TableRow>
                              <TableCell className="text-white">SL</TableCell>
                              <TableCell className="text-white">
                                {t("DocumentName")}
                              </TableCell>
                              <TableCell className="text-white">
                                {t("DocumentNumber")}
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {otherNumbersList.map((row, i) => (
                              <TableRow key={i}>
                                <TableCell className="border-b border-navy">
                                  {i + 1}
                                </TableCell>
                                <TableCell className="border-b border-navy">
                                  {row.type}
                                </TableCell>
                                <TableCell className="border-b border-navy">
                                  {row.value}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={handleClose}
                        size="small"
                      >
                        {t("Close")}
                      </Button>
                    </Box>
                  </Modal>
                </div>
              </div>

              <p className="mt-48 mb-12 text-center font-semibold text-navy">
                {t("PleaseUpdateAllFieldsToContinue")}
              </p>
              <div className="flex justify-center">
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setValue(1)}
                  disabled={
                    userName === "" ||
                    accountEmail === "" ||
                    dob === "" ||
                    gender === "" ||
                    userPhone === "" ||
                    userArea === "" ||
                    userCity === "" ||
                    userZipCode === "" ||
                    selectedCountry === ""
                  }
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
                required
                name="joining_date"
                type="date"
                label={t("EnterJoiningDate")}
                InputLabelProps={{
                  shrink: true,
                }}
                defaultValue={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
              />
              <FormControl fullWidth required>
                <InputLabel id="department-label">
                  {t("EnterDepartment")}
                </InputLabel>
                <Select
                  defaultValue={department}
                  labelId="department-label"
                  id="department_id"
                  label={t("EnterDepartment")}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  {departments.map((e, i) => (
                    <MenuItem key={i} value={e.id}>
                      {e.department_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel id="designation-label">
                  {t("EnterDesignation")}
                </InputLabel>
                <Select
                  defaultValue={designation}
                  labelId="designation-label"
                  id="designation_id"
                  label={t("EnterDesignation")}
                  onChange={(e) => setDesignation(e.target.value)}
                >
                  {designations.map((e, i) => (
                    <MenuItem key={i} value={e.id}>
                      {e.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel id="designation-label">
                  {t("EmployeeType")}
                </InputLabel>
                <Select
                  defaultValue={employeeType}
                  labelId="designation-label"
                  id="designation_id"
                  label={t("EmployeeType")}
                  onChange={(e) => setEmployeeType(e.target.value)}
                >
                  <MenuItem value={"1"}>{t("FullTime")}</MenuItem>
                  <MenuItem value={"2"}>{t("PartTime")}</MenuItem>
                  <MenuItem value={"3"}>{t("FlexibleTime")}</MenuItem>
                  <MenuItem value={"4"}>{t("Contractual")}</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel id="assign-label">{t("LineManager")}</InputLabel>
                <Select
                  defaultValue={assign}
                  onChange={(e) => setAssign(e.target.value)}
                  labelId="assign-label"
                  id="assign_to"
                  label={t("LineManager")}
                >
                  {managers.map((e, i) => (
                    <MenuItem key={i} value={e.id}>
                      {e.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel id="payslip-label">{t("PayslipType")}</InputLabel>
                <Select
                  defaultValue={payslipType}
                  onChange={(e) => setPayslipType(e.target.value)}
                  labelId="payslip-label"
                  name="payslip"
                  id="payslip"
                  label={t("PayslipType")}
                  required
                >
                  <MenuItem value={1}>{t("Universal")}</MenuItem>
                  <MenuItem value={2}>{t("French")}</MenuItem>
                  <MenuItem value={3}>{t("UK")}</MenuItem>
                  <MenuItem value={4}>{t("USA")}</MenuItem>
                  <MenuItem value={5}>{t("India")}</MenuItem>
                  <MenuItem value={6}>{t("German")}</MenuItem>
                  <MenuItem value={7}>{t("Africa")}</MenuItem>
                  <MenuItem value={8}>{t("Australian")}</MenuItem>
                  <MenuItem value={9}>{t("Portuguese")}</MenuItem>
                  <MenuItem value={10}>{t("Japanese")}</MenuItem>
                  <MenuItem value={11}>{t("Spanish")}</MenuItem>
                  <MenuItem value={12}>{t("Swidish")}</MenuItem>
                  <MenuItem value={13}>{t("Turkey")}</MenuItem>
                  <MenuItem value={14}>{t("UAE")}</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel id="attendance-label">
                  {t("AttendanceType")}
                </InputLabel>
                <Select
                  defaultValue={attendanceType}
                  onChange={(e) => setAttendanceType(e.target.value)}
                  labelId="attendance-label"
                  name="attendance"
                  id="attendance"
                  label={t("AttendanceType")}
                  required
                >
                  <MenuItem value={1}>Web</MenuItem>
                  <MenuItem value={2}>Machine</MenuItem>
                </Select>
              </FormControl>
            </div>
            <div>
              <Typography variant="h6" className="font-semibold my-16">
                {t("BankInformation")}
              </Typography>
              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  required
                  label={t("EnterBankName")}
                  name="bank_name"
                  defaultValue={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                />
                <TextField
                  required
                  label={t("EnterSwiftCode")}
                  name="bank_bic_or_swift_code"
                  defaultValue={swiftCode}
                  onChange={(e) => setSwiftCode(e.target.value)}
                />
                <TextField
                  required
                  label={t("EnterAccountNumber")}
                  name="bank_iban_or_account_no"
                  defaultValue={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                />
              </div>
            </div>
            <div>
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
                    type="number"
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-16">
                <TextField
                  label={t("Ordinary")}
                  name="MATERNITY LEAVE RATE (PER HR)"
                  value={
                    ordinaryTimeRate !== null ? ordinaryTimeRate.toString() : ""
                  }
                  onChange={(e) => setOrdinaryTimeRate(e.target.value)}
                  type="number"
                />
                <TextField
                  label={t("Maternity")}
                  name="MATERNITY LEAVE RATE (PER HR)"
                  value={
                    maternityLeaveRate !== null
                      ? maternityLeaveRate.toString()
                      : ""
                  }
                  type="number"
                  onChange={(e) => setMaternityLeaveRate(e.target.value)}
                />
                <TextField
                  label={t("PaidSick")}
                  name="PAID SICK LEAVE RATE (PER HR)"
                  value={
                    paidSickLeaveRate !== null
                      ? paidSickLeaveRate.toString()
                      : ""
                  }
                  type="number"
                  onChange={(e) => setPaidSickLeaveRate(e.target.value)}
                />
                <TextField
                  label={t("UnPaidSick")}
                  name="UNPAID SICK LEAVE RATE (PER HR)"
                  value={
                    unPaidSickLeaveRate !== null
                      ? unPaidSickLeaveRate.toString()
                      : ""
                  }
                  type="number"
                  onChange={(e) => setUnPaidSickLeaveRate(e.target.value)}
                />
                <TextField
                  label={t("Absent")}
                  name="ABSENT"
                  value={absent !== null ? absent.toString() : ""}
                  type="number"
                  onChange={(e) => setAbsent(e.target.value)}
                />
                <TextField
                  label={t("DoubleOvertime")}
                  name="DOUBLE OVERTIME RATE (PER HR)"
                  value={
                    doubleOverTimeRate !== null
                      ? doubleOverTimeRate.toString()
                      : ""
                  }
                  type="number"
                  onChange={(e) => setDoubleOverTimeRate(e.target.value)}
                />
                <TextField
                  label={t("RecuperatedHours")}
                  name="RECUPERATED HOURS (PER HR)"
                  value={
                    recuperatedHours !== null ? recuperatedHours.toString() : ""
                  }
                  type="number"
                  onChange={(e) => setRecuperatedHours(e.target.value)}
                />
                <TextField
                  label={t("Bonus")}
                  name="BONUS (PER HR)"
                  value={bonus !== null ? bonus.toString() : ""}
                  type="number"
                  onChange={(e) => setBonus(e.target.value)}
                />
                <TextField
                  label={t("Overtime")}
                  name="OVERTIME RATE (PER HR)"
                  value={overTimeRate !== null ? overTimeRate.toString() : ""}
                  type="number"
                  onChange={(e) => setOverTimeRate(e.target.value)}
                />
                <TextField
                  label={t("HolidayRate")}
                  name="HOLIDAY RATE (PER HR)"
                  value={holidayRate !== null ? holidayRate.toString() : ""}
                  type="number"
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
                {t("Prev")}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setValue(2)}
                disabled={
                  joiningDate === "" ||
                  department === "" ||
                  designation === "" ||
                  employeeType === "" ||
                  assign === "" ||
                  payslipType === "" ||
                  attendanceType === "" ||
                  bankName === "" ||
                  swiftCode === "" ||
                  accountNumber === "" ||
                  ordinaryTimeRate === null
                }
              >
                {t("Next")}
              </Button>
            </div>
            <div className="flex justify-between">
              <p className="font-semibold text-navy">
                Please update all fields to save or continue.
              </p>
              <Button
                variant="contained"
                color="success"
                onClick={handleAddEmployee}
                className="flex items-center gap-4"
                disabled={
                  joiningDate === "" ||
                  department === "" ||
                  designation === "" ||
                  employeeType === "" ||
                  assign === "" ||
                  payslipType === "" ||
                  attendanceType === "" ||
                  bankName === "" ||
                  swiftCode === "" ||
                  accountNumber === "" ||
                  ordinaryTimeRate === null ||
                  loader
                }
              >
                {t("Save")}
                {loader && (
                  <MoonLoader
                    color={"#ffffff"}
                    size={15}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                  />
                )}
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
              <div key={index} className="flex flex-col gap-8 p-8 items-center">
                <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                  {item.state && (
                    <div>
                      {item.state.type.startsWith("image") ? (
                        <img
                          src={URL.createObjectURL(item.state)}
                          alt={`${item.label} preview`}
                          className="min-h-full min-w-full"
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
              onClick={handleAddEmployee}
              className="flex items-center gap-4"
              disabled={loader}
            >
              {t("Save")}
              {loader && (
                <MoonLoader
                  color={"#ffffff"}
                  size={15}
                  aria-label="Loading Spinner"
                  data-testid="loader"
                />
              )}
            </Button>
          </div>
        </CustomTabPanel>
        {/* officials documents */}
        <CustomTabPanel value={value} index={3}>
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
            {[
              { state: passport, setState: setPassport, label: t("Passport") },
              { state: visa, setState: setVisa, label: t("Visa") },
              { state: permit, setState: setPermit, label: t("Permit") },
              {
                state: immigration,
                setState: setImmigration,
                label: t("Immigration"),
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
                          className="min-h-full min-w-full"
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
              onClick={handleAddEmployee}
              className="flex items-center gap-4"
              disabled={loader}
            >
              {t("Save")}
              {loader && (
                <MoonLoader
                  color={"#ffffff"}
                  size={15}
                  aria-label="Loading Spinner"
                  data-testid="loader"
                />
              )}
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
              onClick={handleAddEmployee}
              className="flex items-center gap-4"
              disabled={loader}
            >
              {t("Save")}
              {loader && (
                <MoonLoader
                  color={"#ffffff"}
                  size={15}
                  aria-label="Loading Spinner"
                  data-testid="loader"
                />
              )}
            </Button>
          </div>
        </CustomTabPanel>
      </Box>
    </div>
  );
}
