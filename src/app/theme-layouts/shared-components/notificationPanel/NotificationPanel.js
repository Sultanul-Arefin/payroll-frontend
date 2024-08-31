import * as React from "react";
import FuseScrollbars from "@fuse/core/FuseScrollbars";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import Typography from "@mui/material/Typography";
import withReducer from "app/store/withReducer";
import { useSnackbar } from "notistack";
import { memo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import NotificationTemplate from "app/theme-layouts/shared-components/notificationPanel/NotificationTemplate";
import NotificationModel from "./model/NotificationModel";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Button, CircularProgress } from "@mui/material";

import {
  addNotification,
  dismissAll,
  dismissItem,
  getNotifications,
} from "./store/dataSlice";
import reducer from "./store";
import {
  closeNotificationPanel,
  selectNotificationPanelState,
  toggleNotificationPanel,
} from "./store/stateSlice";
import { useQuery } from "@tanstack/react-query";
import Loader from "src/components/Loader";
import { toast } from "react-toastify";

const StyledSwipeableDrawer = styled(SwipeableDrawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    backgroundColor: theme.palette.background.default,
    width: 320,
  },
}));

function NotificationPanel(props) {
  const location = useLocation();
  const dispatch = useDispatch();
  const accessToken = localStorage.getItem("accessToken");
  const state = useSelector(selectNotificationPanelState);

  //manage dialog
  const [open, setOpen] = React.useState(false);
  const [dialoge, setDialoge] = React.useState({});

  const handleClose = () => {
    setOpen(false);
    setDialoge({});
  };

  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

  useEffect(() => {
    dispatch(getNotifications());
  }, [dispatch]);

  useEffect(() => {
    if (state) {
      dispatch(closeNotificationPanel());
    }
  }, [location, dispatch]);

  function handleXClose() {
    dispatch(closeNotificationPanel());
  }

  function handleDismiss(id) {
    dispatch(dismissItem(id));
  }
  function handleDismissAll() {
    dispatch(dismissAll());
  }

  function demoNotification() {
    const item = NotificationModel({ title: "Great Job! this is awesome." });

    enqueueSnackbar(item.title, {
      key: item.id,
      // autoHideDuration: 3000,
      content: () => (
        <NotificationTemplate
          item={item}
          onClose={() => {
            closeSnackbar(item.id);
          }}
        />
      ),
    });

    dispatch(addNotification(item));
  }

  const { isLoading, isError, data, refetch } = useQuery(
    ["notifications"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/notifications/un-read`,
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

  // if (isLoading) {
  //   return <CircularProgress />;
  // }

  if (isError) {
    return console.error(isError.message);
  }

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

  return (
    <StyledSwipeableDrawer
      open={state}
      anchor="right"
      onOpen={(ev) => {}}
      onClose={(ev) => dispatch(toggleNotificationPanel())}
      disableSwipeToOpen
    >
      <div className="flex justify-between items-center p-16">
        <Typography className="font-semibold text-xl leading-none">
          Notifications
        </Typography>
        <IconButton
          className="m-4 absolute top-0 right-0 z-999"
          onClick={handleXClose}
          size="medium"
        >
          <FuseSvgIcon color="action">heroicons-outline:x</FuseSvgIcon>
        </IconButton>
      </div>

      {data?.data?.notifications?.length > 0 ? (
        <FuseScrollbars className="p-16">
          <div className="flex flex-col">
            {data?.data?.notifications?.map((item, i) => (
              <div
                key={i}
                onClick={() => handleClickOpen(item)}
                className="relative cursor-pointer mb-16 flex gap-6 items-center shadow hover:shadow-xl rounded p-12 bg-white duration-300 ease-linear"
              >
                <div>
                  <NotificationsActiveIcon className="text-navy" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{item?.data?.title}</p>
                  <div className="my-4 h-2 bg-navy w-full" />
                  <div
                    className="text-sm"
                    dangerouslySetInnerHTML={{
                      __html: item?.data?.description,
                    }}
                  />
                </div>
                {item?.read_at === null && (
                  <div className="absolute -top-4 -right-4 h-12 w-12 bg-navy rounded-full"></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center py-16 no-underline">
            <Link
              to="/all_notification"
              className="px-8 py-4 bg-navy !text-white !no-underline font-semibold rounded-full"
            >
              Show All
            </Link>
          </div>
        </FuseScrollbars>
      ) : (
        <>
          <div className="flex flex-1 items-center justify-center p-16">
            <Typography className="text-24 text-center" color="text.secondary">
              There are no notifications for now.
            </Typography>
          </div>
          <div className="flex items-center justify-center py-16 no-underline">
            <Link
              to="/all_notification"
              className="px-8 py-4 bg-navy !text-white !no-underline font-semibold rounded-full"
            >
              Show All
            </Link>
          </div>
        </>
      )}

      <Dialog
        open={open}
        onClose={handleClose}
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
            <p>
              <span className="font-semibold">Description:</span>{" "}
              {dialoge?.data?.description}
            </p>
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
    </StyledSwipeableDrawer>
  );
}

export default withReducer(
  "notificationPanel",
  reducer
)(memo(NotificationPanel));
