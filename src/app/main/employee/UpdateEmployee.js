import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
import Loader from "src/components/Loader";
import { toast } from "react-toastify";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { MoonLoader } from "react-spinners";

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
  width: 600,
  padding: 2,
  bgcolor: "background.paper",
  borderRadius: "16px",
  boxShadow: 24,
};

export default function UpdateEmployee() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const [employee, setEmployee] = useState({});
  const [managers, setManagers] = useState([]);

  const [salaryItems, setSalaryItems] = useState([]);
  const { department_id, designation_id, name, user_details } = employee;
  const [coutnries, setCountries] = useState([]);
  const country = coutnries.find(
    (country) => country.id === user_details?.country_id
  );
  const [selectedCountry, setSelectedCountry] = useState(null);

  const handleCountryChange = (event, newValue) => {
    const selectedCountry = coutnries.find(
      (country) => country.name === newValue
    );
    setSelectedCountry(selectedCountry ? selectedCountry.id : null);
  };

  // attachments array
  const [contractDocs, setContractDocs] = useState([]);
  const [officialDocs, setOfficialDocs] = useState([]);
  const [otherDocs, setOtherDocs] = useState([]);

  useEffect(() => {
    if (employee) {
      // Filter user_attachments based on heading_type
      const contractDocuments = employee.user_attachments?.filter(
        (doc) => doc.heading_type === 1
      );
      const officialDocuments = employee.user_attachments?.filter(
        (doc) => doc.heading_type === 2
      );
      const otherDocuments = employee.user_attachments?.filter(
        (doc) => doc.heading_type === 3
      );

      // Set the filtered arrays
      setContractDocs(contractDocuments);
      setOfficialDocs(officialDocuments);
      setOtherDocs(otherDocuments);
    }
  }, [employee]);
  //dynamic data states
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  //personal information states
  const [userImage, setUserImage] = useState(null);
  const [userName, setUserName] = useState("");
  const [religion, setReligion] = useState("");
  const [email, setEmail] = useState("");
  const [emailSuccessMsg, setEmailSuccessMsg] = useState("");
  const [emailErrorMsg, setEmailErrorMsg] = useState("");
  const [userEmail, setUserEmail] = useState("");
  // for australlia
  const [abn, setAbn] = useState("");

  // for japanese
  const [dependent, setDependent] = useState("");

  const handleBlur = async () => {
    // if (email) {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/validate-employee-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ email }),
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (data.status === "success") {
        setEmailSuccessMsg(data.message);
        setEmailErrorMsg("");
        setUserEmail(email);
      } else if (data.status === "error") {
        setEmailSuccessMsg("");
        setEmailErrorMsg(data.message);
        setUserEmail("");
      }
    } catch (error) {
      console.error("Error:", error);
    }
    // }
  };
  const [dob, setDob] = useState("");
  const [updatedGender, setUpdatedGender] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userArea, setUserArea] = useState("");
  const [userCity, setUserCity] = useState("");
  const [userZipCode, setUserZipCode] = useState("");
  const [userState, setUserState] = useState("");
  const [userRegion, setUserRegion] = useState("");
  const [niCategory, setNiCategory] = useState("");
  const [inNumber, setInNumber] = useState("");
  const [tinNumber, setTINNumber] = useState("");
  const [userNidNumber, setUserNidNumber] = useState("");
  const [healthInsurenceName, setHealthInsurenceName] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [visaNumber, setVisaNumber] = useState("");
  const [socialNumber, setSocialNumber] = useState("");
  const [pensionNumber, setPensionNumber] = useState("");
  const [pensionPin, setPensionPin] = useState("");
  const [pensionAdminstration, setPensionAdminstration] = useState("");
  const [workNumber, setWorkNumber] = useState("");

  // Toggle states based on user_details
  const [openNID, setOpenNID] = useState(false);
  const [healthInsurence, setHealthInsurence] = useState(false);
  const [openTaxNumber, setOpenTaxNumber] = useState(false);
  const [openVisaNumber, setOpenVisaNumber] = useState(false);
  const [openSocialNumber, setOpenSocialNumber] = useState(false);
  const [openPensionNumber, setOpenPensionNumber] = useState(false);
  const [openPensionPin, setOpenPensionPin] = useState(false);
  const [openPensionAdminstration, setOpenPensionAdminstration] =
    useState(false);
  const [openWorkNumber, setOpenWorkNumber] = useState(false);
  const [openOtherNumber, setOpenOtherNumber] = useState(false);
  const [openNICategory, setOpenNICategory] = useState(false);
  const [openInNumber, setOpenInNumber] = useState(false);
  const [openTINNumber, setOpenTINNumber] = useState(false);
  const [otherNumberName, setOtherNumberName] = useState("");
  const [otherNumber, setOtherNumber] = useState("");
  const [otherNumbersList, setOtherNumbersList] = useState([]);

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

  const handleRemoveNumber = (index) => {
    // Filter out the object at the specified index
    const updatedList = otherNumbersList.filter((_, i) => i !== index);

    // Update the state with the new list
    setOtherNumbersList(updatedList);
  };

  // Use useEffect to update states based on user_details
  useEffect(() => {
    if (user_details) {
      setHealthInsurenceName(user_details.health_insurance || "");
      setHealthInsurence(user_details.health_insurance !== null);

      setUserNidNumber(user_details.national_identity_number || "");
      setOpenNID(user_details.national_identity_number !== null);

      setTaxNumber(user_details.tax_number || "");
      setOpenTaxNumber(user_details.tax_number !== null);

      setVisaNumber(user_details.visa_number || "");
      setOpenVisaNumber(user_details.visa_number !== null);

      setSocialNumber(user_details.social_security_number || "");
      setOpenSocialNumber(user_details.social_security_number !== null);

      setPensionNumber(user_details.pension_number || "");
      setOpenPensionNumber(user_details.pension_number !== null);

      setPensionPin(user_details.pension_pin || "");
      setOpenPensionPin(user_details.pension_pin !== null);

      setPensionAdminstration(user_details.pension_administrator || "");
      setOpenPensionAdminstration(user_details.pension_administrator !== null);

      setWorkNumber(user_details.work_permit_number || "");
      setOpenWorkNumber(user_details.work_permit_number !== null);

      setNiCategory(user_details.ni_category || "");
      setOpenNICategory(user_details.ni_category !== null);

      setInNumber(user_details.national_insurance_number || "");
      setOpenInNumber(user_details.national_insurance_number !== null);

      setTINNumber(user_details.tin_number || "");
      setOpenTINNumber(user_details.tin_number !== null);

      setOtherNumbersList(user_details.others || []);
      setOpenOtherNumber(user_details.others === null);
    }
  }, [user_details]); // Dependency array ensures this runs when user_details changes
  //office information
  const [companyId, setCompanyId] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [assign, setAssign] = useState("");
  const [payslipType, setPayslipType] = useState("");
  const [attendanceType, setAttendanceType] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  // bank information
  const [paymentType, setPaymentType] = useState("");
  const [bankName, setBankName] = useState("");
  const [swiftCode, setSwiftCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  //wages setup states
  const [fixed, isFixed] = useState(true);
  const [wages, setWages] = useState(null);
  const [updatedWages, setUpdatedWages] = useState(null);
  const [ordinaryTimeRate, setOrdinaryTimeRate] = useState(null);
  const [updatedOrdinaryTimeRate, setUpdatedOrdinaryTimeRate] = useState(null);
  const [maternityLeaveRate, setMaternityLeaveRate] = useState(null);
  const [paidSickLeaveRate, setPaidSickLeaveRate] = useState(null);
  const [unPaidSickLeaveRate, setUnPaidSickLeaveRate] = useState(null);
  const [absent, setAbsent] = useState(null);
  const [doubleOverTimeRate, setDoubleOverTimeRate] = useState(null);
  const [recuperatedHours, setRecuperatedHours] = useState(null);
  const [bonus, setBonus] = useState(null);
  const [overTimeRate, setOverTimeRate] = useState(null);
  const [holidayRate, setHolidayRate] = useState(null);
  // for india
  const [uanNo, setUanNo] = useState("");
  const [pfNo, setPfNo] = useState("");
  const [esiNo, setEsiNo] = useState("");

  //get calculation values
  const companyInfoLS = JSON.parse(localStorage.getItem("companyInfo"));
  const workDays = companyInfoLS.no_of_working_days_per_week;
  const workHours = companyInfoLS.working_hours_per_day;

  let payHour = ((workDays * workHours * 52) / 12).toFixed(0);

  useEffect(() => {
    // Check if wages is updated and fixed is true
    if (updatedWages !== null && fixed) {
      // Update other states based on 10% of wages
      setUpdatedOrdinaryTimeRate((updatedWages / payHour).toFixed(2));
      setMaternityLeaveRate((updatedWages / payHour).toFixed(2));
      setPaidSickLeaveRate((updatedWages / payHour).toFixed(2));
      setUnPaidSickLeaveRate((updatedWages / payHour).toFixed(2));
      setAbsent((updatedWages / payHour).toFixed(2));
      setDoubleOverTimeRate(((updatedWages / payHour) * 2).toFixed(2));
      setRecuperatedHours((updatedWages / payHour).toFixed(2));
      setBonus((updatedWages / payHour).toFixed(2));
      setOverTimeRate(((updatedWages / payHour) * 1.5).toFixed(2));
      setHolidayRate((updatedWages / payHour).toFixed(2));
    }
    // Check if fixed is default and user updated the value of ordinary time rate
    else if (!fixed && updatedOrdinaryTimeRate !== null) {
      // Update other states based on 10 times more the ordinary time rate
      setUpdatedOrdinaryTimeRate(updatedOrdinaryTimeRate * 1);
      setMaternityLeaveRate(updatedOrdinaryTimeRate * 1);
      setPaidSickLeaveRate(updatedOrdinaryTimeRate * 1);
      setUnPaidSickLeaveRate(updatedOrdinaryTimeRate * 1);
      setAbsent(updatedOrdinaryTimeRate * 1);
      setDoubleOverTimeRate(updatedOrdinaryTimeRate * 2);
      setRecuperatedHours(updatedOrdinaryTimeRate * 1);
      setBonus(updatedOrdinaryTimeRate * 1);
      setOverTimeRate(updatedOrdinaryTimeRate * 1.5);
      setHolidayRate(updatedOrdinaryTimeRate * 1);
    }
  }, [updatedWages, fixed, updatedOrdinaryTimeRate]);

  //contract docs
  const [contractLetter, setContractLetter] = useState(null);
  const [nid, setNid] = useState(null);
  const [changeContractLetter, setChangeContractLetter] = useState(null);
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
    setUpdateLoading(true);
    const formData = new FormData();
    //user information
    userImage && formData.append("user_image", userImage);
    userName && formData.append("name", userName);
    userEmail && formData.append("email", userEmail);
    religion && formData.append("religion", religion);
    dob && formData.append("date_of_birth", dob);
    updatedGender && formData.append("gender", updatedGender);
    userPhone && formData.append("user_phone", userPhone);
    userArea && formData.append("user_area", userArea);
    userCity && formData.append("user_city", userCity);
    userZipCode && formData.append("zip_code", userZipCode);
    selectedCountry && formData.append("country_id", selectedCountry);
    userState && formData.append("state", userState);
    userRegion && formData.append("region", userRegion);
    niCategory && formData.append("ni_category", niCategory);
    userNidNumber && formData.append("national_identity_number", userNidNumber);
    healthInsurenceName &&
      formData.append("health_insurance", healthInsurenceName);
    taxNumber && formData.append("tax_number", taxNumber);
    socialNumber && formData.append("social_security_number", socialNumber);
    pensionNumber && formData.append("pension_number", pensionNumber);
    pensionPin && formData.append("pension_pin", pensionPin);
    pensionAdminstration &&
      formData.append("pension_administrator", pensionAdminstration);
    visaNumber && formData.append("visa_number", visaNumber);
    workNumber && formData.append("work_permit_number", workNumber);
    inNumber && formData.append("national_insurance_number", inNumber);
    niCategory && formData.append("ni_category", niCategory);
    tinNumber && formData.append("tin_number", tinNumber);
    abn && formData.append("abn_number", abn);
    dependent && formData.append("dependent", dependent);
    otherNumbersList.length > 0 &&
      formData.append("others_number", JSON.stringify(otherNumbersList));

    formData.append("state", userState);
    formData.append("region", userRegion);

    formData.append("uan_no", uanNo);
    formData.append("pf_no", pfNo);
    formData.append("esi_no", esiNo);

    //company information
    companyId && formData.append("company_id", companyId);
    joiningDate && formData.append("joining_date", joiningDate);
    department && formData.append("department_id", department);
    designation && formData.append("designation_id", designation);
    assign && formData.append("assign_to", assign);
    payslipType && formData.append("payslip_type", payslipType);
    attendanceType && formData.append("attendance_type", attendanceType);
    employeeType && formData.append("employee_type", employeeType);

    //bank information
    bankName && formData.append("bank_name", bankName);
    swiftCode && formData.append("bank_bic_or_swift_code", swiftCode);
    accountNumber && formData.append("bank_iban_or_account_no", accountNumber);

    //wages setup states
    if (fixed === true) {
      formData.append("wages", updatedWages === null ? wages : updatedWages);
    } else {
      formData.append("wages", null);
    }
    formData.append(
      "ordinary_time_rate",
      updatedOrdinaryTimeRate ? updatedOrdinaryTimeRate : ordinaryTimeRate
    );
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
    contractLetter && formData.append("contract_letter", contractLetter);
    changeContractLetter &&
      formData.append("change_contract_letter", changeContractLetter);
    nid && formData.append("national_id_card", nid);
    cv && formData.append("cv", cv);
    //official docs
    passport && formData.append("passport_file", passport);
    visa && formData.append("visa", visa);
    permit && formData.append("work_permit", permit);
    immigration && formData.append("immigration_application", immigration);
    //other docs
    otherDocs1 && formData.append("other_docs_1", otherDocs1);
    otherDocs2 && formData.append("other_docs_2", otherDocs2);
    otherDocs3 && formData.append("other_docs_3", otherDocs3);
    otherDocs4 && formData.append("other_docs_4", otherDocs4);
    otherDocs5 && formData.append("other_docs_5", otherDocs5);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/user/update/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          navigate("/company/employee");
          setUpdateLoading(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setUpdateLoading(false);
          }
        }
      })
      .catch((error) => console.error(error));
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

  //get individual employee data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user/${id}`,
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

        setEmployee(jsonData.data);
        setDepartment(jsonData.data.department_id);
        setDesignation(jsonData.data.designation_id);
        setAssign(jsonData.data.assign_to);
        setUpdatedGender(jsonData.data.user_details.gender);
        setSalaryItems(jsonData.data.salary_items);
        setWages(jsonData.data.salary_items[0]?.amount);
        isFixed(jsonData.data.is_fixed === 1 ? true : false);
        setOrdinaryTimeRate(jsonData.data.salary_items[1]?.amount);
        setMaternityLeaveRate(jsonData.data.salary_items[2]?.amount);
        setPaidSickLeaveRate(jsonData.data.salary_items[3]?.amount);
        setUnPaidSickLeaveRate(jsonData.data.salary_items[4]?.amount);
        setAbsent(jsonData.data.salary_items[6]?.amount);
        setDoubleOverTimeRate(jsonData.data.salary_items[9]?.amount);
        setRecuperatedHours(jsonData.data.salary_items[10]?.amount);
        setBonus(jsonData.data.salary_items[7]?.amount);
        setOverTimeRate(jsonData.data.salary_items[8]?.amount);
        setHolidayRate(jsonData.data.salary_items[5]?.amount);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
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
      {loading ? (
        <Loader />
      ) : (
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
                {userImage ? (
                  <img
                    src={URL.createObjectURL(userImage)}
                    alt="preview_image"
                  />
                ) : (
                  <img
                    src={user_details?.user_image}
                    alt="preview_image"
                    className="w-full h-full"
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
                    defaultValue={userName ? userName : name}
                    onChange={(e) => setUserName(e.target.value)}
                  />
                  <TextField required value={employee?.customer_id} disabled />
                  <div>
                    <TextField
                      required
                      label={t("EnterEmail")}
                      name="user_email"
                      defaultValue={email ? email : employee?.email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={handleBlur}
                      fullWidth
                    />
                    {emailSuccessMsg !== "" && (
                      <p className="mt-8 ml-8 text-navy font-semibold">
                        {" "}
                        {emailSuccessMsg}{" "}
                      </p>
                    )}
                    {emailErrorMsg !== "" && (
                      <p className="mt-8 ml-8 text-red-500 font-semibold">
                        {" "}
                        {emailErrorMsg}{" "}
                      </p>
                    )}
                  </div>
                  <TextField
                    required
                    label={t("EnterReligion")}
                    name="religion"
                    type="text"
                    defaultValue={religion ? religion : employee?.religion}
                    onChange={(e) => setReligion(e.target.value)}
                  />
                  <TextField
                    required
                    name="date_of_birth"
                    type="date"
                    label={t("EnterDOB")}
                    defaultValue={dob ? dob : user_details?.date_of_birth}
                    onChange={(e) => setDob(e.target.value)}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  <FormControl fullWidth required>
                    <InputLabel id="gender-label">
                      {t("SelectGender")}
                    </InputLabel>
                    <Select
                      defaultValue={
                        updatedGender ? updatedGender : user_details?.gender
                      }
                      onChange={(e) => setUpdatedGender(e.target.value)}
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
                    defaultValue={
                      userPhone ? userPhone : user_details?.user_phone
                    }
                    onChange={(e) => setUserPhone(e.target.value)}
                  />
                  <Stack spacing={2}>
                    <Autocomplete
                      freeSolo
                      id="free-solo-2-demo"
                      disableClearable
                      required
                      value={
                        selectedCountry ? selectedCountry.name : country?.name
                      }
                      options={coutnries?.map((option) => option.name)}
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
                    defaultValue={user_details?.state}
                    onChange={(e) => setUserState(e.target.value)}
                  />
                  <TextField
                    label={t("EnterRegion")}
                    name="user_region"
                    defaultValue={user_details?.region}
                    onChange={(e) => setUserRegion(e.target.value)}
                  />
                  {/* india  */}
                  {(user_details?.country_id === 100 ||
                    selectedCountry === 100) && (
                    <>
                      <TextField
                        label={t("EnterUANNo")}
                        name="uan_no"
                        defaultValue={user_details?.uan_no}
                        onChange={(e) => setUanNo(e.target.value)}
                      />
                      <TextField
                        label={t("EnterPFNo")}
                        name="pf_no"
                        defaultValue={user_details?.pf_no}
                        onChange={(e) => setPfNo(e.target.value)}
                      />
                      <TextField
                        label={t("EnterESINo")}
                        name="esi_no"
                        defaultValue={user_details?.esi_no}
                        onChange={(e) => setEsiNo(e.target.value)}
                      />
                    </>
                  )}
                  {/* Australlia  */}
                  {(user_details?.country_id === 13 ||
                    selectedCountry === 13) && (
                    <TextField
                      label={t("EnterABNNumber")}
                      name="abn_number"
                      defaultValue={user_details?.abn_number}
                      onChange={(e) => setAbn(e.target.value)}
                    />
                  )}

                  {/* japanese  */}
                  {(user_details?.country_id === 111 ||
                    selectedCountry === 111) && (
                    <TextField
                      label={t("EnterDependent")}
                      name="dependent"
                      defaultValue={user_details?.dependent}
                      onChange={(e) => setDependent(e.target.value)}
                    />
                  )}
                  <TextField
                    label={t("EnterStreetAddress")}
                    name="user_area"
                    defaultValue={userArea ? userArea : user_details?.user_area}
                    onChange={(e) => setUserArea(e.target.value)}
                  />
                  <TextField
                    label={t("EnterCity")}
                    name="user_city"
                    defaultValue={userCity ? userCity : user_details?.user_city}
                    onChange={(e) => setUserCity(e.target.value)}
                  />
                  <TextField
                    label={t("EnterZipCode")}
                    name="zip_code"
                    defaultValue={
                      userZipCode ? userZipCode : user_details?.zip_code
                    }
                    onChange={(e) => setUserZipCode(e.target.value)}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-16 mt-12">
                  <div className="flex flex-col gap-8">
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
                        defaultValue={
                          userNidNumber !== ""
                            ? userNidNumber
                            : user_details?.national_identity_number
                        }
                        onChange={(e) => setUserNidNumber(e.target.value)}
                        fullWidth
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-8">
                    <FormGroup>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={healthInsurence}
                            onChange={(e) =>
                              setHealthInsurence(e.target.checked)
                            }
                          />
                        }
                        label={t("EnterHealthInsurence")}
                      />
                    </FormGroup>
                    {healthInsurence && (
                      <TextField
                        label={t("EnterHealthInsurence")}
                        name="nid"
                        defaultValue={
                          healthInsurenceName !== ""
                            ? healthInsurenceName
                            : user_details?.health_insurance
                        }
                        onChange={(e) => setHealthInsurenceName(e.target.value)}
                        fullWidth
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-8">
                    <FormGroup>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={openWorkNumber}
                            onChange={(e) =>
                              setOpenWorkNumber(e.target.checked)
                            }
                          />
                        }
                        label={t("EnterWorkPermitNumber")}
                      />
                    </FormGroup>
                    {openWorkNumber && (
                      <TextField
                        label={t("EnterWorkPermitNumber")}
                        defaultValue={
                          workNumber !== ""
                            ? workNumber
                            : user_details?.work_permit_number
                        }
                        onChange={(e) => setWorkNumber(e.target.value)}
                        fullWidth
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-8">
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
                        defaultValue={
                          taxNumber !== ""
                            ? taxNumber
                            : user_details?.tax_number
                        }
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
                            onChange={(e) =>
                              setOpenVisaNumber(e.target.checked)
                            }
                          />
                        }
                        label={t("EnterVisaNumber")}
                      />
                    </FormGroup>
                    {openVisaNumber && (
                      <TextField
                        label={t("EnterVisaNumber")}
                        value={
                          visaNumber !== ""
                            ? visaNumber
                            : user_details?.visa_number
                        }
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
                        value={
                          socialNumber !== ""
                            ? socialNumber
                            : user_details?.social_security_number
                        }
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
                        value={
                          pensionNumber !== ""
                            ? pensionNumber
                            : user_details?.pension_number
                        }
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
                            onChange={(e) =>
                              setOpenPensionPin(e.target.checked)
                            }
                          />
                        }
                        label={t("EnterPensionPin")}
                      />
                    </FormGroup>
                    {openPensionPin && (
                      <TextField
                        label={t("EnterPensionPin")}
                        value={
                          pensionPin !== ""
                            ? pensionPin
                            : user_details?.pension_pin
                        }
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
                        value={
                          pensionAdminstration !== ""
                            ? pensionAdminstration
                            : user_details?.pension_administrator
                        }
                        onChange={(e) =>
                          setPensionAdminstration(e.target.value)
                        }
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
                            onChange={(e) =>
                              setOpenNICategory(e.target.checked)
                            }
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
                        onChange={(e) => setNiCategory(e.target.value)}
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
                        disabled={otherNumbersList?.length === 0}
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
                          disabled={
                            otherNumber === "" || otherNumberName === ""
                          }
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
                          <Table
                            aria-label="simple table"
                            className="rounded-xl"
                          >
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
                                <TableCell className="text-white">
                                  {t("Action")}
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {otherNumbersList?.map((row, i) => (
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
                                  <TableCell className="border-b border-navy">
                                    <Button
                                      variant="contained"
                                      color="error"
                                      size="small"
                                      onClick={() => handleRemoveNumber(i)}
                                    >
                                      Remove
                                    </Button>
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
                          Close
                        </Button>
                      </Box>
                    </Modal>
                  </div>
                </div>

                <div className="flex justify-center mt-24">
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => setValue(1)}
                    disabled={emailErrorMsg !== ""}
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
                  defaultValue={
                    joiningDate ? joiningDate : user_details?.joining_date
                  }
                  onChange={(e) => setJoiningDate(e.target.value)}
                />
                <FormControl fullWidth required>
                  <InputLabel id="department-label">
                    {t("EnterDepartment")}
                  </InputLabel>
                  <Select
                    labelId="department-label"
                    id="department_id"
                    label={t("EnterDepartment")}
                    defaultValue={department ? department : department_id}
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
                  <InputLabel id="department-label">
                    {t("SelectPayslipType")}
                  </InputLabel>
                  <Select
                    labelId="department-label"
                    id="department_id"
                    label={t("SelectPayslipType")}
                    defaultValue={
                      employee?.employee_type
                        ? employee?.employee_type
                        : employeeType
                    }
                    onChange={(e) => setEmployeeType(e.target.value)}
                  >
                    <MenuItem value={"1"}>{t("FullTime")}</MenuItem>
                    <MenuItem value={"2"}>{t("PartTime")}</MenuItem>
                    <MenuItem value={"3"}>{t("FlexibleTime")}</MenuItem>
                    <MenuItem value={"4"}>{t("Contractual")}</MenuItem>
                  </Select>
                </FormControl>
                <FormControl fullWidth required>
                  <InputLabel id="designation-label">
                    {t("EnterDesignation")}
                  </InputLabel>
                  <Select
                    defaultValue={designation ? designation : designation_id}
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
                  <InputLabel id="assign-label">{t("LineManager")}</InputLabel>
                  <Select
                    value={assign}
                    onChange={(e) => setAssign(e.target.value)}
                    labelId="assign-label"
                    id="assign_to"
                    label="Line Manager"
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
                    defaultValue={
                      payslipType ? payslipType : user_details?.payslip_type
                    }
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
                    defaultValue={
                      attendanceType
                        ? attendanceType
                        : user_details?.attendance_type
                    }
                    onChange={(e) => setAttendanceType(e.target.value)}
                    labelId="attendance-label"
                    name="attendance"
                    id="attendance"
                    label={t("AttendanceType")}
                    required
                  >
                    <MenuItem value={1}>{t("Web")}</MenuItem>
                    <MenuItem value={2}>{t("Machine")}</MenuItem>
                  </Select>
                </FormControl>
              </div>
              <div>
                <Typography variant="h6" className="font-semibold my-16">
                  {t("BankInformation")}
                </Typography>
                <div className="grid sm:grid-cols-2 gap-16">
                  {/* <FormControl fullWidth>
                    <InputLabel id="payment-type-label">
                      Payment Type
                    </InputLabel>
                    <Select
                      defaultValue={paymentType ? paymentType : 0}
                      // user_details?.payment_type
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
                  </FormControl> */}
                  <TextField
                    label={t("EnterBankName")}
                    name="bank_name"
                    required
                    defaultValue={bankName ? bankName : user_details?.bank_name}
                    onChange={(e) => setBankName(e.target.value)}
                  />
                  <TextField
                    label={t("EnterSwiftCode")}
                    name="bank_bic_or_swift_code"
                    required
                    defaultValue={
                      swiftCode
                        ? swiftCode
                        : user_details?.bank_bic_or_swift_code
                    }
                    onChange={(e) => setSwiftCode(e.target.value)}
                  />
                  <TextField
                    label={t("EnterAccountNumber")}
                    name="bank_iban_or_account_no"
                    required
                    defaultValue={
                      accountNumber
                        ? accountNumber
                        : user_details?.bank_iban_or_account_no
                    }
                    onChange={(e) => setAccountNumber(e.target.value)}
                  />
                </div>
              </div>
              {/* wages setup start here  */}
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
                      label={t("EnterAmount")}
                      className="w-full sm:w-1/2"
                      defaultValue={updatedWages ? updatedWages : wages}
                      onChange={(e) => setUpdatedWages(e.target.value)}
                      type="number"
                    />
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-16">
                  {fixed ? (
                    <TextField
                      label={t("Ordinary")}
                      name="Ordinary Time Rate (Per HR)"
                      value={
                        updatedOrdinaryTimeRate
                          ? updatedOrdinaryTimeRate
                          : ordinaryTimeRate
                      }
                      onChange={(e) =>
                        setUpdatedOrdinaryTimeRate(e.target.value)
                      }
                      type="number"
                    />
                  ) : (
                    <TextField
                      label={t("Ordinary")}
                      name="Ordinary Time Rate (Per HR)"
                      defaultValue={
                        updatedOrdinaryTimeRate
                          ? updatedOrdinaryTimeRate
                          : ordinaryTimeRate
                      }
                      onChange={(e) =>
                        setUpdatedOrdinaryTimeRate(e.target.value)
                      }
                      type="number"
                    />
                  )}
                  <TextField
                    label={t("Maternity")}
                    name="MATERNITY LEAVE RATE (PER HR)"
                    value={maternityLeaveRate}
                    type="number"
                    onChange={(e) => setMaternityLeaveRate(e.target.value)}
                  />
                  <TextField
                    label={t("PaidSick")}
                    name="PAID SICK LEAVE RATE (PER HR)"
                    value={paidSickLeaveRate}
                    type="number"
                    onChange={(e) => setPaidSickLeaveRate(e.target.value)}
                  />
                  <TextField
                    label={t("UnPaidSick")}
                    name="UNPAID SICK LEAVE RATE (PER HR)"
                    value={unPaidSickLeaveRate}
                    type="number"
                    onChange={(e) => setUnPaidSickLeaveRate(e.target.value)}
                  />
                  <TextField
                    label={t("Absent")}
                    name="ABSENT"
                    value={absent}
                    type="number"
                    onChange={(e) => setAbsent(e.target.value)}
                  />
                  <TextField
                    label={t("DoubleOvertime")}
                    name="DOUBLE OVERTIME RATE (PER HR)"
                    value={doubleOverTimeRate}
                    type="number"
                    onChange={(e) => setDoubleOverTimeRate(e.target.value)}
                  />
                  <TextField
                    label={t("RecuperatedHours")}
                    name="RECUPERATED HOURS (PER HR)"
                    value={recuperatedHours}
                    type="number"
                    onChange={(e) => setRecuperatedHours(e.target.value)}
                  />
                  <TextField
                    label={t("Bonus")}
                    name="BONUS (PER HR)"
                    value={bonus}
                    type="number"
                    onChange={(e) => setBonus(e.target.value)}
                  />
                  <TextField
                    label={t("Overtime")}
                    name="OVERTIME RATE (PER HR)"
                    value={overTimeRate}
                    type="number"
                    onChange={(e) => setOverTimeRate(e.target.value)}
                  />
                  <TextField
                    label={t("HolidayRate")}
                    name="HOLIDAY RATE (PER HR)"
                    value={holidayRate}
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
                >
                  {t("Next")}
                </Button>
              </div>
              <div className="flex justify-end">
                <Button
                  variant="contained"
                  color="success"
                  onClick={handleUpdateEmployee}
                  className="flex gap-4 items-center"
                  disabled={updateLoading}
                >
                  {t("Update")}
                  {updateLoading && <MoonLoader size={14} color="#ffffff" />}
                </Button>
              </div>
            </div>
          </CustomTabPanel>
          {/* contract documents */}
          <CustomTabPanel value={value} index={2}>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
              {[
                {
                  state: nid,
                  setState: setNid,
                  label: t("NationalIDCard"),
                  data: contractDocs?.find((c) => c.item_type === 2),
                },
                {
                  state: cv,
                  setState: setCv,
                  label: t("CV/Resume"),
                  data: contractDocs?.find((c) => c.item_type === 3),
                },
                {
                  state: contractLetter,
                  setState: setContractLetter,
                  label: t("ContractLetter"),
                  data: contractDocs?.find((c) => c.item_type === 1),
                },
                {
                  state: changeContractLetter,
                  setState: setChangeContractLetter,
                  label: t("ChangeContractLetter"),
                  data: contractDocs?.find((c) => c.item_type === 4),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-8 p-8 items-center"
                >
                  <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                    {item.state ? (
                      <>
                        {!(
                          item.state?.name?.endsWith(".pdf") ||
                          item.state?.name?.endsWith(".doc") ||
                          item.state?.name?.endsWith(".docx")
                        ) && <img src={URL.createObjectURL(item.state)} />}
                      </>
                    ) : (
                      <>
                        {!(
                          item.data?.file_name?.endsWith(".pdf") ||
                          item.data?.file_name?.endsWith(".doc") ||
                          item.data?.file_name?.endsWith(".docx")
                        ) && <img src={item.data?.file_name} />}
                      </>
                    )}
                    <div className="absolute top-0 h-full w-full flex justify-center items-center">
                      <div className="flex gap-2 items-center">
                        {item.data?.file_name && (
                          <Link
                            to={item.data?.file_name}
                            target="_blank"
                            className="p-4 rounded-full"
                          >
                            <VisibilityIcon className="text-navy" />
                          </Link>
                        )}

                        <label
                          htmlFor={`image_${index}`}
                          className="p-4 rounded-full shadow bg-orange-200"
                        >
                          <UploadFileIcon className="cursor-pointer text-orange-500" />
                        </label>
                        {!item.data?.file_name && (
                          <button
                            onClick={() => handleImageDelete(item.setState)}
                            className="p-4 rounded-full shadow bg-red-200"
                          >
                            <DeleteIcon className="text-red-600" />
                          </button>
                        )}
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
                  {item?.state?.name && <p>{item?.state?.name}</p>}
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
                className="flex gap-4 items-center"
                disabled={updateLoading}
              >
                {t("Update")}
                {updateLoading && <MoonLoader size={14} color="#ffffff" />}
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
                  data: officialDocs?.find((c) => c.item_type === 1),
                },
                {
                  state: visa,
                  setState: setVisa,
                  label: t("Visa"),
                  data: officialDocs?.find((c) => c.item_type === 2),
                },
                {
                  state: permit,
                  setState: setPermit,
                  label: t("Permit"),
                  data: officialDocs?.find((c) => c.item_type === 3),
                },
                {
                  state: immigration,
                  setState: setImmigration,
                  label: t("Immigration"),
                  data: officialDocs?.find((c) => c.item_type === 4),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-8 p-8 items-center"
                >
                  <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                    {item.state ? (
                      <>
                        {!(
                          item.state?.name?.endsWith(".pdf") ||
                          item.state?.name?.endsWith(".doc") ||
                          item.state?.name?.endsWith(".docx")
                        ) && <img src={URL.createObjectURL(item.state)} />}
                      </>
                    ) : (
                      <>
                        {!(
                          item.data?.file_name?.endsWith(".pdf") ||
                          item.data?.file_name?.endsWith(".doc") ||
                          item.data?.file_name?.endsWith(".docx")
                        ) && <img src={item.data?.file_name} />}
                      </>
                    )}
                    <div className="absolute top-0 h-full w-full flex justify-center items-center">
                      <div className="flex gap-2 items-center">
                        {item.data?.file_name && (
                          <Link
                            to={item.data?.file_name}
                            target="_blank"
                            className="p-4 rounded-full"
                          >
                            <VisibilityIcon className="text-navy" />
                          </Link>
                        )}
                        <label
                          htmlFor={`image_${index}`}
                          className="p-4 rounded-full shadow bg-orange-200"
                        >
                          <UploadFileIcon className="cursor-pointer text-orange-500" />
                        </label>
                        {!item.data?.file_name && (
                          <button
                            onClick={() => handleImageDelete(item.setState)}
                            className="p-4 rounded-full shadow bg-red-200"
                          >
                            <DeleteIcon className="text-red-600" />
                          </button>
                        )}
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
                  {item?.state?.name && <p>{item?.state?.name}</p>}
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
                className="flex gap-4 items-center"
                disabled={updateLoading}
              >
                {t("Update")}
                {updateLoading && <MoonLoader size={14} color="#ffffff" />}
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
                  data: otherDocs?.find((c) => c.item_type === 1),
                },
                {
                  state: otherDocs2,
                  setState: setOtherDocs2,
                  label: t("OtherDocument"),
                  data: otherDocs?.find((c) => c.item_type === 2),
                },
                {
                  state: otherDocs3,
                  setState: setOtherDocs3,
                  label: t("OtherDocument"),
                  data: otherDocs?.find((c) => c.item_type === 3),
                },
                {
                  state: otherDocs4,
                  setState: setOtherDocs4,
                  label: t("OtherDocument"),
                  data: otherDocs?.find((c) => c.item_type === 4),
                },
                {
                  state: otherDocs5,
                  setState: setOtherDocs5,
                  label: t("OtherDocument"),
                  data: otherDocs?.find((c) => c.item_type === 5),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-8 p-8 items-center"
                >
                  <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
                    {item.state ? (
                      <>
                        {!(
                          item.state?.name?.endsWith(".pdf") ||
                          item.state?.name?.endsWith(".doc") ||
                          item.state?.name?.endsWith(".docx")
                        ) && <img src={URL.createObjectURL(item.state)} />}
                      </>
                    ) : (
                      <>
                        {!(
                          item.data?.file_name?.endsWith(".pdf") ||
                          item.data?.file_name?.endsWith(".doc") ||
                          item.data?.file_name?.endsWith(".docx")
                        ) && <img src={item.data?.file_name} />}
                      </>
                    )}
                    <div className="absolute top-0 h-full w-full flex justify-center items-center">
                      <div className="flex gap-2 items-center">
                        {item.data?.file_name && (
                          <Link
                            to={item.data?.file_name}
                            target="_blank"
                            className="p-4 rounded-full"
                          >
                            <VisibilityIcon className="text-navy" />
                          </Link>
                        )}
                        <label
                          htmlFor={`image_${index}`}
                          className="p-4 rounded-full shadow bg-orange-200"
                        >
                          <UploadFileIcon className="cursor-pointer text-orange-500" />
                        </label>
                        {!item.data?.file_name && (
                          <button
                            onClick={() => handleImageDelete(item.setState)}
                            className="p-4 rounded-full shadow bg-red-200"
                          >
                            <DeleteIcon className="text-red-600" />
                          </button>
                        )}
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
                  {item?.state?.name && <p>{item?.state?.name}</p>}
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
                {t("Prev")}
              </Button>
            </div>
            <div className="flex justify-end">
              <Button
                variant="contained"
                color="success"
                onClick={handleUpdateEmployee}
                className="flex gap-4 items-center"
                disabled={updateLoading}
              >
                {t("Update")}
                {updateLoading && <MoonLoader size={14} color="#ffffff" />}
              </Button>
            </div>
          </CustomTabPanel>
        </Box>
      )}
    </div>
  );
}
