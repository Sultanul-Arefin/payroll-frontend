import {
  Autocomplete,
  Avatar,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Button,
  ListItem,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import CloseIcon from "@mui/icons-material/Close";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LabelIcon from "@mui/icons-material/Label";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import AttachmentIcon from "@mui/icons-material/Attachment";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function TaskDetailsModal({
  taskDetails,
  openDialogue,
  handleDialogueClose,
  refetch,
}) {
  const [selectedIDs, setSelectedIDs] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState(taskDetails.users || []);
  const navigate = useNavigate();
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
        const response = await fetch("https://tellpe.com/api/v1/user", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        const jsonData = await response.json();
        setMembers(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  const labels = [
    {
      name: "Design",
    },
    {
      name: "Develope",
    },
    {
      name: "Marketting",
    },
    {
      name: "SEO",
    },
  ];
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
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `https://tellpe.com/api/v1/update-task/${taskDetails.id}`,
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
  return (
    <React.Fragment>
      <Dialog
        fullWidth={true}
        maxWidth={"md"}
        open={openDialogue}
        onClose={handleDialogueClose}
      >
        <DialogContent className="flex justify-between gap-8">
          <form
            className="flex flex-1 flex-col gap-16"
            onSubmit={handleUpdateTask}
          >
            <Typography className="font-bold text-16 mx-8">
              {taskDetails.task_title} Details
            </Typography>
            <TextField
              name="task_title"
              label="Title"
              defaultValue={taskDetails.task_title}
              fullWidth
            />
            <TextField
              name="task_description"
              label="Description"
              defaultValue={taskDetails.task_description}
              multiline
              rows={4}
              fullWidth
            />
            <div className="flex items-center">
              <FuseSvgIcon size={20}>heroicons-outline:tag</FuseSvgIcon>
              <Typography className="font-semibold text-16 mx-8">
                Labels
              </Typography>
            </div>
            <Autocomplete
              multiple
              options={labels}
              getOptionLabel={(label) => label.name}
              filterSelectedOptions
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Labels"
                  placeholder="Select Labels"
                />
              )}
            />
            <div className="flex items-center">
              <FuseSvgIcon size={20}>heroicons-outline:users</FuseSvgIcon>
              <Typography className="font-semibold text-16 mx-8">
                Members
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
                  label="Select Members"
                  placeholder="Select Members"
                />
              )}
            />
            <div className="flex items-center">
              <FuseSvgIcon size={20}>heroicons-outline:clock</FuseSvgIcon>
              <Typography className="font-semibold text-16 mx-8">
                Project Time
              </Typography>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="w-full">
                <p className="mb-4">Enter Start date</p>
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
                <p className="mb-4">Enter End date</p>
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
                <p className="mb-4">Estimated Time</p>
                <TextField
                  type="number"
                  name="estimation_hour"
                  defaultValue={taskDetails.estimation_hour}
                  fullWidth
                  placeholder="Ex: Write in hour"
                />
              </div>
            </div>
            <Button variant="contained" color="secondary" type="submit">
              Update
            </Button>
            <div>
              <div className="flex items-center">
                <FuseSvgIcon size={20}>heroicons-outline:chat-alt</FuseSvgIcon>
                <Typography className="font-semibold text-16 mx-8">
                  Comment
                </Typography>
              </div>
              <div className="flex gap-2 mt-16">
                <Avatar
                  className="w-32 h-32 mx-8"
                  alt="user_avatar"
                  src={
                    "https://images.theconversation.com/files/304864/original/file-20191203-67028-qfiw3k.jpeg?ixlib=rb-1.1.0&rect=638%2C2%2C795%2C745&q=20&auto=format&w=320&fit=clip&dpr=2&usm=12&cs=strip"
                  }
                />
                <div className="flex flex-col items-start flex-1">
                  <TextField
                    className="flex flex-1"
                    fullWidth
                    row={3}
                    variant="outlined"
                    label="Add comment"
                    placeholder="Write a comment..."
                  />

                  <Button
                    className="mt-16"
                    variant="contained"
                    color="secondary"
                    size="small"
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center">
                <FuseSvgIcon size={20}>
                  heroicons-outline:clipboard-list
                </FuseSvgIcon>
                <Typography className="font-semibold text-16 mx-8">
                  Activity
                </Typography>
              </div>
              <ListItem dense className="flex flex-1 gap-8 px-0 mt-16">
                <Avatar
                  alt={"user_name"}
                  src={
                    "https://images.theconversation.com/files/304864/original/file-20191203-67028-qfiw3k.jpeg?ixlib=rb-1.1.0&rect=638%2C2%2C795%2C745&q=20&auto=format&w=320&fit=clip&dpr=2&usm=12&cs=strip"
                  }
                  className="w-32 h-32"
                />
                <div className="border p-8 w-full">
                  <Typography>User Name</Typography>
                  <Typography>User Comments</Typography>
                  {/* <Typography className="text-12" color="text.secondary">
              {formatDistanceToNow(fromUnixTime(props.item.time), { addSuffix: true })}
            </Typography> */}
                </div>
              </ListItem>
            </div>
          </form>
          <div className="flex flex-col h-fit gap-8 rounded-xl p-16 bg-gray-100 text-gray-500">
            <CloseIcon
              onClick={handleDialogueClose}
              className="cursor-pointer"
            />
            <CalendarMonthIcon />
            <LabelIcon />
            <GroupAddIcon />
            <AttachmentIcon />
            <MoreHorizIcon />
          </div>
        </DialogContent>
        <DialogActions>
          {/* <Button color="error" variant="contained">Close</Button> */}
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
