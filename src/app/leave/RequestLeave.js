import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";

export default function RequestLeave({ setValue }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [types, setTypes] = useState([]);
  console.log(types);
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
    e.preventDefault();
    const form = e.target;
    const leave_type = form.leave_type.value;
    const leave_message = form.leave_message.value;
    const dates = formattedDates;
    const postData = { leave_type, leave_message, dates };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/leave-store`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          setValue(1);
          toast.success(jsonResponse.message);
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

  // get leave types
  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch("https://tellpe.com/api/v1/leave-types", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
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
  return (
    <form onSubmit={handleRequestLeave}>
      <div className="grid sm:grid-cols-2 gap-16">
        <div className="w-full">
          <p className="mb-8">{t("SelectDates")}</p>
          <DatePicker
            value={dates}
            minDate={new Date()}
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
          <div className="mb-8">{t("SelectReason")}</div>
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
          <div className="mb-8">{t("EnterMessage")}</div>
          <TextField
            required
            label={t("EnterMessage")}
            name="leave_message"
            fullWidth
          />
        </div>
        <div>
          <div className="mb-8">{t("SelectDocument")}</div>
          <input
            type="file"
            name="image"
            className="block w-full text-slate-500 file:mr-4 file:p-[16px] file:rounded-full file:border-0 file:font-semibold cursor-pointer"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <Button
          className="mt-16"
          type="submit"
          variant="contained"
          color="secondary"
        >
          {t("Submit")}
        </Button>
      </div>
    </form>
  );
}
