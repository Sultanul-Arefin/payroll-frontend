import { Paper } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { XAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, YAxis, CartesianGrid, Legend, Bar, Rectangle } from "recharts";

const HomeChart = () => {
  const { t } = useTranslation();
  const [chartData, setChartData] = useState([]);
  console.log(chartData);

  const barChartData = [
    {
      name: "Page A",
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: "Page B",
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: "Page C",
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: "Page D",
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: "Page E",
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: "Page F",
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: "Page G",
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];

  // get home chart
  useEffect(() => {
    const fetchData = async () => {
      // setLoading(true);
      try {
        const response = await fetch(
          "https://tellpe.com/api/v1/dashboard/last-12-months-data",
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
          // console.log(jsonData);
          setChartData(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      // setLoading(false);
    };

    fetchData();
  }, []);

  const data = [
    { name: "", Staff_Cost: 0, Gross_Pay: 0 },
    { name: "Jan", Staff_Cost: 10000, Gross_Pay: 20000 },
    { name: "Feb", Staff_Cost: 15000, Gross_Pay: 22000 },
    { name: "Mar", Staff_Cost: 12000, Gross_Pay: 21000 },
    { name: "Apr", Staff_Cost: 18000, Gross_Pay: 23000 },
    { name: "May", Staff_Cost: 8000, Gross_Pay: 14000 },
    { name: "Jun", Staff_Cost: 16000, Gross_Pay: 25000 },
    { name: "Jul", Staff_Cost: 15000, Gross_Pay: 35000 },
    { name: "Aug", Staff_Cost: 8000, Gross_Pay: 15000 },
    { name: "Sep", Staff_Cost: 15000, Gross_Pay: 35000 },
    { name: "Oct", Staff_Cost: 8000, Gross_Pay: 15000 },
    { name: "Nov", Staff_Cost: 15000, Gross_Pay: 35000 },
    { name: "Dec", Staff_Cost: 8000, Gross_Pay: 15000 },
    { name: "", Staff_Cost: 0, Gross_Pay: 0 },
  ];
  return (
    <>
      <p className="font-semibold text-[24px] my-16">{t("HomeMounthly")}</p>
      <Paper className="flex justify-center items-center w-full h-[32rem] lg:h-[64rem]">
        {/* <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            width={500}
            height={300}
            data={data}
            margin={{
              top: 0,
              right: 0,
              left: 0,
              bottom: 0,
            }}
          >
            <XAxis dataKey="name" label={false} />
            <Tooltip dataKey="name" />
            <Area
              type="monotone"
              dataKey="Staff_Cost"
              stackId="1"
              stroke="#0096FF"
              fill="#0096FF"
            />
            <Area
              type="monotone"
              dataKey="Gross_Pay"
              stackId="1"
              stroke="#3730A3"
              fill="#3730A3"
            />
          </AreaChart>
        </ResponsiveContainer> */}
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            width={500}
            height={300}
            data={barChartData}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="pv"
              fill="#3730A3"
              activeBar={<Rectangle fill="pink" stroke="blue" />}
            />
            <Bar
              dataKey="uv"
              fill="#FF0000"
              activeBar={<Rectangle fill="gold" stroke="purple" />}
            />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </>
  );
};

export default HomeChart;
