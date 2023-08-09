import { Paper } from "@mui/material";
import React from "react";
import HomeChart from "./HomeChart";
import HomeCalendar from "./HomeCalendar";
export default function Home() {
  const Overviews = [
    {
      name: "Total Employee",
      number: 15,
      title: "Employees",
    },
    {
      name: "Total Department",
      number: 10,
      title: "Departments",
    },
    {
      name: "Attendance Request",
      number: 16,
      title: "Requests",
    },
    {
      name: "Attendance Request",
      number: 12,
      title: "Requests",
    },
  ];
  const finances = [
    {
      name: "Paid Salary",
      card_limit: "34,500.00",
      spent: "27,221.21",
      minimum: "27,221.21",
    },
    {
      name: "Total Staff Cost",
      card_limit: "34,500.00",
      spent: "27,221.21",
      minimum: "27,221.21",
    },
  ];
  return (
    <section className="p-24">
      <div>
        <p className="font-semibold text-[24px]">Company Overview</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-24 mt-16">
          {Overviews.map((o, i) => (
            <Paper key={i} className="p-24 text-center">
              <p className="text-[16px] text-gray-500">{o.name}</p>
              <p className="text-[64px] font-bold text-navy">{o.number}</p>
              <p className="text-[14px] font-semibold">{o.title}</p>
            </Paper>
          ))}
        </div>
      </div>
      <div className="mt-16">
        <p className="font-semibold text-[24px]">Finance dashboard</p>
        <div className="grid sm:grid-cols-2 gap-24 mt-16">
          {finances.map((f, i) => (
            <Paper key={i} className="p-24">
              <p className="font-semibold text-[18px]">{f.name}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-24 mt-16">
                <div>
                  <p className="text-[16px] text-gray-500">Card Limit</p>
                  <p className="text-[24px] font-medium mt-8">{f.card_limit}</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">Spent</p>
                  <p className="text-[24px] font-medium mt-8">{f.spent}</p>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">Minimum</p>
                  <p className="text-[24px] font-medium mt-8">{f.minimum}</p>
                </div>
              </div>
            </Paper>
          ))}
        </div>
      </div>
      <div>
        <p className="font-semibold text-[24px] my-16">Monthly Data</p>
        <HomeChart />
        <p className="font-semibold text-[24px] my-16">Holiday Calendar</p>
        <HomeCalendar />
      </div>
    </section>
  );
}
