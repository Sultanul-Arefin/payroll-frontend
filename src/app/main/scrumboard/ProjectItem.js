import * as React from "react";
import { Box } from "@mui/system";
import Divider from "@mui/material/Divider";
import AssignmentIcon from "@mui/icons-material/Assignment";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import _ from "@lodash";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Avatar, AvatarGroup, Button, Popover } from "@mui/material";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

function ProjectItem({ board, setStatus }) {
  const{t}=useTranslation();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  //handle update status
  const handleUpdateStatus = (statusId) => {
    const formData = new FormData();
    formData.append("status", statusId);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/update-status/${board.id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setAnchorEl(null);
          setStatus(statusId);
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
    <Card className="w-full h-full p-24 hover:shadow-lg">
      <div className="flex justify-between items-center w-full">
        <Box
          sx={{
            backgroundColor: "secondary.light",
            color: "secondary.dark",
          }}
          className="flex items-center justify-center p-16 rounded-full"
        >
          <AssignmentIcon></AssignmentIcon>
        </Box>

        {board.is_editable && (
          <div>
            <button aria-describedby={id} onClick={handleClick}>
              <MoreVertIcon />
            </button>
            <Popover
              id={id}
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
            >
              <div className="flex flex-col gap-4">
                {board?.status === "processing" && (
                  <>
                    <Button onClick={() => handleUpdateStatus(1)}>
                      {t("Completegd")}
                    </Button>
                    <Button onClick={() => handleUpdateStatus(0)}>
                      {t("Cancelled")}
                    </Button>
                  </>
                )}
                {board?.status === "completed" && (
                  <>
                    <Button onClick={() => handleUpdateStatus(2)}>
                      {t("Processing")}
                    </Button>
                    <Button onClick={() => handleUpdateStatus(0)}>
                      {t("Cancelled")}
                    </Button>
                  </>
                )}
                {board?.status === "cancelled" && (
                  <>
                    <Button onClick={() => handleUpdateStatus(2)}>
                      {t("Processing")}
                    </Button>
                    <Button onClick={() => handleUpdateStatus(1)}>
                      {t("Completed")}
                    </Button>
                  </>
                )}
              </div>
            </Popover>
          </div>
        )}
      </div>
      <Link
        to={`/tasklist/${board.id}`}
        role="button"
        className="mt-16 flex flex-col justify-end w-full"
      >
        <Typography className="mt-10 text-lg font-medium leading-5">
          {board.project_title}
        </Typography>

        <Divider className="w-48 my-10 h-2" />

        <div className="flex flex-col gap-8">
          {board?.project_data?.map((ov, i) => (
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

        <Divider className="w-48 my-10 h-2" />

        {Boolean(board.assigned_employees) && (
          <>
            <div className="flex items-center mt-10 -space-x-6">
              <AvatarGroup max={4}>
                {board.assigned_employees.map((member, index) => (
                  <Avatar key={index} alt="member" src={member.user_image} />
                ))}
              </AvatarGroup>
            </div>
          </>
        )}

        <div className="flex items-center mt-24 text-md font-md">
          <Typography color="text.secondary">{t("Edited")}:</Typography>
          <Typography className="mx-4 truncate">{board.last_update}</Typography>
        </div>
      </Link>
    </Card>
  );
}

export default ProjectItem;
