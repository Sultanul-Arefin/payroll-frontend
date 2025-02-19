import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import { Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function HomeCalendar() {
  const{t}=useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  // const [loading, setLoading] = useState(false);
  const [holidays, setHolidays] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      // setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/dashboard/holiday`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setHolidays(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      // setLoading(false);
    };

    fetchData();
  }, []);
  const dayHeaderContent = (arg) => (
    <p className="md:text-xl uppercase">{arg.text}</p>
  );
  const dayCellContent = (arg) => (
    <div className="flex flex-col items-center">
      <div className="md:text-xl">{arg.dayNumberText}</div>
    </div>
  );
  const eventContent = (arg) => (
    <p className="bg-navy p-4 text-center">{arg.event.title}</p>
  );
  return (
    <div className="flex flex-col">
      <p className="font-semibold text-[24px] my-16">{t("HolidayCalendar")}</p>
      <Paper className="p-24">
        <FullCalendar
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          events={holidays}
          dayHeaderContent={dayHeaderContent}
          dayCellContent={dayCellContent}
          eventContent={eventContent}
        />
      </Paper>
    </div>
  );
}
