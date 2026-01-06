import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";

export default function AddLeaveRequest() {
  const accessToken = localStorage.getItem("accessToken");
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
    
    const handleClickOpenDocs = (d) => {
        setOpenDocs(true);
    };
    
    const handleCloseDocs = () => {
        setOpenDocs(false);
    };
  const { t } = useTranslation();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [types, setTypes] = useState([]);
  const [loader, setLoader] = useState(false);

  const [employee, setEmployee] = useState("");
  const [department, setDepartment] = useState("");
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");

  //leave date picker
  const format = "YYYY/MM/DD";
  const [dates, setDates] = useState([]);
  // Function to format dates as per the desired format and save in a new array
  const formatAndSaveDates = (dates) => {
    return dates.map((date) => date.format(format));
  };

  // State to store the formatted dates
  const [formattedDates, setFormattedDates] = useState(
    formatAndSaveDates(dates)
  );
  // Function to update the formatted dates whenever dates change
  const handleDateChange = (newDates) => {
    setDates(newDates);
    setFormattedDates(formatAndSaveDates(newDates));
  };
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
  //get employees
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user?department_id=${department}`,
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
  }, [department]);

  //get types
  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/leave-types`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          return;
        }
        const jsonData = await response.json();
        setTypes(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // handle Request Leave
  const handleRequestLeave = () => {
    setLoader(true);
    const leave_type = type;
    const leave_message = message;
    const dates = formattedDates;
    const postData = {
      department,
      user_id: employee,
      dates,
      leave_type,
      leave_message,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/leave-store`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setLoader(false);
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
  };
  return (
    <section>
      <div className="flex justify-end mb-16">
                    <Button
                      component={Link}
                      variant="contained"
                      onClick={handleClickOpenDocs}
                    >
                      <QuestionMarkIcon color="error" />
                    </Button>
        </div>
      <div className="md:w-1/3 mx-auto flex flex-col gap-16">
        <div> 
          <FormControl fullWidth>
            <InputLabel id="gender-label">{t("SelectDepartment")}</InputLabel>
            <Select
              defaultValue={department}
              labelId="department-label"
              id="department_id"
              label={t("SelectDepartment")}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {departments.map((e, i) => (
                <MenuItem key={i} value={e.id}>
                  {e.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
        {department !== "" && (
          <>
            <FormControl fullWidth>
              <InputLabel id="gender-label">{t("SelectEmployee")}</InputLabel>
              <Select
                defaultValue={employee}
                labelId="department-label"
                id="department_id"
                label={t("SelectEmployee")}
                onChange={(e) => setEmployee(e.target.value)}
              >
                {employees.map((e, i) => (
                  <MenuItem key={i} value={e.id}>
                    {e.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </>
        )}
        {employee !== "" && (
          <>
            <div className="w-full">
              <p className="mb-16">{t("SelectDates")}</p>
              <DatePicker
                value={dates}
                // minDate={new Date()}
                onChange={handleDateChange}
                multiple
                sort
                format={format}
                calendarPosition="bottom-center"
                plugins={[<DatePanel />]}
                style={{
                  width: "100%",
                  padding: "25px",
                }}
                containerStyle={{
                  width: "100%",
                }}
              />
            </div>
            <div>
              <FormControl className="w-full">
                <InputLabel id="leave-label">{t("SelectReason")}</InputLabel>
                <Select
                  defaultValue={type}
                  labelId="leave-label"
                  name="leave_type"
                  id="leave_type"
                  label={t("SelectReason")}
                  onChange={(e) => setType(e.target.value)}
                >
                  {types.map((t) => (
                    <MenuItem key={t.id} value={t.id}>
                      {t.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
            <div>
              <TextField
                onChange={(e) => setMessage(e.target.value)}
                name="leave_message"
                fullWidth
                label={t("EnterMessage")}
              />
            </div>
            <div>
              <p className="mb-8">{t("SelectDocument")}</p>
              <input
                type="file"
                name="image"
                className="block w-full text-slate-500 file:mr-4 file:p-[16px] file:rounded-full file:border-0 file:font-semibold cursor-pointer"
              />
            </div>
            <Button
              onClick={handleRequestLeave}
              variant="contained"
              color="secondary"
              className="mt-16"
            >
              {loader ? (
                <MoonLoader
                  color={"#ffffff"}
                  size={18}
                  aria-label="Loading Spinner"
                  data-testid="loader"
                />
              ) : (
                <>
                {t("Submit")}
                </>
              )}
            </Button>
          </>
        )}
      </div>

        {/* help doc informations */}
        <Dialog
          open={openDocs}
          onClose={handleCloseDocs}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          maxWidth="md"
          fullWidth
        >
          <DialogTitle id="alert-dialog-title">Add Leave Request</DialogTitle>
          <DialogContent dividers>
            <DialogContentText id="alert-dialog-description">
              {/* Purpose Section */}
              <p>
                <strong>Purpose:</strong><br />
                To allow employees or administrators to create and submit new leave requests for approval. 
                This section helps manage leave applications systematically by selecting the department, employee, leave type, and duration.
              </p>

              {/* Procedure Section */}
              <p className="font-semibold mt-4">Procedure:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Step 1:</strong> Go to <strong>Time Management → Leave → Add Leave Request</strong>.
                </li>
                <li>
                  <strong>Step 2:</strong> Click on the <strong>Add Leave Request</strong> tab at the top.
                </li>
                <li>
                  <strong>Step 3:</strong> From the dropdown, select the <strong>Department</strong>.
                </li>
                <li>
                  <strong>Step 4:</strong> Choose the <strong>Employee Name</strong>.
                </li>
                <li>
                  <strong>Step 5:</strong> Fill in all required fields:
                  <ul className="list-disc pl-5 space-y-1 mt-1">
                    <li>Select Dates</li>
                    <li>Select Reason</li>
                    <li>Enter Message</li>
                  </ul>
                </li>
                <li>
                  <strong>Step 6:</strong> Click <strong>Submit</strong> to create the leave request.
                </li>
                <li>
                  <strong>Step 7:</strong> The request will appear under <strong>Individual Request → Pending</strong> for admin review.
                </li>
              </ul>
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDocs}>Close</Button>
          </DialogActions>
        </Dialog>
    </section>
  );
}
