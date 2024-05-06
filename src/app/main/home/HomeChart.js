import { Paper } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  XAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  YAxis,
  CartesianGrid,
  Legend,
  Bar,
  Rectangle,
} from "recharts";

const HomeChart = ({chartData}) => {
  const { t } = useTranslation();

  // const data = [
  //   { name: "Jan", Staff_Cost: 3000, Gross_Pay: 5500 },
  //   { name: "Feb", Staff_Cost: 2500, Gross_Pay: 6000 },
  //   { name: "Mar", Staff_Cost: 4000, Gross_Pay: 4500 },
  //   { name: "Apr", Staff_Cost: 2500, Gross_Pay: 7000 },
  //   { name: "May", Staff_Cost: 3000, Gross_Pay: 4000 },
  //   { name: "Jun", Staff_Cost: 4500, Gross_Pay: 6000 },
  //   { name: "Jul", Staff_Cost: 5500, Gross_Pay: 6500 },
  //   { name: "Aug", Staff_Cost: 2500, Gross_Pay: 6700 },
  //   { name: "Sep", Staff_Cost: 4500, Gross_Pay: 7000 },
  //   { name: "Oct", Staff_Cost: 1500, Gross_Pay: 8000 },
  //   { name: "Nov", Staff_Cost: 2000, Gross_Pay: 9000 },
  //   { name: "Dec", Staff_Cost: 2500, Gross_Pay: 3000 },
  // ];

  

  return (
    <Paper className="pt-16 flex justify-center items-center w-full h-[32rem] lg:h-[40rem] mt-24 rounded-[5px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          width={500}
          height={300}
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month_name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="total_staff_cost"
            fill="#3730A3"
            activeBar={<Rectangle fill="pink" stroke="blue" />}
          />
          <Bar
            dataKey="total_gross_pay"
            fill="#FF0000"
            activeBar={<Rectangle fill="gold" stroke="purple" />}
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default HomeChart;
