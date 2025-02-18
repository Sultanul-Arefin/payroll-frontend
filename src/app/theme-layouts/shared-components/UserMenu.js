import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { selectUser } from "app/store/userSlice";
import { toast } from "react-toastify";
import { AuthContext } from "src/app/context/AuthProvider";
import { useTranslation } from "react-i18next";

function UserMenu(props) {
  const user = useSelector(selectUser);
  const {t} = useTranslation();
  const [userMenu, setUserMenu] = useState(null);

  const [userImage, setUserImage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user-information`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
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
        // localStorage.setItem("packageId", jsonData?.data?.packageId);
        // localStorage.setItem("role", jsonData?.data?.role);
        setUserImage(jsonData?.data?.user_image);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const userMenuClick = (event) => {
    setUserMenu(event.currentTarget);
  };

  const userMenuClose = () => {
    setUserMenu(null);
  };

  const navigate = useNavigate();

  const { signedUser } = useContext(AuthContext);
  //logout user
  const handleLogOut = () => {
    const token = localStorage.getItem("accessToken");
    fetch(`${process.env.REACT_APP_API_ROOT}/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ Token: token }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          localStorage.clear();
          // Clear the cache
          caches.keys().then((names) => {
            for (let name of names) caches.delete(name);
          });
          navigate("/sign-in");
          toast.error(data.message);
        } else if (data.status === "error") {
          toast.error(data.message);
        }
      })
      .catch((e) => console.error(e));
  };

  return (
    <>
      <Button
        className="min-h-40 min-w-40 px-0 md:px-16 py-0 md:py-6"
        onClick={userMenuClick}
        color="inherit"
      >
        <div className="hidden md:flex flex-col mx-4 items-end">
          <Typography component="span" className="font-semibold flex">
            {signedUser?.user_name}
          </Typography>
          <Typography
            className="text-11 font-medium capitalize"
            color="text.secondary"
          >
            {signedUser?.user_role}
          </Typography>
        </div>
        <Avatar className="md:mx-4" alt="user photo" src={userImage} />
      </Button>

      <Popover
        open={Boolean(userMenu)}
        anchorEl={userMenu}
        onClose={userMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        classes={{
          paper: "py-8",
        }}
      >
        {!user.role || user.role.length === 0 ? (
          <>
            <MenuItem component={Link} to="/profile" role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:user </FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("MyProfile")} />
            </MenuItem>
            <MenuItem component={Link} to="/support_ticket" role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:chat-alt </FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("SupportTicket")} />
            </MenuItem>
            <MenuItem component={Link} to="/help_center" role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:question-mark-circle</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("HelpCenter")} />
            </MenuItem>
            <MenuItem component={Link} to="change_password" role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:lock-open </FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("ChangePassword")} />
            </MenuItem>
            <MenuItem onClick={handleLogOut} role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:logout</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("SignOut")} />
            </MenuItem>
          </>
        ) : (
          <>
            <MenuItem
              component={Link}
              to="/apps/profile"
              onClick={userMenuClose}
              role="button"
            >
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:user-circle</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("MyProfile")} />
            </MenuItem>
            <MenuItem
              component={Link}
              to="/apps/mailbox"
              onClick={userMenuClose}
              role="button"
            >
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:mail-open</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary="Inbox" />
            </MenuItem>
            <MenuItem
              component={NavLink}
              to="/sign-out"
              onClick={() => {
                userMenuClose();
              }}
            >
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:logout</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("SignOut")} />
            </MenuItem>
          </>
        )}
      </Popover>
    </>
  );
}

export default UserMenu;
