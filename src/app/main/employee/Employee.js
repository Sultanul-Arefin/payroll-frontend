import React, { useContext, useEffect, useState } from "react";
import Loader from "../../../components/Loader";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  FormControl,
  InputLabel,
  Select,
  Typography,
  Popover,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import EditIcon from "@mui/icons-material/Edit";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EarbudsIcon from "@mui/icons-material/Earbuds";
import UnpublishedIcon from "@mui/icons-material/Unpublished";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import DeleteIcon from "@mui/icons-material/Delete";
import Visibility from "@mui/icons-material/Visibility";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { AuthContext } from "src/app/context/AuthProvider";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import axios from "axios";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "8px",
  p: 4,
};

export default function Employee() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [employees, setEmployees] = useState([]);
  const [isActive, setIsActive] = useState(1);
  const [searchInput, setSearchInput] = useState(null);
  const accessToken = localStorage.getItem("accessToken");
  const [adminAccess, setAdminAccess] = useState(false);
  const [update, setUpdate] = useState("");
  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();
  const { videos } = useContext(AuthContext);

  //manage modal
  const [openModal, setOpenModal] = React.useState(false);
  // Function to open the modal and fetch logs based on selectedId
  const handleOpenModal = async (selectedId) => {
    try {
      const url = `${process.env.REACT_APP_API_ROOT}/activity-logs/${selectedId}`;

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      if (response?.data?.status === "success") {
        setLogs(response?.data?.data);
        setOpenModal(true);
        setAnchorEl(false);
      } else {
        console.error("Failed to fetch logs:", response);
      }
    } catch (error) {
      console.error("Error fetching logs:", error);
    }
  };
  const handleCloseModal = () => setOpenModal(false);

  //basic popover
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleClick = (event, id, editId) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
    setUpdate(editId);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const popid = open ? "simple-popover" : undefined;

  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");

  //get employee data
  useEffect(() => {
    let url = "";

    if (searchInput) {
      url = `${process.env.REACT_APP_API_ROOT}/user?search=${searchInput}&rows=${perPage}&cursor=${cursor}`;
    } else if (isActive === 0) {
      url = `${process.env.REACT_APP_API_ROOT}/user?is_activated=0&rows=${perPage}&cursor=${cursor}`;
    } else {
      url = `${process.env.REACT_APP_API_ROOT}/user?is_activated=1&rows=${perPage}&cursor=${cursor}`;
    }

    if (adminAccess) {
      url += "&has_admin_access=1";
    }
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url, {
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
        setEmployees(jsonData.data);
        setPaginationMeta(jsonData?.meta);
        setPerPage(jsonData?.meta?.per_page);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, [isActive, searchInput, adminAccess, currentPage, perPage]);

  // Handle previous and next page navigation
  const handlePrevPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage - 1);
    setCursor(cursor);
  };

  const handleNextPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage + 1);
    setCursor(cursor);
  };

  //handle Active & Deactive User
  const handleUserStatus = (status) => {
    const formData = new FormData();
    if (status === 0) {
      formData.append("status", 0);
    } else {
      formData.append("status", 1);
    }
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/user/${selectedId}/status`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setIsActive(status);
          setAnchorEl(null);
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
    <div className="p-24 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between">
        <div className="flex gap-4">
          <Button
            variant="contained"
            className={
              isActive === 1
                ? "bg-navy text-white hover:bg-navy"
                : "bg-transparent text-navy"
            }
            onClick={() => setIsActive(1)}
          >
            {t("Active")}
          </Button>
          <Button
            variant="contained"
            className={
              isActive === 0
                ? "bg-navy text-white hover:bg-navy"
                : "bg-transparent text-navy"
            }
            onClick={() => setIsActive(0)}
          >
            {t("Deactive")}
          </Button>
        </div>
        <div className="flex gap-4 mt-8 sm:mt-0 justify-between">
          <Button
            component={Link}
            variant="contained"
            to="/company/employee-setup"
          >
            <QuestionMarkIcon color="error" />
          </Button>
          {videos !== null && (
            <Button
              target="_blank"
              component={Link}
              to={videos[1]?.video_link}
            >
              <YouTubeIcon color="error" />
            </Button>
          )}
          <div className="flex gap-2 pl-8 p-1 items-center bg-navy rounded-full">
            <SearchIcon className="text-white text-3xl" />
            <input
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t("Search")}
              className="h-full px-4 rounded-r-full"
            />
          </div>
          <Link to="/company/add-employee">
            <Button variant="contained" color="secondary">
              {t("AddEmployee")}
            </Button>
          </Link>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">{t("Name")} </TableCell>
                  <TableCell className="text-white">{t("Email")} </TableCell>
                  <TableCell className="text-white">{t("Address")} </TableCell>
                  <TableCell className="text-white">{t("Phone")} </TableCell>
                  <TableCell className="text-white">{t("Action")} </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell component="th" scope="row" className="border-b-2">
                      {d.name}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {d.email}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {d.user_details.user_city}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {d.user_details.user_phone}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      <MoreVertIcon
                        aria-describedby={popid}
                        onClick={(e) => handleClick(e, d.id, d.is_editable)}
                        className="h-[24px] text-blue-800 cursor-pointer"
                      />
                      <Popover
                        id={popid}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "right",
                        }}
                        sx={{ boxShadow: 0 }}
                      >
                        {d.status === 1 ? (
                          <>
                            <MenuItem
                              className="p-8"
                              component={Link}
                              to={`/company/view-employee/${selectedId}`}
                            >
                              <Visibility className="mr-5 text-navy" />
                              {t("View")}
                            </MenuItem>
                            {update === 1 && (
                              <MenuItem
                                className="p-8"
                                component={Link}
                                to={`/company/update-employee/${selectedId}`}
                              >
                                <EditIcon className="mr-5 text-yellow-800" />
                                {t("Update")}
                              </MenuItem>
                            )}

                            <MenuItem
                              className="p-8"
                              onClick={() => handleUserStatus(0)}
                            >
                              <UnpublishedIcon className="mr-5 text-green-500" />
                              {t("Archived")}
                            </MenuItem>
                            <MenuItem
                              className="p-8"
                              component={Link}
                              to={`/company/terminate-employee/${selectedId}`}
                            >
                              <DeleteIcon className="mr-5 text-red-500" />
                              {t("Terminate")}
                            </MenuItem>
                          </>
                        ) : (
                          <MenuItem
                            className="p-8"
                            onClick={() => handleUserStatus(1)}
                          >
                            <CheckCircleIcon className="mr-5 text-green-500" />
                            {t("Active")}
                          </MenuItem>
                        )}
                        <MenuItem
                          className="p-8"
                          onClick={() => handleOpenModal(selectedId)}
                        >
                          <EarbudsIcon className="mr-5 text-orange-500" />
                          {t("Log")}
                        </MenuItem>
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

      {/* modal jsx  */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="h-[400px] overflow-y-scroll">
          <Typography className="font-semibold text-xl">{t("Logs")}:</Typography>
          {logs.length > 0 ? (
            <>
              {logs?.map((log, index) => (
                <Paper key={index} className="mt-8 p-8">
                  <Typography className="px-4 py-2 bg-navy text-white rounded w-fit uppercase">
                    {log?.properties?.type}
                  </Typography>
                  <Typography className="font-semibold my-5">
                    {log?.properties?.title}
                  </Typography>
                  <Typography>{log?.properties?.description}</Typography>
                </Paper>
              ))}
            </>
          ) : (
            <Typography className="text-center text-xl text-red">
              {t("NoLogsFound")}
            </Typography>
          )}
        </Box>
      </Modal>
    </div>
  );
}
