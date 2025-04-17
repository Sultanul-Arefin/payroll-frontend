import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";
import Loader from "src/components/Loader";

export default function RequestLeave({ setValue }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [types, setTypes] = useState([]);
  const [count, setCount] = useState({});
  const [loader, setLoader] = useState(false);
  const [postLoader, setPostLoader] = useState(false);
  const [file, setFile] = useState(null);
  const accessToken = localStorage.getItem("accessToken");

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
  // handle Request Leave
  const handleRequestLeave = (e) => {
    setPostLoader(true);
    e.preventDefault();
    const form = e.target;
    const leave_type = form.leave_type.value;
    const leave_message = form.leave_message.value;
    const dates = formattedDates;
    // const postData = { leave_type, leave_message, dates, files: file };
    // console.log(postData);
    const formData = new FormData();
    formData.append("leave_type", leave_type);
    formData.append("leave_message", leave_message);
    dates.forEach((date, index) => {
      formData.append(`dates[${index}]`, date);  // Send each date as a separate form entry
    });
    if (file !== null){
      formData.append("files", file);
    }
    
    const requestOptions = {
      method: "POST",
      headers: {
        // "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      // body: JSON.stringify(postData),
      body: formData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/leave-store`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          setValue(1);
          toast.success(jsonResponse.message);
          setPostLoader(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setPostLoader(false);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  // get leave types
  useEffect(() => {
    const fetchData = async () => {
      try {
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

  // get leave count
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/leave-count`,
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
        setCount(jsonData.data);
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      {loader ? (
        <Loader />
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">
                    {t("AnnualLeaveQuota(Day)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("AnnualLeaveTaken(Day)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("RemainingAnnualLeave(Day)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("SickLeaveQuota(Day)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("SickLeaveTaken(Day)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("RemainingSickLeave(Day)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("UnpaidLeaveTaken(Absent)")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {t("MaternityLeaveTaken(Day)")}{" "}
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                <TableRow>
                  <TableCell className="border-l-2">
                    {" "}
                    {count?.annual_leave_quota}{" "}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.annual_leave_taken}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.remaining_annual_leave}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.sick_leave_quota}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.sick_leave_taken}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.remaining_sick_leave}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.unpaid_sick_leave_absent}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {count?.maternity_leave}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <p className="mt-32 mb-16 font-semibold">{t("RequestForLeave")}</p>
          <form onSubmit={handleRequestLeave}>
            <div className="grid sm:grid-cols-2 gap-16">
              <div className="w-full">
                <p className="mb-8">{t("SelectDates")}</p>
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
                <div className="mb-8">{t("SelectDocument")} ({t("Prescription")})</div>
                <input
                  type="file"
                  name="image"
                  onChange={ e => setFile(e.target.files[0])}
                  className="block w-full text-slate-500 file:mr-4 file:p-[16px] file:rounded-full file:border-0 file:font-semibold cursor-pointer"
                />
              </div>
              <div>
                {/* <div className="mb-8">{t("SelectReason")}</div> */}
                <FormControl className="w-full">
                  <InputLabel id="leave-label">{t("SelectReason")}</InputLabel>
                  <Select
                    defaultValue=""
                    labelId="leave-label"
                    name="leave_type"
                    id="leave_type"
                    label={t("SelectReason")}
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
                {/* <div className="mb-8">{t("EnterMessage")}</div> */}
                <TextField
                  required
                  label={t("EnterMessage")}
                  name="leave_message"
                  fullWidth
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                className="mt-16"
                type="submit"
                variant="contained"
                color="secondary"
                disabled={postLoader}
              >
                {t("Submit")}
              </Button>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
