import React, { useEffect, useState } from "react";
import HomeChart from "./HomeChart";
// import HomeCalendar from "./HomeCalendar";
import HomeCompanyOverview from "./HomeCompanyOverview";
// import HomeFinanceDashboard from "./HomeFinanceDashboard";
import HomeEmployeeAction from "./HomeEmployeeAction";
import HomeAgenda from "./HomeAgenda";
import HomeLineChart from "./HomeLineChart";
import { Button } from "@mui/material";

export default function Home() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [chartFormat, setChartFormat] = useState(2);
  //reload site for get permission
  const [shouldReload, setShouldReload] = useState(true);

  useEffect(() => {
    if (shouldReload) {
      const reloadFlag = localStorage.getItem("reloadFlag");

      if (!reloadFlag) {
        localStorage.setItem("reloadFlag", "true");
        window.location.reload();
      } else {
        setShouldReload(false);
      }
    }
  }, [shouldReload]);
  return (
    <section className="p-24">
      {userInfo.user_role === "EMPLOYEE" ? (
        <>
          <HomeEmployeeAction />
          <div className="md:w-2/3">
            <HomeAgenda />
            {/* <HomeCalendar /> */}
          </div>
        </>
      ) : (
        <>
          <HomeCompanyOverview />
          {/* <HomeFinanceDashboard /> */}
          <div className="mt-[80px] flex gap-6">
            <Button
              onClick={() => setChartFormat(2)}
              className={`${
                chartFormat === 2 && "bg-navy text-white hover:bg-navy"
              }`}
            >
              Line Chart
            </Button>
            <Button
              onClick={() => setChartFormat(1)}
              className={`${
                chartFormat === 1 && "bg-navy text-white hover:bg-navy"
              }`}
            >
              Bar Chart
            </Button>
          </div>
          {chartFormat === 1 ? <HomeChart /> : <HomeLineChart />}

          <HomeAgenda />
          {/* <HomeCalendar /> */}
        </>
      )}
    </section>
  );
}
