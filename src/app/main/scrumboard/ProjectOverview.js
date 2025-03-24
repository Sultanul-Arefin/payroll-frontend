import {
  Button,
  Card,
  Divider,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BeatLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function ProjectOverview({ id }) {
  const { t } = useTranslation();
  const [overviews, setOverviews] = useState([]);
  const token = localStorage.getItem("accessToken");
  const [editable, setEditable] = useState("");
  const [taskOverViews, setTaskOverViews] = useState([]);
  const [totalTask, setTotalTask] = useState("");
  const [projectDetails, setProjectDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  //update overview data
  const [employees, setEmployees] = useState([]);
  const [manager, setManager] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  //get employee data
  useEffect(() => {
    let url = `${process.env.REACT_APP_API_ROOT}/user?is_activated=1`;
    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setEmployees(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //get overviews
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/project-overview/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setProjectDetails(jsonData.data.project);
        setManager(jsonData.data?.project?.project_manager?.id);
        setEditable(jsonData.data.if_editable);
        setOverviews(jsonData.data.project_data);
        setTaskOverViews(jsonData.data.task_overview);
        setTotalTask(jsonData.data.total_task);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, [updateLoading]);

  //handle update overviewdetails
  const handleUpdate = () => {
    const payload = {
      _method: "PATCH",
      project_title: title !== "" ? title : projectDetails?.project_title,
      project_description:
        desc !== "" ? desc : projectDetails?.project_description,
      project_manager:
        manager !== "" ? manager : projectDetails?.project_manager.id,
    };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/projects/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setUpdateLoading(true);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <Card className="p-8 min-w-[350px] h-[80vh] overflow-y-auto scroll-smooth">
      {loading ? (
        <div className="flex justify-center items-center min-h-full">
          <BeatLoader
            color="#3730A3"
            size={20}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      ) : (
        <>
          <div className="flex justify-between">
            <p className="text-xl font-semibold">{t("ProjectOverview")}</p>
          </div>
          <Divider className="my-8" />
          {editable === true && (
            <>
              <div className="flex flex-col gap-8">
                <label>{t("Project title")}</label>
                <input
                  className="p-8 border-2 outline-none rounded w-full"
                  defaultValue={projectDetails?.project_title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <label>{t("ProjectDescription")}</label>
                <textarea
                  className="p-8 border-2 outline-none rounded w-full"
                  defaultValue={projectDetails?.project_description}
                  onChange={(e) => setDesc(e.target.value)}
                />
                <label>{t("ProjectManager")}</label>
                <select
                  value={manager}
                  className="p-8 border-2 outline-none rounded w-full"
                  onChange={(e) => setManager(e.target.value)}
                >
                  {employees?.map((e, i) => (
                    <option value={e?.id} key={i}>
                      {e?.name}
                    </option>
                  ))}
                </select>

                <Button
                  disabled={manager === "" || updateLoading}
                  onClick={handleUpdate}
                  className="rounded-3xl bg-navy text-white hover:bg-blue-800"
                  size="medium"
                  variant="contained"
                >
                  {t("Update")}
                </Button>
              </div>
              <Divider className="my-8" />
            </>
          )}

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
            <div className="flex justify-between">
              <p className="text-xl font-semibold">{t("TaskOverview")}</p>
              {/* <p className="text-xl font-semibold">
                {overviews[0]?.task_count}/{totalTask}
              </p> */}
            </div>
            <ul className="mt-16 grid grid-cols-2 gap-5">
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
            <div className="flex flex-col gap-8 overflow-y-scroll scroll whitespace-nowrap scroll-smooth">
              {taskOverViews.map((a, i) => (
                <div key={i} className="shadow rounded p-12">
                  <p className="font-semibold break-words w-full overflow-hidden text-ellipsis">
                    {a?.title}
                  </p>
                  <p className="mt-8 px-8 py-4 bg-gray-200 w-fit">
                    {a?.end_date}
                  </p>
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
        </>
      )}
    </Card>
  );
}
