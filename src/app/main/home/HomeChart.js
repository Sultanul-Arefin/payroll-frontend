import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", Staff_Cost: 10000, Gross_Pay: 20000 },
  { name: "Feb", Staff_Cost: 15000, Gross_Pay: 22000 },
  { name: "Mar", Staff_Cost: 12000, Gross_Pay: 21000 },
  { name: "Apr", Staff_Cost: 18000, Gross_Pay: 23000 },
  { name: "May", Staff_Cost: 13000, Gross_Pay: 24000 },
  { name: "Jun", Staff_Cost: 16000, Gross_Pay: 25000 },
  //   { name: "Jul", Staff_Cost: 160, Gross_Pay: 250 },
  //   { name: "Aug", Staff_Cost: 160, Gross_Pay: 250 },
  //   { name: "Sep", Staff_Cost: 160, Gross_Pay: 250 },
  //   { name: "Oct", Staff_Cost: 160, Gross_Pay: 250 },
  //   { name: "Nov", Staff_Cost: 160, Gross_Pay: 250 },
  //   { name: "Dec", Staff_Cost: 160, Gross_Pay: 250 },
];

const HomeChart = () => {
  return (
    <div className="flex justify-center items-center w-full h-screen">
      {/* <ResponsiveContainer width="100%"> */}
        <BarChart width={800} height={400} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Bar yAxisId="left" dataKey="Staff_Cost" fill="#3730A3" />
          <Bar yAxisId="right" dataKey="Gross_Pay" fill="#FF0000" />
        </BarChart>
      {/* </ResponsiveContainer> */}
    </div>
  );
};

export default HomeChart;
