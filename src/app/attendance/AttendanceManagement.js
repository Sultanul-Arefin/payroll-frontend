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
import { Button } from "@mui/material";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import Loader from "src/components/Loader";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function AttendanceManagement() {
  const accessToken = localStorage.getItem("accessToken");
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);

  const handleClickOpen = (index) => {
    setSelectedRowIndex(index);
  };

  const handleClose = () => {
    setSelectedRowIndex(null);
  };
  const { isLoading, isError, data, refetch } = useQuery(
    ["requestedAttendance"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(
      `https://tellpe.com/api/v1/requested-attendance`,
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

  console.log(data);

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
      `https://tellpe.com/api/v1/approve-all-attendance-by-date`,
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
  return (
    <div className="p-24">
      <p className="text-xl font-semibold mb-16">Attendance Management</p>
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
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead className="bg-navy">
                    <TableRow>
                      <TableCell className="text-white">Name</TableCell>
                      <TableCell className="text-white">Email</TableCell>
                      <TableCell className="text-white">
                        Attendance Time
                      </TableCell>
                      <TableCell className="text-white">
                        First In Time
                      </TableCell>
                      <TableCell className="text-white">
                        Last Out Time
                      </TableCell>
                      <TableCell className="text-white">Details</TableCell>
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
                        <TableCell component="th" scope="row">
                          {row?.user_name}
                        </TableCell>
                        <TableCell component="th" scope="row">
                          {row?.user_email}
                        </TableCell>
                        <TableCell component="th" scope="row">
                          {row?.created_at}
                        </TableCell>
                        <TableCell component="th" scope="row">
                          {row?.attendance_details[0]?.in_time}
                        </TableCell>
                        <TableCell component="th" scope="row">
                          {row?.attendance_details[0]?.out_time}
                        </TableCell>
                        <TableCell component="th" scope="row">
                          <Button
                            onClick={() => handleClickOpen(i)}
                            size="small"
                            variant="contained"
                            color="secondary"
                          >
                            Details
                          </Button>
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
                          <DialogTitle>Details</DialogTitle>
                          <DialogContent>
                            <Table className="rounded shadow">
                              <TableHead className="bg-navy">
                                <TableRow>
                                  <TableCell className="text-white">
                                    Office Type
                                  </TableCell>
                                  <TableCell className="text-white">
                                    In Time
                                  </TableCell>
                                  <TableCell className="text-white">
                                    Out Time
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {row?.attendance_details?.map((ad, i) => (
                                  <TableRow key={i}>
                                    <TableCell>{ad.office_type}</TableCell>
                                    <TableCell>{ad.in_time}</TableCell>
                                    <TableCell>{ad.out_time}</TableCell>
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
                              Close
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
                Accept All
              </Button>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
}
