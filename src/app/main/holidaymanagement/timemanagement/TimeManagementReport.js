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
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";

export default function TimeManagementReport() {
  const { t } = useTranslation();
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
    
    const handleClickOpenDocs = (d) => {
        setOpenDocs(true);
    };
    
    const handleCloseDocs = () => {
        setOpenDocs(false);
    };
  const accessToken = localStorage.getItem("accessToken");
  const [departments, setDepartments] = useState([]);
  const [loader, setLoader] = useState(false);
  const [data, setData] = useState([]);

  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, index) => currentYear - index);

  const handleYearChange = (event) => {
    setYear(event.target.value);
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

  //get data
  const handleGetData = () => {
    if (!department || !year) {
          toast.error("Please fill in all required fields before fetching data.");
          return;
        }
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/time-management-report?department_id=${department}&year=${year}`,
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
        setData(jsonData.data);
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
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
        {/* <FormControl fullWidth>
          <InputLabel id="department-label">
            {" "}
            {t("SelectDepartment")}
          </InputLabel>
          <Select
            defaultValue={department}
            labelId="department-label"
            id="department_id"
            label={t("SelectDepartment")}
            onChange={(e) => setDepartment(e.target.value)}
          >
            {departments?.map((e, i) => (
              <MenuItem key={i} value={e.id}>
                {e.department_name}
              </MenuItem>
            ))}
          </Select>
        </FormControl> */}

            <FormControl fullWidth>
              <InputLabel id="department-label">
                {t("SelectDepartment")}
              </InputLabel>

              <Select
                labelId="department-label"
                id="department_id"
                label={t("SelectDepartment")}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <MenuItem value="all">
                  All
                </MenuItem>
                {departments.map((e, i) => (
                  <MenuItem key={i} value={e.id}>
                    {e.department_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
        
        <TextField
          select
          label={t("SelectYear")}
          value={year}
          onChange={handleYearChange}
          fullWidth
        >
          {years.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
        <Button onClick={handleGetData} variant="contained" color="secondary">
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
      </div>
      <TableContainer component={Paper} className="mt-24">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell className="text-white">{t("Name")}</TableCell>
              <TableCell className="text-white">{t("EmployeeId")}</TableCell>
              <TableCell className="text-white">{t("Department")}</TableCell>
              <TableCell className="text-white">
                {t("AnnualLeaveQuota")}
              </TableCell>
              <TableCell className="text-white">
                {t("AnnualLeaveTaken")}
              </TableCell>
              <TableCell className="text-white">
                {t("RemainingAnnualLeave")}
              </TableCell>
              <TableCell className="text-white">
                {t("SickLeaveQuota")}
              </TableCell>
              <TableCell className="text-white">
                {t("SickLeaveTaken")}
              </TableCell>
              <TableCell className="text-white">
                {t("RemainingSickLeave")}
              </TableCell>
              <TableCell className="text-white">
                {t("UnpaidLeaveTaken")}
              </TableCell>
              <TableCell className="text-white">
                {t("MaternityLeaveTaken")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((d, i) => (
              <TableRow key={i} className="border-b-2">
                <TableCell className="border-l-2">{d?.name}</TableCell>
                <TableCell className="border-l-2">{d?.employee_id}</TableCell>
                <TableCell className="border-l-2">{d?.department}</TableCell>
                <TableCell className="border-l-2">
                  {d?.annual_leave_quota}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.annual_leave_taken}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.remaining_annual_leave}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.sick_leave_quota}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.sick_leave_taken}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.remaining_sick_leave}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.unpaid_sick_leave_absent}
                </TableCell>
                <TableCell className="border-l-2">
                  {d?.maternity_leave}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* help doc informations */}
    <Dialog
      open={openDocs}
      onClose={handleCloseDocs}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="md"
      fullWidth
    >
      <DialogTitle id="alert-dialog-title">Management Reports</DialogTitle>
      <DialogContent dividers>
        <DialogContentText id="alert-dialog-description">
          {/* Purpose Section */}
          <p>
            <strong>Purpose:</strong><br />
            To provide summarized and detailed reports of leave records, departmental absences, 
            and staff attendance for management analysis.
          </p>

          {/* Procedure Section */}
          <p className="font-semibold mt-4">Procedure:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Step 1:</strong> Go to <strong>Time Management → Management Reports</strong>.
            </li>
            <li>
              <strong>Step 2:</strong> Select the <strong>department/ All department </strong> and <strong>report duration year</strong>.
            </li>
            <li>
              <strong>Step 3:</strong> Click <strong>Submit</strong> to display results.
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
