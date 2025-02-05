import { Button, Paper } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Loader from "src/components/Loader";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { AuthContext } from "src/app/context/AuthProvider";
import { Link } from "react-router-dom";

export default function HomeCompanyOverview() {
  const { t } = useTranslation();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const accessToken = localStorage.getItem("accessToken");
  const [loading, setLoading] = useState(false);
  const [employessCount, setEmployessCount] = useState({});
  const [departmentsCount, setDepartmentsCount] = useState({});
  const [paidSalary, setPaidSalary] = useState({});
  const [staffCost, setStaffCost] = useState({});
  const { videos } = useContext(AuthContext);
  // get employees count
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/dashboard/total/employee`,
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
          `${process.env.REACT_APP_API_ROOT}/dashboard/total/department`,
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
  // get paid salary
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/dashboard/total-paid-salary`,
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
          setPaidSalary(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  // get staff cost
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/dashboard/total-staff-cost`,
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
          setStaffCost(jsonData.data);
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
          <div className="flex justify-between">
            <p className="font-semibold text-[24px]">{t("HomeCompany")}</p>
            {(userInfo.user_role === "ADMIN" || userInfo.user_role === "MANAGER") && (
              <>
                {videos !== null && (
                  <Button
                    target="_blank"
                    component={Link}
                    to={videos[6]?.video_link}
                  >
                    <YouTubeIcon color="error" />
                  </Button>
                )}
              </>
            )}

            {userInfo.user_role === "DEPARTMENT_MANAGER" && (
              <>
                {videos !== null && (
                  <Button
                    target="_blank"
                    component={Link}
                    to={videos[7]?.video_link}
                  >
                    <YouTubeIcon color="error" />
                  </Button>
                )}
              </>
            )}
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-24 mt-24">
            <Paper className="p-16 rounded-[5px] flex justify-between">
              <div>
                <p className="text-[36px] font-bold text-navy">
                  {employessCount?.count}
                </p>
                <p className="text-[16px] font-semibold">
                  {t("HomeEmployees")}
                </p>
              </div>

              <img
                width="50"
                height="50"
                src="https://img.icons8.com/ios/50/conference-call--v1.png"
                alt="conference-call--v1"
              />
            </Paper>
            <Paper className="p-16 rounded-[5px] flex justify-between">
              <div>
                <p className="text-[36px] font-bold text-navy">
                  {departmentsCount?.count}
                </p>
                <p className="text-[16px] font-semibold">
                  {t("HomeDepartments")}
                </p>
              </div>

              <img
                width="64"
                height="64"
                src="https://img.icons8.com/dotty/80/department.png"
                alt="department"
              />
            </Paper>
            <Paper className="p-16 rounded-[5px] flex justify-between">
              <div>
                <p className="text-[36px] font-bold text-navy">
                  {paidSalary?.total_paid_salary}
                </p>
                <p className="text-[16px] font-semibold">
                  {t("TotalPaidSalary")}
                </p>
              </div>

              <img
                width="64"
                height="64"
                src="https://img.icons8.com/dotty/64/money-transfer.png"
                alt="money-transfer"
              />
            </Paper>
            <Paper className="p-16 rounded-[5px] flex justify-between">
              <div>
                <p className="text-[36px] font-bold text-navy">
                  {staffCost?.total_staff_cost}
                </p>
                <p className="text-[16px] font-semibold">
                  {t("TotalStaffCost")}
                </p>
              </div>

              <img
                width="64"
                height="64"
                src="https://img.icons8.com/ios/64/cost.png"
                alt="cost"
              />
            </Paper>
          </div>
        </div>
      )}
    </>
  );
}
