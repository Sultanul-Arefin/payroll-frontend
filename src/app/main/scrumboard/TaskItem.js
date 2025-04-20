import React, { useState } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import {
  Card,
  TextField,
  Button,
  Popover,
  MenuItem,
  Modal,
  Box,
  FormControl,
  InputLabel,
  Select,
  AvatarGroup,
  Avatar,
} from "@mui/material";
import { toast } from "react-toastify";
import TaskDetailsModal from "./TaskDetailsModal";
import { Draggable, Droppable } from "react-beautiful-dnd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CommentIcon from "@mui/icons-material/Comment";
import ChangeCircleIcon from "@mui/icons-material/ChangeCircle";
import { Delete, DeleteOutline } from "@mui/icons-material";

export default function TaskItem({ d, i, id, refetch, data }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  //task details modal
  const [taskDetails, setTaskDetails] = useState({});
  //task area controllar
  const [addTaskTitle, setAddTaskTitle] = useState({
    target_id: null,
    status: false,
  });
  const [updatedColumnName, setUpdatedColumnName] = useState("");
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
    setAnchorEl(null);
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

    fetch(`${process.env.REACT_APP_API_ROOT}/task`, requestOptions)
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
  //rename task list
  const handleRenameTask = () => {
    const formData = new FormData();
    formData.append("project_column_name", updatedColumnName);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-project-column/${d.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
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

  // change column
  const [columnId, setColumnId] = useState("");
  const [targetColumnId, setTargetColumnId] = useState("");
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 2,
    borderRadius: 2,
  };
  const [openChangePosition, setOpenChangePosition] = React.useState(false);
  const handleOpenChangePosition = (id) => {
    setOpenChangePosition(true);
    setColumnId(id);
    setAnchorEl(null);
  };
  const handleCloseChangePosition = () => setOpenChangePosition(false);

  //handle change column
  const handleChangeColumn = () => {
    const formData = new FormData();
    formData.append("current_column_id", columnId);
    formData.append("target_column_id", targetColumnId);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/change-column-index`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          refetch();
          handleCloseChangePosition();
          toast.success(jsonResponse.message);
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

  //handle delete column
  const handleDeleteColumn = (id) => {
    const requestOptions = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/delete-project-column/${id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          refetch();
          // handleCloseChangePosition();
          toast.success(jsonResponse.message);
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

  //handle delete task
  const handleDeleteTask = (id) => {
    const requestOptions = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/remove-task/${id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          refetch();
          // handleCloseChangePosition();
          toast.success(jsonResponse.message);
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
    <Card key={i} className="min-w-[350px] h-[80vh] bg-gray-50 flex flex-col">
      <Droppable droppableId={`${d.id}`}>
        {(droppableProvided) => (
          <section
            ref={droppableProvided.innerRef}
            {...droppableProvided.droppableProps}
            className="flex flex-col h-full"
          >
            {/* Column Header */}
            <div className="flex justify-between items-center p-8 font-semibold bg-gray-200">
              <div>
                {addColumnTitle.status && addColumnTitle.target_id == d.id ? (
                  <div className="flex items-center justify-between bg-white rounded">
                    <input
                      defaultValue={d.column}
                      onChange={(e) => setUpdatedColumnName(e.target.value)}
                      className="w-3/4 p-8 rounded focus:outline-none text-black"
                    />
                    <div className="w-1/4 flex gap-2 justify-end">
                      <button
                        className="bg-red-600 rounded-full text-white"
                        color="error"
                        onClick={() => setAddColumnTitle(false)}
                      >
                        <CloseIcon />
                      </button>
                      <button
                        className="bg-navy rounded-full text-white"
                        onClick={handleRenameTask}
                      >
                        <CheckIcon />
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="p-4">{d.column}</p>
                )}
              </div>
              {d.is_editable === true && (
                <>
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
                    <MenuItem
                      onClick={() => handleColumnArea(d.id)}
                      className="p-8 flex items-center gap-4"
                    >
                      <EditIcon className="text-gray-500" />
                      <p>{t("RenameList")}</p>
                    </MenuItem>
                    <MenuItem
                      onClick={() => handleOpenChangePosition(d.id)}
                      className="p-8 flex items-center gap-4"
                    >
                      <ChangeCircleIcon className="text-gray-500" />
                      <p>{t("ChangePosition")}</p>
                    </MenuItem>
                    <MenuItem
                      onClick={() => handleDeleteColumn(d.id)}
                      className="p-8 flex items-center gap-4"
                    >
                      <DeleteOutline className="text-gray-500" />
                      <p>{t("Delete")}</p>
                    </MenuItem>
                  </Popover>
                </>
              )}
            </div>

            {/* Task Cards - Scrollable Content */}
            <div className="flex-grow overflow-y-auto p-8">
              {d.tasks.length > 0 && (
                <div>
                  {d.tasks.map((task, i) => (
                    <Draggable
                      key={task.id}
                      draggableId={`${task.id}`}
                      index={i}
                    >
                      {(draggableProvided) => (
                        <Card
                          className="p-8 mt-8 flex flex-col gap-8"
                          ref={draggableProvided.innerRef}
                          {...draggableProvided.draggableProps}
                          {...draggableProvided.dragHandleProps}
                        >
                          <div className="flex justify-between">
                            <p className="p-8 bg-gray-200 rounded w-fit">
                              #{task.id}
                            </p>
                            <p className="p-8 bg-navy text-white rounded w-fit">
                              {task.status === 0 && t("Backlog")}
                              {task.status === 1 && t("Completed")}
                              {task.status === 2 && t("InProgress")}
                              {task.status === 3 && t("Cancelled")}
                            </p>
                          </div>

                          {task.users.length > 0 && (
                            <div className="flex items-center my-16">
                              <AvatarGroup max={4}>
                                {task.users.map((member, index) => (
                                  <Avatar
                                    key={index}
                                    alt="member"
                                    src={member.image}
                                  />
                                ))}
                              </AvatarGroup>
                            </div>
                          )}

                          <p className="font-semibold break-words w-full overflow-hidden text-ellipsis">
                            {t("Title")}: {task.task_title}
                          </p>
                          <p>
                            {t("EndTime")}: {task.end_date_time}
                          </p>
                          <div className="flex gap-8 items-center">
                            <p>
                              <AccessTimeIcon className="text-red-500 mr-4" />
                              {task.estimation_hour} {t("Hours")}
                            </p>
                            <p>
                              <CommentIcon className="text-navy mr-4" />
                              {task.total_comments} {t("Comments")}
                            </p>
                          </div>
                          <div className="mt-8 flex gap-2">
                            <Button
                              className="flex flex-1 gap-2 text-gray-600"
                              variant="contained"
                              size="small"
                              onClick={() => handleDialogueOpen(task)}
                            >
                              <VisibilityIcon />
                              {t("Details")}
                            </Button>
                            {d.is_editable === true && (
                              <button
                                onClick={() => handleDeleteTask(task.id)}
                                className="bg-red-100 text-red p-8 rounded-full"
                              >
                                <Delete />
                              </button>
                            )}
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
            </div>

            {/* Add Task Form - Fixed at the Bottom */}
            <div className="p-8">
              {addTaskTitle.status && addTaskTitle.target_id == d.id ? (
                <form
                  className="mt-8 p-8 shadow-xl rounded-xl w-full"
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
                      {t("Add")}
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
                  className="mt-8 w-full flex text-gray-400 bg-white border"
                >
                  <AddCircleOutlineIcon className="mr-8" />
                  <span>{t("Add Task")}</span>
                </Button>
              )}
            </div>
          </section>
        )}
      </Droppable>

      {/* Modal for Column Position */}
      <Modal
        open={openChangePosition}
        onClose={handleCloseChangePosition}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <p className="text-xl font-semibold mb-12">
            {t("ChangeColumnPosition")}
          </p>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">
              {t("SelectPosition")}
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={targetColumnId}
              label={t("SelectPosition")}
              onChange={(e) => setTargetColumnId(e.target.value)}
            >
              {data?.data
                ?.filter((d) => d.id !== columnId)
                .map((d) => (
                  <MenuItem key={d?.id} value={d?.id}>
                    {d?.column}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
          <div className="mt-12 flex gap-4">
            <Button
              onClick={handleChangeColumn}
              variant="contained"
              color="secondary"
            >
              {t("Save")}
            </Button>
            <Button
              onClick={handleCloseChangePosition}
              variant="contained"
              color="error"
            >
              {t("Close")}
            </Button>
          </div>
        </Box>
      </Modal>
    </Card>
  );
}
