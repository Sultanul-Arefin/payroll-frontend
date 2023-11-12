import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { XAxis, Tooltip, ResponsiveContainer, BarChart, YAxis, CartesianGrid, Legend, Bar, Rectangle } from "recharts";

const HomeChart = () => {
  const { t } = useTranslation();
  const [chartData, setChartData] = useState([]);

  const data = [
    { name: "Jan", Staff_Cost: 3000, Gross_Pay: 5500 },
    { name: "Feb", Staff_Cost: 2500, Gross_Pay: 6000 },
    { name: "Mar", Staff_Cost: 4000, Gross_Pay: 4500 },
    { name: "Apr", Staff_Cost: 2500, Gross_Pay: 7000 },
    { name: "May", Staff_Cost: 3000, Gross_Pay: 4000 },
    { name: "Jun", Staff_Cost: 4500, Gross_Pay: 6000 },
    { name: "Jul", Staff_Cost: 5500, Gross_Pay: 6500 },
    { name: "Aug", Staff_Cost: 2500, Gross_Pay: 6700 },
    { name: "Sep", Staff_Cost: 4500, Gross_Pay: 7000 },
    { name: "Oct", Staff_Cost: 1500, Gross_Pay: 8000 },
    { name: "Nov", Staff_Cost: 2000, Gross_Pay: 9000 },
    { name: "Dec", Staff_Cost: 2500, Gross_Pay: 3000 },
  ];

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

  
  return (
    <>
      <p className="font-semibold text-[24px] my-[40px]">{t("HomeMounthly")}</p>
      <div className="flex justify-center items-center w-full h-[32rem] lg:h-[40rem]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            width={500}
            height={300}
            data={data}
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
              dataKey="Staff_Cost"
              fill="#3730A3"
              activeBar={<Rectangle fill="pink" stroke="blue" />}
            />
            <Bar
              dataKey="Gross_Pay"
              fill="#FF0000"
              activeBar={<Rectangle fill="gold" stroke="purple" />}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default HomeChart;
