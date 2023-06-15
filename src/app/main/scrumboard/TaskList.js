import { Button, Card, TextField } from "@mui/material";
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import PostHeader from "src/helpers/PostHeader";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { id } = useParams();
  const [addColumn, setAddColumn] = useState(false);
  //get tasks information
  const { isLoading, isError, data, error, refetch } = useQuery(
    ["tasks"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/task/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return toast.error(error.message);
  }
  //add column
  const handleAddColumn = (e) => {
    e.preventDefault();
    const project_id = id;
    const project_column_name = e.target.project_column_name.value;
    const postData = { project_id, project_column_name };
    const requestOptions = {
      method: "POST",
      headers: PostHeader,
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
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="p-24 h-full">
      {isLoading ? (
        <Loader />
      ) : (
        <div className="relative h-full flex gap-8 overflow-x-scroll scroll whitespace-nowrap scroll-smooth">
          {data.data.map((d, i) => (
            <TaskItem d={d} i={i} key={i} id={id} refetch={refetch} />
          ))}
          {addColumn ? (
            <Card className="p-16 h-fit">
              <form onSubmit={handleAddColumn}>
                <TextField label="Column Name" name="project_column_name" />
                <div className="flex gap-2">
                  <Button
                    color="secondary"
                    variant="contained"
                    className="mt-8"
                    size="small"
                    type="submit"
                  >
                    Add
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
              <span>Add another column</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
