import React, { useEffect, useState } from "react";
import HomeChart from "./HomeChart";
import HomeCalendar from "./HomeCalendar";
import HomeCompanyOverview from "./HomeCompanyOverview";
import HomeFinanceDashboard from "./HomeFinanceDashboard";
import HomeEmployeeAction from "./HomeEmployeeAction";
import HomeAgenda from "./HomeAgenda";
export default function Home() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [shouldReload, setShouldReload] = useState(true);

  useEffect(() => {
    if (shouldReload) {
      // Check if the app was reloaded before
      const reloadFlag = localStorage.getItem("reloadFlag");

      if (!reloadFlag) {
        // Reload the app immediately
        localStorage.setItem("reloadFlag", "true");
        window.location.reload();
      } else {
        // Set shouldReload to false to prevent further reloads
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
          <HomeChart />
          <div className="md:w-2/3">
            <HomeAgenda />
            {/* <HomeCalendar /> */}
          </div>
        </>
      )}
    </section>
  );
}
