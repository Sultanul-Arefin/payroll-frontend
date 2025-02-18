import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Paper,
  Popover,
  Select,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import Loader from "src/components/Loader";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { useTranslation } from "react-i18next";
import { AuthContext } from "src/app/context/AuthProvider";

export default function ViewStaff() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loader, setLoader] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [staffs, setStaffs] = useState([]);
  const [roles, setRoles] = useState([]);
  const [userId, setUserId] = useState("");
  const token = localStorage.getItem("accessToken");
  const [updatePassword, setUpdatePassword] = useState("");
  const [role, setRole] = useState("");
  const [adminAccess, setAdminAccess] = useState(false);
  const { videos } = useContext(AuthContext);

  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");

  //manage dialogue
  const [openDialog, setOpenDialog] = React.useState(false);
  const [openRoleDialog, setOpenRoleDialog] = React.useState(false);
  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event, d) => {
    setRole(d.role_id);
    setAnchorEl(event.currentTarget);
    setUserId(d.id);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  //get staffs
  useEffect(() => {
    let url = `${process.env.REACT_APP_API_ROOT}/user?is_staff_panel_given=1&rows=${perPage}&cursor=${cursor}`;
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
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
        setStaffs(jsonData.data);
        setPaginationMeta(jsonData?.meta);
        setPerPage(jsonData?.meta?.per_page);
        setLoader(false);
      } catch (error) {
        console.error(error);
        setLoader(false);
      }
    };

    fetchData();
  }, [updateLoading, adminAccess, currentPage, perPage]);

  // Handle previous and next page navigation
  const handlePrevPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage - 1);
    setCursor(cursor);
  };

  const handleNextPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage + 1);
    setCursor(cursor);
  };

  //get roles
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/roles`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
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
        setRoles(jsonData.data);
        setLoader(false);
      } catch (error) {
        console.error(error);
        setLoader(false);
      }
    };

    fetchData();
  }, []);

  //handle update password
  const handleUpdatePassword = () => {
    const payload = { password: updatePassword, _method: "PATCH" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-password/${userId}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setUpdateLoading(true);
          setOpenDialog(false);
          setAnchorEl(null);
          setUserId("");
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

  //handle update role
  const handleUpdateRole = () => {
    const payload = { role_id: role, _method: "PATCH" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/update-role/${userId}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setUpdateLoading(true);
          setOpenRoleDialog(false);
          setAnchorEl(null);
          setUserId("");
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
    <div className="p-24">
      <div className="flex gap-8 items-center">
        <Typography variant="h6">{t("StaffPanel")}</Typography>
        {videos !== null && (
            <Button
              target="_blank"
              component={Link}
              to={videos[6]?.video_link}
            >
              <YouTubeIcon color="error" />
            </Button>
          )}
      </div>
      {loader ? (
        <Loader />
      ) : (
        <>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white"> {t("Name")} </TableCell>
                  <TableCell className="text-white"> {t("Role")} </TableCell>
                  <TableCell className="text-white"> {t("Email")} </TableCell>
                  <TableCell className="text-white"> {t("Action")} </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {staffs?.map((d) => (
                  <TableRow key={d.id} className="border-b-2">
                    <TableCell component="th" scope="row">
                      {d.name}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      {d.role}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      {d.email}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      <MoreVertIcon
                        aria-describedby={id}
                        variant="contained"
                        onClick={(e) => handleClick(e, d)}
                        className="cursor-pointer"
                      />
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
                        <div className="flex flex-col gap-5 p-5">
                          <Button
                            onClick={() => setOpenDialog(true)}
                            variant="contained"
                            size="small"
                            className="bg-navy text-white hover:text-navy"
                          >
                            {t("UpdatePassword")}
                          </Button>
                          <Button
                            onClick={() => setOpenRoleDialog(true)}
                            variant="contained"
                            size="small"
                            className="bg-orange-500 text-white hover:text-orange"
                          >
                            {t("UpdateRole")}
                          </Button>
                        </div>
                      </Popover>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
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
              {t("Prev")}
            </Button>
            <Button
              disabled={!paginationMeta.next_cursor}
              onClick={() => handleNextPage(paginationMeta.next_cursor)}
              variant="contained"
              className="bg-navy text-white hover:text-blue"
            >
             {t("Next")}
            </Button>
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-simple-select-label">{t("PerPage")}</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={perPage}
                label={t("PerPage")}
                onChange={(e) => setPerPage(e.target.value)}
              >
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={15}>15</MenuItem>
              </Select>
            </FormControl>
          </div>
        </>
      )}
      {/* Update Staff Password */}
      <React.Fragment>
        <Dialog
          open={openDialog}
          // onClose={openDialog}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          fullWidth={true}
          maxWidth={"xs"}
        >
          <DialogTitle id="alert-dialog-title">{t("UpdatePassword")}</DialogTitle>
          <DialogContent>
            <TextField
              type="password"
              onChange={(e) => setUpdatePassword(e.target.value)}
              placeholder={t("EnterNewPassword")}
              fullWidth
            />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setOpenDialog(false)}
              size="sm"
              className="bg-red-500 text-white rounded-full hover:text-red-500"
            >
              {t("Cancel")}
            </Button>
            <Button
              onClick={handleUpdatePassword}
              variant="contained"
              size="sm"
              className="bg-navy text-white rounded-full hover:text-navy"
              disabled={updateLoading}
            >
              {t("Update")}
            </Button>
          </DialogActions>
        </Dialog>
      </React.Fragment>
      {/* Update Staff Role */}
      <React.Fragment>
        <Dialog
          open={openRoleDialog}
          // onClose={openRoleDialog}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          fullWidth={true}
          maxWidth={"xs"}
        >
          <DialogTitle id="alert-dialog-title">{t("UpdateRole")}</DialogTitle>
          <DialogContent>
            <div className="py-5 flex flex-col gap-5">
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">
                {t("UpdateRole")}
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={role}
                  label={t("UpdateRole")}
                  onChange={(e) => setRole(e.target.value)}
                >
                  {roles?.map((r, i) => (
                    <MenuItem value={r?.id} key={i}>
                      {r?.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setOpenRoleDialog(false)}
              size="sm"
              className="bg-red-500 text-white rounded-full hover:text-red-500"
            >
              {t("Cancel")} 
            </Button>
            <Button
              onClick={handleUpdateRole}
              variant="contained"
              size="sm"
              className="bg-navy text-white rounded-full hover:text-navy"
              disabled={updateLoading}
            >
             {t("Update")} 
            </Button>
          </DialogActions>
        </Dialog>
      </React.Fragment>
    </div>
  );
}
