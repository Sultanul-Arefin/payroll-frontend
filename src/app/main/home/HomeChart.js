import { Paper } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import { XAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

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

const HomeChart = () => {
  const { t } = useTranslation();
  return (
    <>
      <p className="font-semibold text-[24px] my-16">{t('HomeMounthly')}</p>
      <Paper className="flex justify-center items-center w-full h-[32rem] lg:h-[64rem]">
        <ResponsiveContainer width="100%" height="100%">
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
        </ResponsiveContainer>
      </Paper>
    </>
  );
};

export default HomeChart;
