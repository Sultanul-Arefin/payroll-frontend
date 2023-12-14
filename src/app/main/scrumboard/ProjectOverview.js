import { Card, Divider } from "@mui/material";
import React, { useState } from "react";

export default function ProjectOverview({
  overviews,
  taskOverViews,
  totalTask,
}) {
  return (
    <div>
      <Card className="p-16 min-w-[350px]">
        <div className="flex justify-between">
          <p className="text-xl font-semibold">Project Overview</p>
          <p className="text-xl font-semibold">
            {overviews[0]?.task_count}/{totalTask}
          </p>
        </div>
        <Divider className="my-8" />
        <div className="flex flex-col gap-8">
          {overviews.map((ov, i) => (
            <div key={i}>
              <div className="flex justify-between">
                <p>{ov?.column}</p>
                <p>{ov?.percentage} %</p>
              </div>
              <div className="h-12 w-full bg-gray-300 rounded relative mt-8">
                <div
                  className={`h-12 rounded absolute`}
                  style={{
                    width: `${ov.percentage}%`,
                    backgroundColor: `${ov.color}`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <p className="text-xl font-semibold">Task Overview</p>

          <ul className="mt-16 grid grid-cols-2">
            {overviews.map((ov, i) => (
              <li key={i} className="flex gap-2 items-center">
                <div
                  className={`h-16 w-16 rounded-full`}
                  style={{
                    backgroundColor: `${ov.color}`,
                  }}
                ></div>
                <p>{ov?.column}</p>
              </li>
            ))}
          </ul>

          <Divider className="mt-16 mb-8" />
          <div className="h-[60vh] flex flex-col gap-8 overflow-y-scroll scroll whitespace-nowrap scroll-smooth">
            {taskOverViews.map((a, i) => (
              <div key={i} className="shadow rounded p-12">
                <div className="flex justify-between">
                  <p>{a?.title}</p>
                  <p>{a?.end_date}</p>
                </div>
                <div className="h-12 w-full bg-gray-300 rounded relative mt-8">
                  <div
                    className={`h-12 rounded absolute`}
                    style={{
                      width: `${a.percentage}%`,
                      backgroundColor: `${a.color}`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
