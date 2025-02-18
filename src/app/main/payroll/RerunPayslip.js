import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function RerunPayslip() {
  const { id } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [loader, setLoader] = useState(false);
  const [postLoader, setPostLoader] = useState(false);
  const [postLoader2, setPostLoader2] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [payFrequency, setPayFrequency] = useState("");
  const [payType, setPayType] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  const [leaveData, setLeaveData] = useState("");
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

  // get payslip data
  useEffect(() => {
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/payslips/${id}`,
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
          setPayFrequency(jsonData?.data?.pay_frequency);
          setPayType(jsonData?.data?.pay_type);
          setFromDate(jsonData?.data?.first_date);
          setToDate(jsonData?.data?.last_date);
          setPaymentDate(jsonData?.data?.payment_date);
          setEmployeeId(jsonData?.data?.employee_id);
          setLoader(false);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [id]);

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

  //handle Add New Payslip
  const handleAddNewPayslip = (e) => {
    setPostLoader(true);
    e.preventDefault();
    const employee_id = employeeId;
    const from_date = fromDate;
    const to_date = toDate;
    const payment_date = paymentDate;

    // Using the state variables instead of leaveData object
    const postData = {
      employee_id,
      from_date,
      to_date,
      payment_date,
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
            setPostLoader(false);
          }
        }
      });
  };

  //handle Add New Payslip
  const handleRunPayslip = (e) => {
    setPostLoader2(true);
    e.preventDefault();
    const employee_id = employeeId;
    const from_date = fromDate;
    const to_date = toDate;
    const payment_date = paymentDate;

    // Using the state variables instead of leaveData object
    const postData = {
      employee_id,
      from_date,
      to_date,
      payment_date,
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

    fetch(`${process.env.REACT_APP_API_ROOT}/run-payslip`, {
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
          navigate(`/payroll/payslip`);
          toast.success("Payslip created successfully!");
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            console.error(jsonResponse.message);
            setPostLoader2(false);
          }
        }
      });
  };

  return (
    <section className="m-24 p-24 bg-white rounded">
      {loader ? (
        <Loader />
      ) : (
        <form onSubmit={handleAddNewPayslip}>
          <div className="flex justify-between">
            <p className="text-[18px] font-bold">{t("PeriodCoveredByPayRun")}</p>
          </div>

          <div className="mt-16 flex flex-col md:flex-row gap-16">
            <FormControl fullWidth className="md:w-1/2">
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

            <FormControl fullWidth className="md:w-1/2">
              <InputLabel id="select-employee-label">{t("PayType")}</InputLabel>
              <Select
                labelId="pay-type"
                id="pay-type"
                label={t("PayType")}
                value={payType}
                onChange={(e) => setPayType(e.target.value)}
              >
                <MenuItem value={"hourly"}>{t("hourly")}</MenuItem>
                <MenuItem value={"monthly"}>{t("monthly")}</MenuItem>
              </Select>
            </FormControl>
          </div>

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
          <div className="mt-16 flex justify-between">
            <Button
              variant="contained"
              color="error"
              onClick={() => navigate("/payroll/payslip")}
            >
              {t("Cancel")}
            </Button>
            <div className="flex gap-4">
              <Button
                type="submit"
                variant="contained"
                color="info"
                disabled={postLoader}
              >
                {t("ViewDetails")}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleRunPayslip}
                disabled={postLoader2}
              >
                {t("RunPayslip")}
              </Button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
