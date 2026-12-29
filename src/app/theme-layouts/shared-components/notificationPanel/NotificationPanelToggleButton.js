import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import { useDispatch } from "react-redux";
import withReducer from "app/store/withReducer";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import reducer from "./store";
import { toggleNotificationPanel } from "./store/stateSlice";
import { useQuery } from "@tanstack/react-query";
import NoticePopup from '../../../main/notice/NoticePopup';

function NotificationPanelToggleButton(props) {
  // const notifications = useSelector(selectNotifications);

  const dispatch = useDispatch();

  const { isError, data } = useQuery(["notifications"], fetchGetData);
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/notifications/un-read`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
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

  if (isError) {
    return console.error(isError.message);
  }


  // return (
  //   <div className="relative">
  //     <IconButton
  //       className="w-40 h-40"
  //       onClick={(ev) => dispatch(toggleNotificationPanel())}
  //       size="large"
  //     >
  //       <Badge color="secondary">{props.children}</Badge>
  //     </IconButton>
  //     {data?.data?.notifications_count > 0 && (
  //       <div className="absolute -top-4 -right-4 h-20 w-20 bg-navy text-white flex justify-center items-center rounded-full">
  //         <p>
  //           {data?.data?.notifications_count > 9
  //             ? "9+"
  //             : data?.data?.notifications_count}
  //         </p>
  //       </div>
  //     )}
  //   </div>
  // );

    return (
    <div className="relative">
      <IconButton
        className="w-40 h-40"
        onClick={(ev) => dispatch(toggleNotificationPanel())}
        size="large"
      >
        <Badge color="secondary">{props.children}</Badge>
      </IconButton>
      {data?.data?.notifications_count > 0 && (
        <div className="absolute -top-4 -right-4 h-20 w-20 bg-navy text-white flex justify-center items-center rounded-full">
          <p>
            {data?.data?.notifications_count > 9
              ? "9+"
              : data?.data?.notifications_count}
          </p>
        </div>
      )}
      <NoticePopup />
    </div>
  );
}

NotificationPanelToggleButton.defaultProps = {
  children: <FuseSvgIcon>heroicons-outline:bell</FuseSvgIcon>,
};

export default withReducer(
  "notificationPanel",
  reducer
)(NotificationPanelToggleButton);
