import React, { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, MenuItem, Popover } from "@mui/material";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import Loader from "src/components/Loader";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import MoreVert from "@mui/icons-material/MoreVert";
import { CheckBox, Visibility } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslation } from "react-i18next";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function AttendanceManagement() {
  const { t } = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const [modalData, setModalData] = useState([]);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

  const handleClickOpen = (index) => {
    setSelectedRowIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setSelectedRowIndex(null);
  };

  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handlePopoverClick = (event, data) => {
    setAnchorEl(event.currentTarget);
    setModalData(data);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const { isLoading, isError, data, refetch } = useQuery(
    ["requestedAttendance"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/requested-attendance`,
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

  //accept all request
  const handleAcceptAttendance = (date) => {
    const postData = { date };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/approve-all-attendance-by-date`,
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

  //accept individual request
  const handleAcceptAttendanceIndividual = (id) => {
    const postData = { id };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/approve-individual-attendance/${id} `,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setAnchorEl(null);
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
  //delete attendance
  const handleDeleteAttendance = (id) => {
    const payload = { _method: "DELETE" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/attendance/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setAnchorEl(null);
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
  return (
    <div className="p-24">
      <p className="text-xl font-semibold mb-16">{t("AttendanceManagement")}</p>
      <div>
        {data?.data?.map((r, i) => (
          <Accordion key={i}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
            >
              <Typography>{r?.date}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer className="shadow rounded">
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead className="bg-navy">
                    <TableRow>
                      <TableCell className="text-white">{t("Name")}</TableCell>
                      <TableCell className="text-white">{t("Email")}</TableCell>
                      <TableCell className="text-white">
                        {t("AttendanceTime")}
                      </TableCell>
                      <TableCell className="text-white">
                        {t("InTime")}
                      </TableCell>
                      <TableCell className="text-white">
                        {t("OutTime")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("OfficeType")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("WorkTime")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("LunchTime")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("OfficeHour")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("Overtime")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("DoubleOvertime")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("RecuperatedHour")}
                      </TableCell>
                      <TableCell className="text-white font-semibold">
                        {t("EarlyDayDeparture")}
                      </TableCell>
                      <TableCell className="text-white">
                        {t("Details")}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {r?.details?.map((row, i) => (
                      <TableRow
                        key={i}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.user_name}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.user_email}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.created_at}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.attendance_details[0]?.in_time}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          {row?.attendance_details[0]?.out_time}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {row?.attendance_details[0]?.office_type}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {r?.working_hours_per_day}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {r?.lunch_and_others_per_day}
                        </TableCell>
                        <TableCell className="border-b-2">
                          {r?.total_office_hours}
                        </TableCell>
                        <TableCell className="border-l-2" key="overtime">
                          {r?.is_overtime === 1 &&
                            r?.overtime_value?.overtime_type === 0 &&
                            t("Overtime")}
                        </TableCell>
                        <TableCell className="border-l-2" key="double-overtime">
                          {r?.is_overtime === 1 &&
                            r?.overtime_value?.overtime_type === 1 &&
                            t("DoubleOvertime")}
                        </TableCell>
                        <TableCell
                          className="border-l-2"
                          key="recuperated-hour"
                        >
                          {r?.is_overtime === 1 &&
                            r?.overtime_value?.overtime_type === 2 &&
                            t("RecuperatedHour")}
                        </TableCell>
                        <TableCell
                          className="border-l-2"
                          key="early-day-departure"
                        >
                          {r?.is_overtime === 1 &&
                            r?.overtime_value?.overtime_type === 3 &&
                            t("EarlyDayDeparture")}
                        </TableCell>
                        <TableCell
                          component="th"
                          scope="row"
                          className="border-b-2"
                        >
                          <button
                            aria-describedby={id}
                            variant="contained"
                            onClick={(e) =>
                              handlePopoverClick(e, row?.attendance_details)
                            }
                          >
                            <MoreVert />
                          </button>
                          <Popover
                            id={id}
                            open={open}
                            anchorEl={anchorEl}
                            onClose={handlePopoverClose}
                            anchorOrigin={{
                              vertical: "bottom",
                              horizontal: "right",
                            }}
                          >
                            <>
                              <MenuItem
                                onClick={() => handleClickOpen(i)}
                                className="p-8"
                              >
                                <Visibility className="mr-5 text-navy" />{" "}
                                {t("Details")}
                              </MenuItem>
                              <MenuItem
                                onClick={() =>
                                  handleDeleteAttendance(
                                    modalData[0]?.attendance_id
                                  )
                                }
                                className="p-8"
                              >
                                <DeleteIcon className="mr-5 text-red-500" />{" "}
                                {t("Delete")}
                              </MenuItem>
                              <MenuItem
                                onClick={() =>
                                  handleAcceptAttendanceIndividual(
                                    modalData[0]?.attendance_id
                                  )
                                }
                                className="p-8"
                              >
                                <CheckBox className="mr-5 text-green-500" />{" "}
                                {t("Approve")}
                              </MenuItem>
                            </>
                          </Popover>
                        </TableCell>
                        <Dialog
                          open={selectedRowIndex === i}
                          TransitionComponent={Transition}
                          keepMounted
                          onClose={handleClose}
                          aria-describedby="alert-dialog-slide-description"
                          fullWidth={true}
                          maxWidth={"md"}
                        >
                          <DialogTitle>{t("Details")}</DialogTitle>
                          <DialogContent>
                            <Table className="rounded shadow">
                              <TableHead className="bg-navy">
                                <TableRow>
                                  <TableCell className="text-white">
                                    {t("OfficeType")}
                                  </TableCell>
                                  <TableCell className="text-white">
                                    {t("InTime")}
                                  </TableCell>
                                  <TableCell className="text-white">
                                    {t("OutTime")}
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {modalData?.map((m, i) => (
                                  <TableRow key={i}>
                                    <TableCell>{m?.office_type}</TableCell>
                                    <TableCell>{m?.in_time}</TableCell>
                                    <TableCell>{m?.out_time}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={handleClose}
                              size="small"
                              variant="contained"
                              color="error"
                            >
                              {t("Close")}
                            </Button>
                          </DialogActions>
                        </Dialog>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Button
                onClick={() => handleAcceptAttendance(r?.date)}
                className="mt-16"
                variant="contained"
                color="secondary"
              >
                {t("AcceptAll")}
              </Button>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
}
