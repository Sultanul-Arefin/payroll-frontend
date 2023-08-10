import React from "react";
import HomeChart from "./HomeChart";
import HomeCalendar from "./HomeCalendar";
import HomeCompanyOverview from "./HomeCompanyOverview";
import HomeFinanceDashboard from "./HomeFinanceDashboard";
import HomeEmployeeAction from "./HomeEmployeeAction";
export default function Home() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  return (
    <section className="p-24">
      {userInfo.user_role === "super-admin" ? (
        <>
          <HomeEmployeeAction />
          <div className="grid grid-cols-2 ">
            <HomeCalendar />
          </div>
        </>
      ) : (
        <>
          <HomeCompanyOverview />
          <HomeFinanceDashboard />
          <HomeChart />
          <div className="">
            <HomeCalendar />
          </div>
        </>
      )}
    </section>
  );
}
