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
  Tooltip,
} from "@mui/material";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";

export default function AddOvertime() {
  const accessToken = localStorage.getItem("accessToken");
  const { t } = useTranslation();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loader, setLoader] = useState(false);

  const [employee, setEmployee] = useState("");
  const [department, setDepartment] = useState("");
  const [type, setType] = useState("");
  const [bonusType, setBonusType] = useState("");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [selectDate, setSelectDate] = useState("");
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
    
    const handleClickOpenDocs = (d) => {
        setOpenDocs(true);
    };
    
    const handleCloseDocs = () => {
        setOpenDocs(false);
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

  // handle Request Leave
  const handleAddOvertime = () => {
    setLoader(true);
    const postData = {
      employee_id: employee,
      type: type === "Bonus" ? bonusType : type,
      given_amount: overtimeHours,
      date: selectDate,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/add_bonuses`, requestOptions)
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
              label="Select Department"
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
                label="Select Employee"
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
            <div>
              <p className="mb-8">{t("SelectDates")}</p>
              <TextField
                onChange={(e) => setSelectDate(e.target.value)}
                name="select_date"
                fullWidth
                type="date"
              />
            </div>
            <div>
              <FormControl className="w-full">
                <InputLabel id="leave-label">{t("SelectType")}</InputLabel>
                <Select
                  defaultValue={type}
                  labelId="type-label"
                  name="type"
                  id="type"
                  label={t("SelectType")}
                  onChange={(e) => setType(e.target.value)}
                >
                  <MenuItem value={""}> {t("SelectType")} </MenuItem>
                  <MenuItem value={3}> {t("OvertimeMenu")} </MenuItem>
                  <MenuItem value={4}> {t("DoubleOvertimeMenu")} </MenuItem>
                  <MenuItem value={5}> {t("RecuperatedMenu")} </MenuItem>
                  <MenuItem value={"Bonus"}> {t("BonusMenu")} </MenuItem>
                </Select>
              </FormControl>
            </div>
            {type === "Bonus" && (
              <div>
                <FormControl>
                  <FormLabel id="demo-row-radio-buttons-group-label">
                    {t("SelectBonusType")}
                  </FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                    onChange={(e) => setBonusType(e.target.value)}
                  >
                    <Tooltip title="How much hour want to give bonus" arrow>
                      <FormControlLabel
                        value={0}
                        control={<Radio />}
                        label={t("Hourly")}
                      />
                    </Tooltip>

                    <Tooltip title="Percentage of Basic Salary" arrow>
                      <FormControlLabel
                        value={1}
                        control={<Radio />}
                        label={t("SalaryBasic")}
                      />
                    </Tooltip>

                    <Tooltip title="How much amount want to give bonus" arrow>
                      <FormControlLabel
                        value={2}
                        control={<Radio />}
                        label={t("DirectAmount")}
                      />
                    </Tooltip>
                  </RadioGroup>
                </FormControl>
              </div>
            )}
            <div>
              {type === "Bonus" ? (
                <TextField
                  onChange={(e) => setOvertimeHours(e.target.value)}
                  name="bonus"
                  fullWidth
                  label={t("EnterBonusAmount")}
                />
              ) : (
                <TextField
                  onChange={(e) => setOvertimeHours(e.target.value)}
                  name="overtime_hours"
                  fullWidth
                  label={t("EnterOvertimeHour")}
                />
              )}
            </div>
            <Button
              onClick={handleAddOvertime}
              variant="contained"
              color="secondary"
              className="mt-16"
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
                <>{t("Submit")}</>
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
        <DialogTitle id="alert-dialog-title">Add Overtime / Double Overtime / Bonus</DialogTitle>
        <DialogContent dividers>
          <DialogContentText id="alert-dialog-description">
            {/* Purpose Section */}
            <p>
              <strong>Purpose:</strong><br />
              To record and manage employee overtime work, double overtime, and bonus payments.
            </p>

            {/* Procedure Section */}
            <p className="font-semibold mt-4">Procedure:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Step 1:</strong> Go to <strong>Time Management → Add Overtime/Double Overtime/Bonus</strong>.
              </li>
              <li>
                <strong>Step 2:</strong> Select the Department and Employee.
              </li>
              <li>
                <strong>Step 3:</strong> Select Dates.
              </li>
              <li>
                <strong>Step 4:</strong> Select Type (Overtime, Double Overtime, Recuperated, Bonus).
              </li>
              <li>
                <strong>Step 5:</strong> Enter Overtime Hour.
              </li>
              <li>
                <strong>Step 6:</strong> Click <strong>Submit</strong> to view the report.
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
