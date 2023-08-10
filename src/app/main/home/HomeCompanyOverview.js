import { Paper } from "@mui/material";
import React, { useEffect, useState } from "react";
import Loader from "src/components/Loader";

export default function HomeCompanyOverview() {
  const accessToken = localStorage.getItem("accessToken");
  const [loading, setLoading] = useState(false);
  const [employessCount, setEmployessCount] = useState({});
  const [departmentsCount, setDepartmentsCount] = useState({});
  // get employees count
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://tellpe.com/api/v1/dashboard/total/employee",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setEmployessCount(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  // get departments count
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://tellpe.com/api/v1/dashboard/total/department",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setDepartmentsCount(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <p className="font-semibold text-[24px]">Company Overview</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-24 mt-24">
            <Paper className="p-12 text-center">
              <p className="text-[16px] text-gray-500">Total Employee</p>
              <p className="text-[64px] font-bold text-navy">
                {employessCount?.count}
              </p>
              <p className="text-[14px] font-semibold">Employees</p>
            </Paper>
            <Paper className="p-12 text-center">
              <p className="text-[16px] text-gray-500">Total Departments</p>
              <p className="text-[64px] font-bold text-navy">
                {departmentsCount?.count}
              </p>
              <p className="text-[14px] font-semibold">Departments</p>
            </Paper>
            <Paper className="p-12 text-center">
              <p className="text-[16px] text-gray-500">Attendance Request</p>
              <p className="text-[64px] font-bold text-navy">16</p>
              <p className="text-[14px] font-semibold">Requests</p>
            </Paper>
            <Paper className="p-12 text-center">
              <p className="text-[16px] text-gray-500">Leave Request</p>
              <p className="text-[64px] font-bold text-navy">16</p>
              <p className="text-[14px] font-semibold">Requests</p>
            </Paper>
          </div>
        </div>
      )}
    </>
  );
}
