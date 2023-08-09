import React, { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  addMonths 
} from "date-fns";

export default function HomeCalendar() {
  function organizeHolidays(data) {
    const holidaysByDate = {};

    data.forEach((item) => {
      const { date, holiday_type } = item;
      if (!holidaysByDate[date]) {
        holidaysByDate[date] = [];
      }
      holidaysByDate[date].push(holiday_type);
    });

    return holidaysByDate;
  }

  const Calendar = ({ currentDate, onMonthChange, holidays }) => {
    // const currentDate = new Date();
    const firstDayOfMonth = startOfMonth(currentDate);
    const lastDayOfMonth = endOfMonth(currentDate);
    const daysInMonth = eachDayOfInterval({
      start: firstDayOfMonth,
      end: lastDayOfMonth,
    });

    const holidaysByDate = organizeHolidays(holidays);

    return (
      <div className="grid grid-cols-7 gap-2">
        {daysInMonth.map((day) => (
          <div
            key={day}
            className={`p-2 border ${
              isSameMonth(day, currentDate) ? "" : "bg-gray-100"
            }`}
          >
            <div className="font-bold">{format(day, "d")}</div>
            {holidaysByDate[format(day, "yyyy-MM-dd")] && (
              <div className="text-sm">
                {holidaysByDate[format(day, "yyyy-MM-dd")].join(", ")}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const [holidays, setHolidays] = useState([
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
  ]);

  const [currentDate, setCurrentDate] = useState(new Date());

  // useEffect(() => {
  //   // Fetch holiday data from your API
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch('YOUR_API_ENDPOINT');
  //       const data = await response.json();
  //       setHolidays(data.data);
  //     } catch (error) {
  //       console.error('Error fetching data:', error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  const handleMonthChange = (newDate) => {
    setCurrentDate(newDate);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Holiday Calendar</h1>
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 12 }).map((_, index) => {
          const monthDate = addMonths(currentDate, index);
          return (
            <div key={index}>
              <h2 className="text-lg font-semibold mb-2">
                {format(monthDate, "MMMM yyyy")}
              </h2>
              <Calendar
                currentDate={monthDate}
                onMonthChange={handleMonthChange}
                holidays={holidays}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
