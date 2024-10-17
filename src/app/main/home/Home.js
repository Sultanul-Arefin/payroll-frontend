import React, { useEffect, useState } from "react";
import HomeChart from "./HomeChart";
// import HomeCalendar from "./HomeCalendar";
import HomeCompanyOverview from "./HomeCompanyOverview";
// import HomeFinanceDashboard from "./HomeFinanceDashboard";
import HomeEmployeeAction from "./HomeEmployeeAction";
import HomeAgenda from "./HomeAgenda";
import HomeLineChart from "./HomeLineChart";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [chartData, setChartData] = useState([]);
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

  // get home chart
  useEffect(() => {
    const fetchData = async () => {
      // setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/dashboard/last-12-months-data`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );

        if (response.status === 401) {
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setChartData(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      // setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <section className="p-24">
      {userInfo.user_role === "EMPLOYEE" ? (
        <>
          <Button
            variant="text"
            component={Link}
            target="_blank"
            to={
              "https://www.youtube.com/watch?v=SW2-wzMBqPs&list=PLF-ORj4TJbAOIpn6LOqNJJ0o6LKBtKwlg&index=6"
            }
          >
            <YouTubeIcon color="error" />
          </Button>
          <HomeEmployeeAction />
          <div className="">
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
              {t("LineChart")}
            </Button>
            <Button
              onClick={() => setChartFormat(1)}
              className={`${
                chartFormat === 1 && "bg-navy text-white hover:bg-navy"
              }`}
            >
              {t("BarChart")}
            </Button>
          </div>
          {chartFormat === 1 ? (
            <HomeChart chartData={chartData} />
          ) : (
            <HomeLineChart chartData={chartData} />
          )}

          <HomeAgenda />
          {/* <HomeCalendar /> */}
        </>
      )}
    </section>
  );
}
