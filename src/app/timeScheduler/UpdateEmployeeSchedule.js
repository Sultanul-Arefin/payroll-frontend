import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function UpdateEmployeeSchedule() {
  const { id } = useParams();
  const accessToken = localStorage.getItem("accessToken");
  const [getLoading, setGetLoading] = useState(false);
  const [schedules, setSchedules] = useState([]);
  console.log(schedules);
  
  const employeeScheduleUrl = `${process.env.REACT_APP_API_ROOT}/employee_schedule/${1}`;
  useEffect(() => {
      const fetachSchedules = async () => {
        setGetLoading(true);
        try {
          const response = await fetch(employeeScheduleUrl, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
            },
          });
  
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
  
          const jsonData = await response.json();
          setSchedules(jsonData?.data);
        } catch (error) {
          console.error("Failed to fetch employees:", error);
        } finally {
          setGetLoading(false);
        }
      };
  
      fetachSchedules();
    }, [accessToken, employeeScheduleUrl]);
  return <div className="p-24">Update Employee Schedule: {id}</div>;
}
