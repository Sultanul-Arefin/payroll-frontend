import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import Popover from "@mui/material/Popover";
import React, { useState } from "react";
import { toast } from "react-toastify";
import DateRangeIcon from "@mui/icons-material/DateRange";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel"

export default function RequestLeave({ setValue }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedDates, setSelectedDates] = useState([]);
  //multiple date picker
  const today = new Date();
  const tomorrow = new Date();

  tomorrow.setDate(tomorrow.getDate() + 1);

  const [values, setValues] = useState([today, tomorrow]);
  console.log(values);
  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleDateChange = (event) => {
    const selectedDate = event.target.value;
    setSelectedDates((prevSelectedDates) => [
      ...prevSelectedDates,
      selectedDate,
    ]);
  };
  const handleRequestLeave = (e) => {
    e.preventDefault();
    const form = e.target;
    const leave_type = form.leave_type.value;
    const leave_message = form.leave_message.value;
    const dates = selectedDates;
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
  return (
    <form onSubmit={handleRequestLeave}>
      <div className="grid sm:grid-cols-2 gap-16">
        <div className="w-full">
          <p className="mb-8">{t("SelectDates")}</p>
          <DatePicker
            multiple
            plugins={[<DatePanel />]}
            format="DD MM YYYY"
            value={values}
            minDate={new Date()}
            onChange={setValues}
            style={{
              height: "48px",
              width: "100%,",
              borderRadius: "4px",
              fontSize: "14px",
              padding: "16px",
            }}
            containerStyle={{
              width: "100%"
            }}
          />
        </div>
        {/* <div>
          <div className="flex justify-between mb-8">
            <div>{t("SelectDates")}</div>
            {selectedDates.length > 0 && (
              <>
                <div className="relative">
                  <DateRangeIcon
                    aria-describedby={id}
                    onClick={handleClick}
                    className="cursor-pointer text-navy"
                  />
                  <p className="absolute -top-8 -right-8 font-semibold text-navy">
                    {selectedDates.length}
                  </p>
                </div>
                <Popover
                  id={id}
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                >
                  <ul className="flex flex-col gap-8 p-16">
                    {selectedDates.map((date, index) => (
                      <li key={index} className="text-sm">
                        {date}
                      </li>
                    ))}
                  </ul>
                </Popover>
              </>
            )}
          </div>
          <TextField type="date" onChange={handleDateChange} fullWidth />
        </div> */}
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
              <MenuItem value={1}>Annual</MenuItem>
              <MenuItem value={2}>Sick</MenuItem>
              <MenuItem value={3}>Unpaid</MenuItem>
              <MenuItem value={4}>Maternity</MenuItem>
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
