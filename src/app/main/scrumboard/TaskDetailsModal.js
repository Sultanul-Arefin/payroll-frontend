import {
  Autocomplete,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Button,
  ListItem,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import CloseIcon from "@mui/icons-material/Close";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import TextsmsIcon from "@mui/icons-material/Textsms";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FitbitIcon from "@mui/icons-material/Fitbit";
import AttachmentIcon from "@mui/icons-material/Attachment";
import { Delete } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import VisibilityIcon from '@mui/icons-material/Visibility';

export default function TaskDetailsModal({
  taskDetails,
  openDialogue,
  handleDialogueClose,
  refetch,
}) {
  const{t}=useTranslation();
  const [attachment, setAttachment] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [selectedIDs, setSelectedIDs] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState(taskDetails.users || []);
  const navigate = useNavigate();
  const [comment, setComment] = useState("");
  
  //handle assigned members to projects
  const handleSelect = (event, values) => {
    const selectedIDs = values.map((value) => value.id);
    setSelectedIDs(selectedIDs);
    setSelectedUsers(values);
  };
  useEffect(() => {
    setSelectedUsers(taskDetails.users || []);
  }, [taskDetails.users]);
  //get employee data
  const [members, setMembers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch(`${process.env.REACT_APP_API_ROOT}/user`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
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
        setMembers(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //handle update task
  const handleUpdateTask = (e) => {
    e.preventDefault();
    const form = e.target;
    const task_title = form.task_title.value;
    const task_description = form.task_description.value;
    const start_date_time = form.start_date_time.value;
    const end_date_time = form.end_date_time.value;
    const estimation_hour = form.estimation_hour.value;
    const assigned_employees = selectedIDs;
    const postData = {
      task_title,
      task_description,
      start_date_time,
      end_date_time,
      assigned_employees,
      estimation_hour,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-task/${taskDetails.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleDialogueClose();
          window.location.reload();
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
  //add comments
  const addComment = () => {
    const formdata = new FormData();
    formdata.append("comments", comment);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/add-comment/${taskDetails.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleDialogueClose();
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
  //add attachment
  const addAttachment = () => {
    const formdata = new FormData();
    formdata.append("files", attachment);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/upload-task/${taskDetails.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleDialogueClose();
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
  //get attachment
  const fetchData = async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/task-file/${taskDetails.id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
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
      setAttachments(jsonData.data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    if (taskDetails.id) {
      fetchData();
    }
  }, [taskDetails.id]);
  //add attachment
  const deleteAttachment = (id) => {
    const formdata = new FormData();
    formdata.append("_method", "DELETE");
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formdata,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/delete-file/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleDialogueClose();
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
  //manage status change
  const stausArray = [
    {
      value: 0,
      name: t("Backlog"),
    },
    {
      value: 1,
      name: t("Completed"),
    },
    {
      value: 2,
      name: t("InProgress"),
    },
    {
      value: 3,
      name: t("Cancelled"),
    },
  ];
  //status management
  const [status, setStatus] = useState("");
  const handleStatusChange = (e) => {
    setStatus(e.target.value);
  };
  useEffect(() => {
    if (status !== "") {
      updateStatus();
    }
  }, [status]);
  //update status
  const updateStatus = () => {
    const formdata = new FormData();
    formdata.append("status", status);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-task-status/${taskDetails.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleDialogueClose();
          window.location.reload();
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

  const [percentage, setPercentage] = useState("");
  const handlePercentageStatusChange = (e) => {
    setPercentage(e.target.value);
  };
  useEffect(() => {
    if (percentage !== "") {
      updatePercentage();
    }
  }, [percentage]);

  //update status
  const updatePercentage = () => {
    const formdata = new FormData();
    formdata.append("percentage", percentage);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formdata,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-task-percentage/${taskDetails.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          handleDialogueClose();
          window.location.reload();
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

  //percentages value
  const percentages = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  return (
    <React.Fragment>
      <Dialog
        fullWidth={true}
        maxWidth={"md"}
        open={openDialogue}
        onClose={handleDialogueClose}
      >
        <DialogContent className="flex justify-between gap-8">
          {/* form data  */}
          <div className="flex-1">
            <form
              className="flex flex-1 flex-col gap-16"
              onSubmit={handleUpdateTask}
            >
              <div className="flex justify-between items-center">
                <Typography className="font-semibold text-xl mx-8">
                  {taskDetails.task_title} {t("Details")}
                </Typography>
                <div className="flex items-center gap-6">
                  <p className="flex font-semibold gap-2 items-center">
                    <FitbitIcon className="text-navy" />
                    {t("Status")}
                  </p>
                  <FormControl fullWidth>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      onChange={handleStatusChange}
                      defaultValue={taskDetails.status}
                    >
                      {stausArray.map((sa, i) => (
                        <MenuItem key={i} value={sa.value}>
                          {sa.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="flex items-center gap-6">
                  <p className="flex font-semibold gap-2 items-center">
                    {t("Percentage")}
                  </p>
                  <FormControl fullWidth>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      onChange={handlePercentageStatusChange}
                      defaultValue={taskDetails.percentage}
                    >
                      {percentages.map((p, i) => (
                        <MenuItem key={i} value={p}>
                          {p}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </div>
              </div>
              <TextField
                name="task_title"
                label={t("Title")}
                defaultValue={taskDetails.task_title}
                fullWidth
              />
              <TextField
                name="task_description"
                label={t("Description")}
                defaultValue={taskDetails.task_description}
                multiline
                rows={4}
                fullWidth
              />
              <div className="flex items-center">
                <FuseSvgIcon size={20}>heroicons-outline:users</FuseSvgIcon>
                <Typography className="font-semibold text-16 mx-8">
                  {t("Members")}
                </Typography>
              </div>
              <Autocomplete
                multiple
                onChange={handleSelect}
                options={members}
                value={selectedUsers}
                getOptionLabel={(member) => member.name}
                filterSelectedOptions
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("SelectMembers")}
                    placeholder={t("SelectMembers")}
                  />
                )}
              />
              <div className="flex items-center">
                <FuseSvgIcon size={20}>heroicons-outline:clock</FuseSvgIcon>
                <Typography className="font-semibold text-16 mx-8">
                  {t("ProjectTime")}
                </Typography>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="w-full">
                  <p className="mb-4">{t("EnterStartDate")}</p>
                  <TextField
                    type="date"
                    inputProps={{
                      inputMode: "numeric",
                      pattern: "\\d{4}-\\d{2}-\\d{2}",
                    }}
                    name="start_date_time"
                    defaultValue={taskDetails.start_date_time}
                    fullWidth
                  />
                </div>
                <div className="w-full">
                  <p className="mb-4">{t("EnterEndDate")}</p>
                  <TextField
                    type="date"
                    name="end_date_time"
                    inputProps={{
                      inputMode: "numeric",
                      pattern: "\\d{4}-\\d{2}-\\d{2}",
                    }}
                    defaultValue={taskDetails.end_date_time}
                    fullWidth
                  />
                </div>
                <div className="w-full">
                  <p className="mb-4">{t("EstimatedTime(Hour)")}</p>
                  <TextField
                    type="text"
                    name="estimation_hour"
                    defaultValue={taskDetails.estimation_hour}
                    fullWidth
                    placeholder={t("ExWriteInHour")}
                  />
                </div>
              </div>
              <Button
                variant="contained"
                color="secondary"
                type="submit"
                size="small"
                className="w-fit"
              >
                {t("Update")}
              </Button>
            </form>
            {/* add file  */}
            <div className="flex flex-col gap-8 my-16">
              <div className="flex items-center">
                <AttachmentIcon />
                <Typography className="font-semibold text-16 mx-8">
                  {t("AddAttachment")}
                </Typography>
              </div>
              <div>
                <input
                  onChange={(e) => setAttachment(e.target.files[0])}
                  type="file"
                  className="px-16 py-12 border border-black rounded w-full"
                />
              </div>

              <Button
                variant="contained"
                color="secondary"
                type="submit"
                size="small"
                onClick={addAttachment}
                className="w-fit"
                disabled={attachment === ""}
              >
                {t("Upload")}
              </Button>
              {attachments?.length > 0 && (
                <div>
                  <Typography className="font-semibold text-16 mx-8">
                    {t("Attachments")}
                  </Typography>
                  <div className="mt-8 flex flex-wrap gap-4">
                    {attachments?.map((a, i) => (
                      <div key={i} className="relative group">
                        <img
                          src={a?.url}
                          className="h-[150px] w-[150px] rounded shadow"
                        />
                        <div className="absolute top-0 left-0 bg-black/80 hidden group-hover:flex justify-center items-center gap-8 w-full h-full rounded ease-linear duration-300">
                          
                          <Link
                          target="_blank"
                          className="!bg-none !no-underline"
                          to={a?.url}>
                           <VisibilityIcon className="text-white" />
                          </Link>
                          <button
                            onClick={() => deleteAttachment(a?.id)}
                            className="text-red"
                          >
                            <Delete />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* add comment  */}
            <div>
              <div className="flex items-center">
                <FuseSvgIcon size={20}>heroicons-outline:chat-alt</FuseSvgIcon>
                <Typography className="font-semibold text-16 mx-8">
                  {t("Comment")}
                </Typography>
              </div>
              <div className="flex flex-col items-start flex-1 mt-16">
                <TextField
                  className="flex flex-1"
                  fullWidth
                  onChange={(e) => setComment(e.target.value)}
                  row={3}
                  variant="outlined"
                  label={t("AddComment")}
                />

                <Button
                  disabled={comment === ""}
                  className="mt-16"
                  variant="contained"
                  color="secondary"
                  size="small"
                  onClick={addComment}
                >
                  {t("Comment")}
                </Button>
              </div>
              <div className="flex items-center">
                <FuseSvgIcon size={20}>
                  heroicons-outline:clipboard-list
                </FuseSvgIcon>
                <Typography className="font-semibold text-16 mx-8">
                {t("Activity")} 
                </Typography>
              </div>
              {taskDetails.task_comment?.map((tc, i) => (
                <ListItem key={i} dense className="mt-16">
                  <div className="border p-8 w-full">
                    <Typography className="flex gap-4 items-center">
                      <TextsmsIcon className="text-gray-500" /> {tc?.comment}
                    </Typography>
                    <Typography className="flex gap-4 items-center">
                      <AccountCircleIcon className="text-gray-500" />{" "}
                      {tc?.comment_by}
                    </Typography>
                  </div>
                </ListItem>
              ))}
            </div>
          </div>
          <div className="flex flex-col h-fit gap-8 rounded-xl p-8 bg-gray-100 text-gray-500">
            <CloseIcon
              onClick={handleDialogueClose}
              className="cursor-pointer"
            />
          </div>
        </DialogContent>
        <DialogActions></DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
