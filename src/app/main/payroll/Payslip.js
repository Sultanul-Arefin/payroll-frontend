import React, { useContext, useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CloseIcon from "@mui/icons-material/Close";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import YouTubeIcon from "@mui/icons-material/YouTube";
import {
  Button,
  Card,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Autocomplete,
} from "@mui/material";
import Loader from "src/components/Loader";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { AuthContext } from "src/app/context/AuthProvider";
import { BeatLoader } from "react-spinners";

export default function Payslip() {
  const { t } = useTranslation();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [getLoader, setGetLoader] = useState(false);
  const [postLoader, setPostLoader] = useState(false);
  const { videos } = useContext(AuthContext);
  const accessToken = localStorage.getItem("accessToken");
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [payslips, setPayslips] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [leaveData, setLeaveData] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedIDs, setSelectedIDs] = useState([]);
  //manage payment dates
  useEffect(() => {
    if (!paymentDate) {
      setPaymentDate(toDate);
    }
  }, [toDate]);
  //handle assigned members to projects
  const handleSelect = (event, values) => {
    const selectedIDs = values.map((value) => value.id);
    setSelectedIDs(selectedIDs);
    setSelectedUsers(values);
  };
  const [workingHours, setWorkingHours] = useState(
    leaveData?.working_hours || null
  );
  const [maternityLeave, setMaternityLeave] = useState(
    leaveData?.maternity_leave || null
  );
  const [sickLeave, setSickLeave] = useState(leaveData?.sick_leave || null);
  const [absent, setAbsent] = useState(leaveData?.absent || null);
  const [overtime, setOvertime] = useState(leaveData?.overtime || null);
  const [doubleOvertime, setDoubleOvertime] = useState(
    leaveData?.double_overtime || null
  );
  const [bonus, setBonus] = useState(leaveData?.bonus || null);
  const [holiday, setHoliday] = useState(leaveData?.annual_leave || null);
  const [recuperatedHours, setRecuperatedHours] = useState(
    leaveData?.recuperated_hours || null
  );
  const [unpaidSickLeave, setUnpaidSickLeave] = useState(
    leaveData?.unpaid_sick_leave || null
  );

  // Example: UseEffect to track changes in leaveData
  useEffect(() => {
    setWorkingHours(leaveData?.working_hours || null);
    setMaternityLeave(leaveData?.maternity_leave || null);
    setSickLeave(leaveData?.sick_leave || null);
    setAbsent(leaveData?.absent || null);
    setOvertime(leaveData?.overtime || null);
    setDoubleOvertime(leaveData?.double_overtime || null);
    setBonus(leaveData?.bonus || null);
    setHoliday(leaveData?.annual_leave || null);
    setRecuperatedHours(leaveData?.recuperated_hours || null);
    setUnpaidSickLeave(leaveData?.unpaid_sick_leave || null);
  }, [leaveData]);

  const [payFrequency, setPayFrequency] = useState("");
  const [loading, setLoading] = useState(false);
  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");
  const [confirmBox, setConfirmBox] = useState({});

  useEffect(() => {
    const selectedEmployee = employees.find(
      (employee) => employee.id === employeeId
    );
    if (selectedEmployee) {
      setPayFrequency(selectedEmployee.pay_frequency);
    }
  }, [employeeId, employees]);

  const [month, setMonth] = React.useState("");

  const months = [
    { key: "January", value: "January" },
    { key: "February", value: "February" },
    { key: "March", value: "March" },
    { key: "April", value: "April" },
    { key: "May", value: "May" },
    { key: "June", value: "June" },
    { key: "July", value: "July" },
    { key: "August", value: "August" },
    { key: "September", value: "September" },
    { key: "October", value: "October" },
    { key: "November", value: "November" },
    { key: "December", value: "December" },
  ];

  const handleChange = (event) => {
    setMonth(event.target.value);
  };

  const handleFromDateChange = (event) => {
    setFromDate(event.target.value);
    const selectedFromDate = event.target.value;

    // Parse the selected from date to ensure consistent format
    const fromDateObject = new Date(selectedFromDate);
    const year = fromDateObject.getFullYear();
    const month = fromDateObject.getMonth() + 1;

    // Calculate the last day of the month for the selected from date
    const lastDayOfMonth = new Date(year, month, 0);

    // Format the last day of the month as YYYY-MM-DD
    const toDateString = `${year}-${month
      .toString()
      .padStart(2, "0")}-${lastDayOfMonth
      .getDate()
      .toString()
      .padStart(2, "0")}`;

    // Update the toDate state with the calculated last day of the month
    setToDate(toDateString);
  };

  const handleToDateChange = (event) => {
    setToDate(event.target.value);
  };
  //handle modal
  const [open, setOpen] = React.useState(false);
  const [open2, setOpen2] = React.useState(false);
  const [open3, setOpen3] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickOpen2 = () => {
    setOpen2(true);
  };

  const handleClose2 = () => {
    setOpen2(false);
  };
  const handleClickOpen3 = (data) => {
    setOpen3(true);
    setConfirmBox(data);
  };

  const handleClose3 = () => {
    setOpen3(false);
  };

  // get departments data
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

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setDepartments(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // get employees data
  useEffect(() => {
    if (departmentId) {
      setGetLoader(true);
      fetch(
        `${process.env.REACT_APP_API_ROOT}/user?department_id=${departmentId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )
        .then((res) => {
          if (res.status === 401) {
            // Handle 401 Unauthorized
            navigate("/sign-in");
          } else {
            return res.json();
          }
        })
        .then((data) => {
          if (data) {
            setEmployees(data.data);
            setGetLoader(false);
          }
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [departmentId]);

  // get payslips data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ rows: perPage });

        if (userInfo?.user_role === "EMPLOYEE") {
          params.append("employee_id", userId);
        }
        if (cursor) {
          params.append("cursor", cursor);
        }

        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/payslips?${params.toString()}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
          return;
        }

        const jsonData = await response.json();
        setPayslips(jsonData.data || []);
        setPaginationMeta(jsonData.meta || {});
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId, perPage, cursor]);

  //handle Add New Payslip
  const handleAddNewPayslip = (e) => {
    setPostLoader(true);
    e.preventDefault();
    const employee_id = employeeId;
    const from_date = fromDate;
    const to_date = toDate;

    // Using the state variables instead of leaveData object
    const postData = {
      employee_id,
      from_date,
      to_date,
      payment_date: paymentDate,
      working_hours: workingHours,
      maternity_leave: maternityLeave,
      sick_leave: sickLeave,
      absent: absent,
      overtime: overtime,
      double_overtime: doubleOvertime,
      bonus: bonus,
      annual_leave: holiday,
      recuperated_hours: recuperatedHours,
      unpaid_sick_leave: unpaidSickLeave,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/request-for-payslip`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    })
      .then((res) => res.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate(`/payroll/payslip-setup/${employeeId}`);
          localStorage.setItem("payslipUser", JSON.stringify(postData));
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            console.error(jsonResponse.message);
          }
        }
      });
  };

  //handle Run Department Payslip
  const handleRunDepartmentPayslip = (e) => {
    setPostLoader(true);
    e.preventDefault();
    const department_id = departmentId;
    const from_date = fromDate;
    const to_date = toDate;
    const postData = {
      department_id,
      from_date,
      to_date,
      payment_date: paymentDate,
      employee_ids: selectedIDs,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/run-department-wise-payslip`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    })
      .then((res) => res.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpen2(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            console.error(jsonResponse.message);
          }
        }
      });
  };

  //delete payslip
  const handlePayslipDelete = (id) => {
    const payload = { _method: "DELETE" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/delete-payslip/${id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setPayslips(payslips.filter((p) => p.id !== id));
          setOpen3(false);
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

  // get leave data
  useEffect(() => {
    if (fromDate && toDate && employeeId) {
      const postData = {
        employee_id: employeeId,
        from_date: fromDate,
        to_date: toDate,
      };

      fetch(`${process.env.REACT_APP_API_ROOT}/leaves-data`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(postData),
      })
        .then((res) => res.json())
        .then((jsonResponse) => {
          setLeaveData(jsonResponse?.data);

          if (jsonResponse.status === "success") {
            console.log("Leave data successfully posted.");
          } else if (jsonResponse.status === "error") {
            if (jsonResponse.message === "Unauthenticated Request!") {
              navigate("/sign-in");
            } else {
              console.error(jsonResponse.message);
            }
          }
        })
        .catch((error) => {
          console.error("Error posting leave data:", error);
        });
    }
  }, [fromDate, toDate, employeeId]);

  // Handle previous and next page navigation
  const handlePrevPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage - 1);
    setCursor(cursor);
  };

  const handleNextPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage + 1);
    setCursor(cursor);
  };

  // Per page change: start again from the first page
  const handlePerPageChange = (e) => {
    setPerPage(e.target.value);
    setCursor("");
    setCurrentPage(1);
  };

  return (
    <div className="p-24 min-h-screen">
      <div className="flex flex-col gap-16 md:flex-row justify-between items-center">
        <p className="text-xl font-bold dark:text-white">
          {t("GeneralPayslipList")}
        </p>
        {userInfo.user_role !== "EMPLOYEE" &&
          userInfo.user_role !== "DEPARTMENT_MANAGER" && (
            <div className="flex gap-6">
              {videos !== null && (
                <Button
                  target="_blank"
                  component={Link}
                  to={videos[3]?.video_link}
                >
                  <YouTubeIcon color="error" />
                </Button>
              )}
              <Button
                component={Link}
                variant="contained"
                to="/payroll/payslip-setup-docs"
              >
                <QuestionMarkIcon color="error" />
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleClickOpen2}
              >
                {t("AutoPayslip")}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleClickOpen}
              >
                {t("CreateNewPayslip")}
              </Button>
            </div>
          )}
        {/* create new payslip modal */}
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth="md"
          fullWidth={true}
        >
          <form onSubmit={handleAddNewPayslip}>
            <DialogContent>
              <div className="flex justify-between">
                <p className="text-[18px] font-bold">{t("CreateNewPayslip")}</p>
                <Button
                  onClick={handleClose}
                  variant="contained"
                  color="error"
                  size="small"
                >
                  <CloseIcon />
                </Button>
              </div>
              <FormControl fullWidth className="mt-16">
                <InputLabel id="select-department-label">
                  {t("SelectDepartment")}
                </InputLabel>
                <Select
                  labelId="select-department-label"
                  id="select-department"
                  label={t("SelectDepartment")}
                  defaultValue=""
                  onChange={(e) => setDepartmentId(e.target.value)}
                >
                  {departments.map((d, i) => (
                    <MenuItem key={i} value={d.id}>
                      {d.department_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth className="mt-16">
                {getLoader ? (
                  <div className="h-48 bg-gray-100 rounded flex justify-center items-center">
                    <BeatLoader
                      color="#000080"
                      size={16}
                      aria-label="Loading Spinner"
                      data-testid="loader"
                    />
                  </div>
                ) : (
                  <>
                    <InputLabel id="select-employee-label">
                      {t("SelectEmployee")}
                    </InputLabel>
                    <Select
                      labelId="select-employee-label"
                      id="select-employee"
                      label={t("SelectEmployee")}
                      defaultValue=""
                      disabled={employees.length === 0}
                      onChange={(e) => setEmployeeId(e.target.value)}
                    >
                      {employees.map((e, i) => (
                        <MenuItem key={i} value={e.id}>
                          {e.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </>
                )}
              </FormControl>

              <FormControl fullWidth className="mt-16">
                <InputLabel id="select-employee-label">
                  {t("PayFrequency")}
                </InputLabel>
                <Select
                  labelId="pay-frequency"
                  id="pay-frequency"
                  label={t("PayFrequency")}
                  value={payFrequency}
                  onChange={(e) => setPayFrequency(e.target.value)}
                >
                  <MenuItem value={"Hourly"}>{t("Hourly")}</MenuItem>
                  <MenuItem value={"Monthly"}>{t("Monthly")}</MenuItem>
                </Select>
              </FormControl>

              <div className="flex mt-16 gap-8">
                <div className="w-1/2">
                  <p>{t("From")}</p>
                  <TextField
                    type="date"
                    fullWidth
                    className="mt-4"
                    value={fromDate}
                    onChange={handleFromDateChange}
                  />
                </div>
                <div className="w-1/2">
                  <p>{t("To")}</p>
                  <TextField
                    type="date"
                    fullWidth
                    className="mt-4"
                    value={toDate}
                    onChange={handleToDateChange}
                  />
                </div>
              </div>

              <div className="mt-16">
                <p>{t("PaymentDate")}</p>
                <TextField
                  type="date"
                  name="payment_date"
                  className="w-1/2 mt-4"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                />
              </div>

              <div className="mt-16">
                <p className="font-semibold">
                  {t("ProvideExactHoursToBelowInputs")} ={" "}
                  {companyInfo.working_hours_per_day} {t("HoursPerDay)")}.
                </p>
                <p className="text-red font-semibold">
                  {t("SelectFrom,&ToDateOfPayslip.TheseFieldsWillPopulateAutomatically")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-16 mt-16">
                {payFrequency === "Hourly" && (
                  <div>
                    <p>{t("Ordinary")}</p>
                    <TextField
                      fullWidth
                      type="number"
                      value={workingHours}
                      onChange={(e) => setWorkingHours(e.target.value)}
                      className="mt-8"
                    />
                  </div>
                )}

                <div>
                  <p>{t("Maternity")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={maternityLeave}
                    onChange={(e) => setMaternityLeave(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("PaidSick")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={sickLeave}
                    onChange={(e) => setSickLeave(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("Absent")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={absent}
                    onChange={(e) => setAbsent(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("Overtime")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={overtime}
                    onChange={(e) => setOvertime(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("DoubleOvertime")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={doubleOvertime}
                    onChange={(e) => setDoubleOvertime(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("Bonus")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={bonus}
                    onChange={(e) => setBonus(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("HolidayRate")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={holiday}
                    onChange={(e) => setHoliday(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("RecuperatedHours")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={recuperatedHours}
                    onChange={(e) => setRecuperatedHours(e.target.value)}
                    className="mt-8"
                  />
                </div>

                <div>
                  <p>{t("UnPaidSick")}</p>
                  <TextField
                    fullWidth
                    type="number"
                    value={unpaidSickLeave}
                    onChange={(e) => setUnpaidSickLeave(e.target.value)}
                    className="mt-8"
                  />
                </div>
              </div>
            </DialogContent>
            <DialogActions>
              <Button
                disabled={postLoader}
                type="submit"
                variant="contained"
                color="secondary"
              >
                {t("ViewPayslip")}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
        {/* run auto payslip modal */}
        <Dialog
          open={open2}
          onClose={handleClose2}
          maxWidth="md"
          fullWidth={true}
        >
          <form onSubmit={handleRunDepartmentPayslip}>
            <DialogContent>
              <div className="flex justify-between">
                <p className="text-[18px] font-bold">
                  {" "}
                  {t("RunAutoPayslip")}{" "}
                </p>
                <Button
                  onClick={handleClose2}
                  variant="contained"
                  color="error"
                  size="small"
                >
                  <CloseIcon />
                </Button>
              </div>
              <FormControl fullWidth className="my-16">
                <InputLabel id="select-department-label">
                  {t("SelectDepartment")}
                </InputLabel>
                <Select
                  labelId="select-department-label"
                  id="select-department"
                  label={t("SelectDepartment")}
                  defaultValue=""
                  onChange={(e) => setDepartmentId(e.target.value)}
                >
                  {departments.map((d, i) => (
                    <MenuItem key={i} value={d.id}>
                      {d.department_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <p className="text-red mb-16 font-semibold">
                {t("AutoPayslipText")}
              </p>
              {getLoader ? (
                <div className="h-48 bg-gray-100 rounded flex justify-center items-center">
                  <BeatLoader
                    color="#000080"
                    size={16}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                  />
                </div>
              ) : (
                <Autocomplete
                  multiple
                  onChange={handleSelect}
                  options={employees}
                  value={selectedUsers}
                  getOptionLabel={(member) => member.name}
                  filterSelectedOptions
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("SelectEmployee")}
                      placeholder={t("SelectEmployee")}
                    />
                  )}
                />
              )}

              <div className="flex mt-16 gap-8">
                <div className="w-1/2">
                  <p>{t("From")}</p>
                  <TextField
                    type="date"
                    fullWidth
                    className="mt-4"
                    value={fromDate}
                    onChange={handleFromDateChange}
                  />
                </div>

                <div className="w-1/2">
                  <p>{t("To")}</p>
                  <TextField
                    type="date"
                    fullWidth
                    className="mt-4"
                    value={toDate}
                    onChange={handleToDateChange}
                  />
                </div>
              </div>

              <div className="mt-16">
                <p>{t("PaymentDate")}</p>
                <TextField
                  type="date"
                  name="payment_date"
                  className="w-1/2 mt-4"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                />
              </div>

              <p className="text-red mt-16 font-semibold">
                {t("AutoPayslipText2")}
              </p>
            </DialogContent>
            <DialogActions>
              <Button
                disabled={postLoader}
                type="submit"
                variant="contained"
                color="secondary"
              >
                {t("RunPayslip")}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </div>
      {userInfo.user_role !== "EMPLOYEE" &&
        userInfo.user_role !== "DEPARTMENT_MANAGER" && (
          <>
            <p className="font-semibold text-navy my-16">
              {t("PayslipContent1")}
            </p>
            <div className="md:flex justify-between items-center">
              <p className="font-semibold text-red-500 my-16">
                {t("PayslipContent2")}
              </p>
              <FormControl className="md:w-1/6" fullWidth>
                <InputLabel id="demo-simple-select-label">
                  {t("SelectMonth")}
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={month}
                  label={t("SelectMonth")}
                  onChange={handleChange}
                >
                  {months.map((m) => (
                    <MenuItem value={m.key} key={m.key}>
                      {m.value}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          </>
        )}
      {loading ? (
        <Loader />
      ) : (
        <>
          {payslips.length === 0 ? (
            <Card className="flex justify-center items-center min-h-[40vh] mt-20">
              <p className="text-center text-red text-3xl">{t("NoDataFound")}</p>
            </Card>
          ) : (
            <TableContainer component={Paper} className="mt-20">
              <Table aria-label="simple table">
                <TableHead className="bg-navy">
                  <TableRow>
                    <TableCell className="font-semibold text-white">
                      {t("Name")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Email")}
                    </TableCell>
                    <TableCell className="text-white">
                      {t("Department")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Month")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Date")}
                    </TableCell>
                    <TableCell className="font-semibold text-white">
                      {t("Action")}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {payslips.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell component="th" scope="row" className="border-b-2">
                        {p.employee.name}
                      </TableCell>
                      <TableCell component="th" scope="row" className="border-b-2 border-l-2">
                        {p.employee.email}
                      </TableCell>
                      <TableCell component="th" scope="row" className="border-b-2 border-l-2">{p.department}</TableCell>
                      <TableCell component="th" scope="row" className="border-b-2 border-l-2">
                        {p.month}
                      </TableCell>
                      <TableCell component="th" scope="row" className="border-b-2 border-l-2">
                        {p.payment_date.slice(0, 10)}
                      </TableCell>
                      <TableCell
                        component="th"
                        scope="row"
                        className="flex gap-4 items-center border-b-2 border-l-2"
                      >
                        {p.employee_payslip_type === 1 && (
                          <Link to={`/payroll/view-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 2 && (
                          <Link to={`/payroll/french-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 3 && (
                          <Link to={`/payroll/uk-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {/* {p.employee_payslip_type === 4 && (
                          <Link to={`/payroll/us-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )} */}

                        {p.employee_payslip_type === 4 && (
                          <Link to={`/payroll/usa-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 5 && (
                          <Link to={`/payroll/indian-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 6 && (
                          <Link to={`/payroll/german-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 7 && (
                          <Link to={`/payroll/african-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 8 && (
                          <Link to={`/payroll/australlia-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 9 && (
                          <Link to={`/payroll/portugese-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 10 && (
                          <Link to={`/payroll/japanese-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 11 && (
                          <Link to={`/payroll/spanish-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 12 && (
                          <Link to={`/payroll/swidish-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 13 && (
                          <Link to={`/payroll/turkey-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {p.employee_payslip_type === 14 && (
                          <Link to={`/payroll/uae-payslip/${p.id}`}>
                            <Button variant="contained" color="info">
                              {t("View")}
                            </Button>
                          </Link>
                        )}

                        {userInfo?.user_role !== "EMPLOYEE" && (
                          <>
                            <Button
                              component={Link}
                              to={`/payroll/rerun-payslip/${p.id}`}
                              variant="contained"
                              color="secondary"
                            >
                              {t("Rerun")}
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              onClick={() => handleClickOpen3(p)}
                            >
                              {t("Delete")}
                            </Button>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}
      {/* manage confirm box before delete  */}
      <Dialog open={open3} onClose={handleClose3}>
        <DialogContent>
          {t("DoYouWantToDelete")}{" "}
          <span className="font-semibold">{confirmBox?.employee?.name}</span>{" "}
          {t("payslipOf")} <span className="font-semibold">{confirmBox?.month}</span>{" "}
          ?
        </DialogContent>
        <DialogActions className="flex gap-6 items-center justify-center">
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            onClick={handleClose3}
            size="small"
          >
            Cancel
          </Button>
          <Button
            onClick={() => handlePayslipDelete(confirmBox?.id)}
            type="submit"
            variant="contained"
            color="error"
            size="small"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <div
        style={{ marginTop: "20px" }}
        className="flex justify-center gap-5 items-center"
      >
        <Button
          disabled={!paginationMeta.prev_cursor}
          onClick={() => handlePrevPage(paginationMeta.prev_cursor)}
          variant="contained"
          className="bg-navy text-white hover:text-blue"
        >
          {t("Prev")}
        </Button>
        {/* <span style={{ margin: "0 10px" }}>
              Page {currentPage} of{" "}
              {Math.ceil(categoreiersDetailsData.length / perPage)}
            </span> */}
        <Button
          disabled={!paginationMeta.next_cursor}
          onClick={() => handleNextPage(paginationMeta.next_cursor)}
          variant="contained"
          className="bg-navy text-white hover:text-blue"
        >
          {t("Next")}
        </Button>
        <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
          <InputLabel id="demo-simple-select-label">{t("PerPage")}</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={perPage}
            label={t("PerPage")}
            onChange={handlePerPageChange}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
          </Select>
        </FormControl>
      </div>
    </div>
  );
}
