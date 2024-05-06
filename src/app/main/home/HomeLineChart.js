import { Paper } from "@mui/material";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function HomeLineChart({chartData}) {
  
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

  const CustomizedLabel = (props) => {
    const { x, y, stroke, value } = props;

    return (
      <text x={x} y={y} dy={-4} fill={stroke} fontSize={10} textAnchor="middle">
        {value}
      </text>
    );
  };

  const CustomizedAxisTick = (props) => {
    const { x, y, payload } = props;

    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={16}
          textAnchor="end"
          fill="#666"
          transform="rotate(-35)"
        >
          {payload.value}
        </text>
      </g>
    );
  };

  return (
    <Paper className="pt-16 flex justify-center items-center w-full h-[32rem] lg:h-[40rem] mt-24 rounded-[5px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          width={500}
          height={300}
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month_name" height={60} tick={<CustomizedAxisTick />} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="total_staff_cost"
            stroke="#3730A3"
            label={<CustomizedLabel />}
          />
          <Line
            type="monotone"
            dataKey="total_gross_pay"
            stroke="#FF0000"
            label={<CustomizedLabel />}
          />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
}
