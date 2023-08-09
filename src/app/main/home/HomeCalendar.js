import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import { Paper } from "@mui/material";

export default function HomeCalendar() {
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

  const holidays = [
    { title: "Saint Martin Tour", date: "2023-08-12" },
    { title: "Bandarban Tour", date: "2023-08-22" },
  ];
  return (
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
  );
}
