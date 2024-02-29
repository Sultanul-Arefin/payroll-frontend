import { Button, Card, Divider, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import TaskItem from "./TaskItem";
import { DragDropContext } from "react-beautiful-dnd";
import { useTranslation } from "react-i18next";
import ProjectOverview from "./ProjectOverview";

export default function TaskList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [addColumn, setAddColumn] = useState(false);
  const token = localStorage.getItem("accessToken");

  const [overviews, setOverviews] = useState([]);
  const [taskOverViews, setTaskOverViews] = useState([]);
  const [totalTask, setTotalTask] = useState("");

  //get overviews
  useEffect(() => {
    const fetchData = async () => {
      // setLoading(true);
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/project-overview/${id}`,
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
        setOverviews(jsonData.data.project_data);
        setTaskOverViews(jsonData.data.task_overview);
        setTotalTask(jsonData.data.total_task)
      } catch (error) {
        console.error(error);
      }
      // setLoading(false);
    };

    fetchData();
  }, []);

  //get tasks information
  const { isLoading, isError, data, refetch } = useQuery(
    ["tasks"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/task/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    if (response.status === 401) {
      navigate("/sign-in");
    }
    return response.json();
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return console.error(isError.message);
  }
  //add column
  const handleAddColumn = (e) => {
    e.preventDefault();
    const project_id = id;
    const project_column_name = e.target.project_column_name.value;
    const postData = { project_id, project_column_name };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/project-column`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          refetch();
          setAddColumn(false);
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
  //drag and drop function
  const onDragEnd = (result) => {
    const { destination, source } = result;

    // If user tries to drop in unknown destination or same position, return
    if (
      !destination ||
      (destination.droppableId === source.droppableId &&
        destination.index === source.index)
    ) {
      return;
    }
    // ID of the source column
    const sourceColumnId = source.droppableId;
    // ID of the destination column
    const destinationColumnId = destination.droppableId;
    // ID of the dragged task item
    const draggedTaskId = result.draggableId;

    // Create a payload object with the task item ID and destination column ID
    const payload = {
      task_id: draggedTaskId,
      updated_column_id: destinationColumnId,
    };

    // Send a POST request to your API with the payload
    fetch("https://tellpe.com/api/v1/change-task-column", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.status === "success") {
          toast.success(data.message);
          refetch();
        } else if (data.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="p-24 h-full">
        {isLoading ? (
          <Loader />
        ) : (
          <section className="flex gap-8">
            <ProjectOverview overviews={overviews} taskOverViews={taskOverViews} totalTask={totalTask} />

            <div className="relative min-h-[80vh] flex gap-8 overflow-x-scroll scroll whitespace-nowrap scroll-smooth">
              {/* dynamic task item  */}
              {data.data.map((d, i) => (
                <TaskItem
                  d={d}
                  i={i}
                  key={i}
                  id={id}
                  refetch={refetch}
                  data={data}
                />
              ))}
              {/* add new task item  */}
              {addColumn ? (
                <Card className="p-16 h-fit min-w-[250px]">
                  <form onSubmit={handleAddColumn}>
                    <TextField
                      label={t("ColumnName")}
                      name="project_column_name"
                    />
                    <div className="flex gap-2">
                      <Button
                        color="secondary"
                        variant="contained"
                        className="mt-8"
                        size="small"
                        type="submit"
                      >
                        {t("Add")}
                      </Button>
                      <Button
                        color="error"
                        variant="contained"
                        className="mt-8"
                        onClick={() => setAddColumn(false)}
                        size="small"
                      >
                        <CloseIcon />
                      </Button>
                    </div>
                  </form>
                </Card>
              ) : (
                <Button
                  variant="contained"
                  onClick={() => setAddColumn(true)}
                  className="min-w-[250px]"
                >
                  <AddCircleOutlineIcon className="mr-8" />
                  <span>{t("AddAnotherColumn")}</span>
                </Button>
              )}
            </div>
          </section>
        )}
      </div>
    </DragDropContext>
  );
}
