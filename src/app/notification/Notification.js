import { Button, Divider, FormControl, InputLabel, MenuItem, Paper, Select } from "@mui/material";
import React, { useState } from "react";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import Loader from "src/components/Loader";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function Notification() {
  const accessToken = localStorage.getItem("accessToken");
  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");

  //manage dialoge
  const [open, setOpen] = React.useState(false);
  const [dialoge, setDialoge] = React.useState({});

  const handleClickOpen = (item) => {
    setOpen(true);
    setDialoge(item);
    if (item.read_at == null || item.read_at == "") {
      fetch(`${process.env.REACT_APP_API_ROOT}/notifications/${item?.id}/mark/read`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      })
        .then((res) => res.json())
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
        });
    }
  };

  const handleClose = () => {
    setOpen(false);
    setDialoge({});
  };

  //get all notifications
  const { isLoading, isError, data, refetch } = useQuery(
    ["allnotifications"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/notifications`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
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

  //mark all notifiation as read
  const maskAsRead = () => {
    fetch(`${process.env.REACT_APP_API_ROOT}/notifications/mark/read`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    })
      .then((res) => res.json())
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
      });
  };

  return (
    <Paper className="p-24 m-24">
      <div className="flex justify-between">
        <h4 className="font-semibold">All Notifications</h4>
        <Button
          onClick={maskAsRead}
          className="bg-navy hover:bg-white hover:text-navy text-white !px-8 border border-navy duration-300 ease-linear"
          size="small"
        >
          Mark All Raed
        </Button>
      </div>
      <div className="mt-16 grid gap-8 ">
        {data?.data?.map((item, i) => (
          <div
            onClick={() => handleClickOpen(item)}
            key={i}
            className="cursor-pointer relative flex gap-12 items-center border hover:shadow-xl duration-300 ease-linear rounded p-12 bg-white"
          >
            <div>
              <NotificationsActiveIcon className="text-navy" />
            </div>
            <div>
              <p className="text-sm font-semibold p-4 bg-blue w-fit text-white rounded-xl">
                {item?.data?.type}
              </p>
              <p className="font-semibold my-4">{item?.data?.title}</p>
              <div className="flex items-center gap-4">
                <p className="text-sm">{item?.data?.action_by?.name}</p>
                <div className="h-12 w-2 bg-navy"></div>
                <p className="text-sm">{item?.data?.action_at}</p>
              </div>
            </div>
            {item?.read_at === null && (
              <div className="absolute -top-4 -right-4 h-12 w-12 bg-navy rounded-full"></div>
            )}
          </div>
        ))}
      </div>
      <div
        style={{ marginTop: "20px" }}
        className="flex justify-center gap-5 items-center"
      >
        <Button
          disabled={!paginationMeta.prev_cursor}
          onClick={() => handlePrevPage(paginationMeta.prev_cursor)}
          variant="contained"
          className="bg-navy text-white hover:text-blue"
        >
          Prev
        </Button>
        {/* <span style={{ margin: "0 10px" }}>
              Page {currentPage} of{" "}
              {Math.ceil(categoreiersDetailsData.length / perPage)}
            </span> */}
        <Button
          disabled={!paginationMeta.next_cursor}
          onClick={() => handleNextPage(paginationMeta.next_cursor)}
          variant="contained"
          className="bg-navy text-white hover:text-blue"
        >
          Next
        </Button>
        <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
          <InputLabel id="demo-simple-select-label">Per Page</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={perPage}
            label="Per Page"
            onChange={(e) => setPerPage(e.target.value)}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
          </Select>
        </FormControl>
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth={true}
        maxWidth={"md"}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <div>
            <p className="text-xl font-semibold">{dialoge?.data?.title}</p>
            <div className="flex items-center gap-4 my-8">
              <p className="text-sm">{dialoge?.data?.action_by?.name}</p>
              <div className="h-12 w-2 bg-navy"></div>
              <p className="text-sm">{dialoge?.data?.action_at}</p>
            </div>
            <p className="font-semibold">Description:</p>{" "}
            <div
              dangerouslySetInnerHTML={{ __html: dialoge?.data?.description }}
            />
            <div className="my-8 h-2 bg-navy w-full" />
            <p className="font-semibold">Action By:</p>
            <p>
              <span className="font-semibold"> Name: </span>{" "}
              {dialoge?.data?.action_by?.name}
            </p>
            <p>
              <span className="font-semibold">Email: </span>{" "}
              {dialoge?.data?.action_by?.email}
            </p>
            {dialoge?.data?.action_by?.phone && (
              <p>
                <span className="font-semibold">Phone: </span>{" "}
                {dialoge?.data?.action_by?.phone}
              </p>
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            variant="contained"
            size="small"
            color="error"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
