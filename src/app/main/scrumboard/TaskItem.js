import React, { useState } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AttachmentIcon from "@mui/icons-material/Attachment";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import { Card, TextField, Button, Popover, MenuItem } from "@mui/material"
import { toast } from "react-toastify";
import TaskDetailsModal from "./TaskDetailsModal";
import { Draggable, Droppable } from "react-beautiful-dnd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function TaskItem({ d, i, id, refetch }) {
  const {t} = useTranslation();
  const navigate = useNavigate();
  //task details modal
  const [taskDetails, setTaskDetails] = useState({});
  //task area controllar
  const [addTaskTitle, setAddTaskTitle] = useState({
    target_id: null,
    status: false,
  });
  const handleAddTaskArea = (target_id) => {
    setAddTaskTitle({
      ...addTaskTitle,
      target_id: target_id,
      status: true,
    });
  };
  //task area controllar
  const [addColumnTitle, setAddColumnTitle] = useState({
    target_id: null,
    status: false,
  });
  const handleColumnArea = (target_id) => {
    setAddColumnTitle({
      ...addColumnTitle,
      target_id: target_id,
      status: true,
    });
  };
  //basic popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const popid = open ? "simple-popover" : undefined;
  //open dialogue
  const [openDialogue, setDialogueOpen] = React.useState(false);
  const handleDialogueOpen = (t) => {
    setDialogueOpen(true);
    setTaskDetails(t);
  };
  const handleDialogueClose = () => {
    setDialogueOpen(false);
    setTaskDetails("");
  };
  //add task
  const handleAddTask = (e, column_id) => {
    e.preventDefault();
    const project_id = id;
    const project_associated_column_id = column_id;
    const task_title = e.target.task_title.value;

    const postData = { project_id, project_associated_column_id, task_title };

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/task`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          refetch();
          setAddTaskTitle({
            status: false,
          });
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
  const columnColors = ["violet", "blue", "green", "red", "orange"];
  return (
    <Card key={i} className="h-fit bg-gray-50 min-w-[300px]">
      <Droppable droppableId={`${d.id}`}>
        {(droppableProvided, droppableSnapshot) => (
          <section
            ref={droppableProvided.innerRef}
            {...droppableProvided.droppableProps}
          >
            <div
              className="flex justify-between items-center p-8 font-semibold text-white"
              style={{ backgroundColor: columnColors[i % columnColors.length] }}
            >
              <div>
                {addColumnTitle.status && addColumnTitle.target_id == d.id ? (
                  <div className="mix-w-[300px] flex items-center justify-between bg-white rounded-lg">
                    <input
                      defaultValue={d.column}
                      className="w-3/4 p-4 rounded-lg focus:outline-none text-black"
                    />
                    <div className="w-1/4 flex gap-2 justify-end mr-2">
                      <button
                        className="bg-red-600 rounded-full"
                        color="error"
                        onClick={() => setAddColumnTitle(false)}
                      >
                        <CloseIcon />
                      </button>
                      <button
                        className="bg-navy rounded-full"
                        onClick={() => setAddColumnTitle(false)}
                      >
                        <CheckIcon />
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="p-4">{d.column}</p>
                )}
              </div>
              <MoreVertIcon
                aria-describedby={popid}
                onClick={handleClick}
                className="cursor-pointer"
              />
              <Popover
                id={popid}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
              >
                <MenuItem className="p-8">
                  <p onClick={() => handleColumnArea(d.id)}>
                    <EditIcon className="mr-5 text-gray-500" />
                    {t("RenameList")}
                  </p>
                </MenuItem>
              </Popover>
            </div>
            {d.tasks.length > 0 && (
              <div className="p-8">
                {d.tasks.map((t, i) => (
                  <Draggable key={t.id} draggableId={`${t.id}`} index={i}>
                    {(draggableProvided, draggableSnapshot) => (
                      <Card
                        className="p-8 mt-8"
                        ref={draggableProvided.innerRef}
                        {...draggableProvided.draggableProps}
                        {...draggableProvided.dragHandleProps}
                      >
                        <p>{t.task_title}</p>
                        <div className="flex gap-2 mt-8">
                          <VisibilityIcon
                            className="text-gray-400 cursor-pointer"
                            onClick={() => handleDialogueOpen(t)}
                          />
                          <AttachmentIcon className="text-gray-400 cursor-pointer" />
                        </div>
                        <TaskDetailsModal
                          taskDetails={taskDetails}
                          openDialogue={openDialogue}
                          handleDialogueClose={handleDialogueClose}
                          refetch={refetch}
                        />
                      </Card>
                    )}
                  </Draggable>
                ))}
              </div>
            )}
            {droppableProvided.placeholder}
            <div className="p-8">
              {addTaskTitle.status && addTaskTitle.target_id == d.id ? (
                <form
                  className="mt-16"
                  onSubmit={(e) => handleAddTask(e, d.id)}
                >
                  <TextField
                    label={t("TaskTitle")}
                    name="task_title"
                    required
                    className="relative"
                    fullWidth
                  />
                  <div className="flex gap-2">
                    <Button
                      color="secondary"
                      variant="contained"
                      className="mt-8"
                      size="small"
                      type="submit"
                    >
                      {t('Add')}
                    </Button>
                    <Button
                      color="error"
                      variant="contained"
                      className="mt-8"
                      onClick={() => setAddTaskTitle(false)}
                      size="small"
                    >
                      <CloseIcon />
                    </Button>
                  </div>
                </form>
              ) : (
                <Button
                  onClick={() => handleAddTaskArea(d.id)}
                  className="mt-8 w-full flex text-gray-400"
                >
                  <AddCircleOutlineIcon className="mr-8" />
                  <span>
                    {t("AddAnotherTask")}
                  </span>
                </Button>
              )}
            </div>
          </section>
        )}
      </Droppable>
    </Card>
  );
}
