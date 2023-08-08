import React from "react";
import { DatePicker, LocalizationProvider } from "@mui/lab";
import { Typography } from "@mui/material";
import AdapterDateFns from "@mui/lab/AdapterDateFns";

const holidayData = [
  {
    date: "2023-06-08",
    holiday_type: "Eid Holiday",
  },
  {
    date: "2023-06-10",
    holiday_type: "Eid Holiday",
  },
  {
    date: "2023-06-20",
    holiday_type: "Eid Holiday",
  },
  {
    date: "2023-06-23",
    holiday_type: "Eid Holiday",
  },
];

const HolidayCalendar = () => {
  const holidayDates = holidayData.map((item) => new Date(item.date));

  return (
    <div>
      <Typography variant="h6" align="center" gutterBottom>
        Yearly Holidays Calendar
      </Typography>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          renderDay={(date, _locale) => {
            const isHoliday = holidayDates.some(
              (holidayDate) =>
                holidayDate.getDate() === date.getDate() &&
                holidayDate.getMonth() === date.getMonth() &&
                holidayDate.getFullYear() === date.getFullYear()
            );
            return (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: isHoliday ? "#1976d2" : "transparent",
                  color: isHoliday ? "#ffffff" : "inherit",
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                }}
              >
                {date.getDate()}
              </div>
            );
          }}
        />
      </LocalizationProvider>
    </div>
  );
};

export default HolidayCalendar;
