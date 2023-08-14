import React from "react";
import HomeChart from "./HomeChart";
import HomeCalendar from "./HomeCalendar";
import HomeCompanyOverview from "./HomeCompanyOverview";
import HomeFinanceDashboard from "./HomeFinanceDashboard";
import HomeEmployeeAction from "./HomeEmployeeAction";
import HomeAgenda from "./HomeAgenda";
export default function Home() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  return (
    <section className="p-24">
      {userInfo.user_role === "employee" ? (
        <>
          <HomeEmployeeAction />
          <div className="md:w-2/3">
            <HomeAgenda/>
            {/* <HomeCalendar /> */}
          </div>
        </>
      ) : (
        <>
          <HomeCompanyOverview />
          <HomeFinanceDashboard />
          <HomeChart />
          <div className="md:w-2/3">
            <HomeAgenda/>
            {/* <HomeCalendar /> */}
          </div>
        </>
      )}
    </section>
  );
}
