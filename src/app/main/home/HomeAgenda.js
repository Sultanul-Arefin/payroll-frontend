import React, { useEffect, useState } from "react";
import Fullcalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Popover,
  MenuItem,
} from "@mui/material";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";

export default function HomeAgenda() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const [loading, setLoading] = useState(false);
  const [postLoading, setPostLoading] = useState(false);
  const [agenda, setAgenda] = useState([]);
  const [events, setEvents] = useState([]);
  const [eventDetails, setEventDetails] = useState({
    title: "",
    desc: "",
    start: "",
    end: "",
  });
  const [updatedEventDetails, setUpdatedEventDetails] = useState({
    title: "",
    desc: "",
    start: "",
    end: "",
  });

  const [agendaDetails, setAgendaDetails] = useState({});

  //basic popover
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleClick = (event, data) => {
    setAgendaDetails(data);
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const popid = open ? "simple-popover" : undefined;
  //view agenda
  const handleViewAgenda = () => {
    setViewDialogOpen(true);
    setAnchorEl(null);
  };
  const closeViewAgenda = () => {
    setViewDialogOpen(false);
  };

  //add agenda modal
  const openDialog = (date) => {
    setEventDetails({
      title: "",
      desc: "",
      start: date,
      end: date,
    });
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEventDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleUpdatedInputChange = (event) => {
    const { name, value } = event.target;
    setUpdatedEventDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  //get agenda datas
  const { data: agendas, refetch } = useQuery(["agenda"], fetchGetData);
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/agenda`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    if (response.status === 401) {
      navigate("/sign-in");
    }
    return response.json();
  }


  //add event or agenda
  const saveEvent = () => {
    setPostLoading(true);
    // Format date and time
    const formatDateTime = (dateTime) => {
      return new Date(dateTime).toISOString().slice(0, 19).replace("T", " ");
    };

    const newEvent = {
      start: formatDateTime(eventDetails.start),
      end: formatDateTime(eventDetails.end),
      title: eventDetails.title,
      desc: eventDetails.desc,
    };
    const formData = new FormData();
    //wages setup states
    formData.append("title", newEvent.title);
    formData.append("description", newEvent.desc);
    formData.append("start_date", newEvent.start);
    formData.append("end_date", newEvent.end);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    fetch(`https://tellpe.com/api/v1/agenda`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setEventDetails({
            title: "",
            desc: "",
            start: "",
            end: "",
          })
          refetch();
          closeDialog();
          setPostLoading(false)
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

  //update event or agenda
  const updateEvent = (id) => {
    setPostLoading(true)
    // Format date and time
    const formatDateTime = (dateTime) => {
      return new Date(dateTime).toISOString().slice(0, 19).replace("T", " ");
    };

    const newEvent = {
      start: updatedEventDetails.start
        ? formatDateTime(updatedEventDetails.start)
        : agendaDetails.start_date,
      end: updatedEventDetails.end
        ? formatDateTime(updatedEventDetails.end)
        : agendaDetails.end_date,
      title: updatedEventDetails.title
        ? updatedEventDetails.title
        : agendaDetails.title,
      desc: updatedEventDetails.desc
        ? updatedEventDetails.desc
        : agendaDetails.description,
    };
    const formData = new FormData();
    //wages setup states
    formData.append("title", newEvent.title);
    formData.append("description", newEvent.desc);
    formData.append("start_date", newEvent.start);
    formData.append("end_date", newEvent.end);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    fetch(`https://tellpe.com/api/v1/agenda/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          closeViewAgenda();
          setPostLoading(false)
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

  //get all agenda data
  // useEffect(() => {
  //   let url = "https://tellpe.com/api/v1/agenda";
  //   const fetchData = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await fetch(url, {
  //         headers: {
  //           Authorization: `Bearer ${accessToken}`,
  //         },
  //       });
  //       if (response.status === 401) {
  //         navigate("/sign-in");
  //         return;
  //       }

  //       const jsonData = await response.json();
  //       setAgenda(jsonData?.data);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //     setLoading(false);
  //   };

  //   fetchData();
  // }, []);

  //get all agenda calendar data
  useEffect(() => {
    let url = "https://tellpe.com/api/v1/calendar-agenda";
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        // if (response.status === 403) {
        //   navigate("/company/details");
        //   toast.error(response.message);
        //   return;
        // }
        // if (response.status === 409) {
        //   navigate("/company/company_payslip_settings");
        //   toast.error(response.message);
        //   return;
        // }

        const jsonData = await response.json();
        setEvents(jsonData?.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //delete agenda
  async function deleteDataWithToken(dataId) {
    const url = `https://tellpe.com/api/v1/agenda/${dataId}`;
    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        // const agendaData = agenda.filter((a) => a.id !== dataId);
        // setAgenda(agendaData);
        refetch();
        toast.error(result.message);
        setAnchorEl(null);
      } else {
        console.error("Delete request failed:", response.statusText);
      }
    } catch (error) {
      console.error("Error during delete request:", error);
    }
  }

  return (
    <section className="mt-[80px] md:flex gap-16">
      {/* agenda calendar */}
      <Paper className="p-16 md:w-1/2">
        <Fullcalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          headerToolbar={{
            start: "today prev,next",
            center: "title",
            end: "dayGridMonth,timeGridDay",
          }}
          events={events}
          height={"80vh"}
          initialView={"dayGridMonth"}
          dateClick={(info) => openDialog(info.date)}
        />
      </Paper>
      {/* agenda planner  */}
      <Paper className="p-16 mt-16 md:mt-0 md:w-1/2">
        <div className="flex justify-between p-8">
          <h5 className="font-semibold text-xl text-navy">Agenda Planner</h5>
          <button onClick={() => setDialogOpen(true)}>
            <AddCircleIcon className="text-navy" fontSize="medium" />
          </button>
        </div>
        <table className="min-w-full mt-16">
          <thead>
            <tr className="bg-navy">
              <th className="text-left px-8 py-16 border text-white">Title</th>
              <th className="text-left px-8 py-16 border text-white">Start</th>
              <th className="text-left px-8 py-16 border text-white">End</th>
              <th className="text-left px-8 py-16 border text-white">Action</th>
            </tr>
          </thead>
          <tbody>
            {agendas?.data?.map((a, i) => (
              <tr key={i}>
                <td className="text-left px-8 py-16 border">{a?.title}</td>
                <td className="text-left px-8 py-16 border">{a?.start_date}</td>
                <td className="text-left px-8 py-16 border">{a?.end_date}</td>
                <td className="text-center px-8 py-16 border">
                  <MoreVertIcon
                    aria-describedby={popid}
                    onClick={(e) => handleClick(e, a)}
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
                  >
                    <MenuItem
                      className="p-8"
                      onClick={() => handleViewAgenda()}
                    >
                      <VisibilityIcon className="mr-5 text-navy" />
                      View
                    </MenuItem>
                    <MenuItem
                      className="p-8"
                      onClick={() => deleteDataWithToken(agendaDetails?.id)}
                    >
                      <DeleteIcon className="text-red-500 mr-5" />
                      Delete
                    </MenuItem>
                  </Popover>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Paper>
      {/* add event dialog */}
      <Dialog fullWidth open={dialogOpen} onClose={closeDialog}>
        <DialogTitle>Add Event</DialogTitle>
        <DialogContent className="flex flex-col gap-6">
          <p>Select Start Date</p>
          <TextField
            type="datetime-local"
            name="start"
            value={eventDetails.start}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
          <p>Select End Date</p>
          <TextField
            type="datetime-local"
            name="end"
            value={eventDetails.end}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
          <p>Enter Title</p>
          <TextField
            name="title"
            value={eventDetails.title}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
          <p>Enter Description</p>
          <TextField
            name="desc"
            value={eventDetails.desc}
            onChange={handleInputChange}
            fullWidth
            multiline
            minRows={4}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={closeDialog}
            size="small"
            variant="contained"
            color="error"
          >
            Cancel
          </Button>
          <Button
            onClick={saveEvent}
            size="small"
            variant="contained"
            color="secondary"
            disabled = {eventDetails.start === "" || eventDetails.end === "" || eventDetails.title === "" || eventDetails.desc === "" || postLoading === true }
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      {/* view event dialog */}
      <Dialog fullWidth open={viewDialogOpen} onClose={closeViewAgenda}>
        <DialogTitle>Event Details</DialogTitle>
        <DialogContent className="flex flex-col gap-6">
          <p>Start Date</p>
          <TextField
            type="datetime-local"
            name="start"
            defaultValue={agendaDetails.start_date_formatted}
            onChange={handleUpdatedInputChange}
            fullWidth
            margin="dense"
          />
          <p>End Date</p>
          <TextField
            type="datetime-local"
            name="end"
            defaultValue={agendaDetails.end_date_formatted}
            onChange={handleUpdatedInputChange}
            fullWidth
            margin="dense"
          />
          <p>Title</p>
          <TextField
            name="title"
            defaultValue={agendaDetails.title}
            onChange={handleUpdatedInputChange}
            fullWidth
            margin="dense"
          />
          <p>Description</p>
          <TextField
            name="desc"
            defaultValue={agendaDetails.description}
            onChange={handleUpdatedInputChange}
            fullWidth
            multiline
            minRows={4}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button
            size="small"
            variant="contained"
            color="primary"
            onClick={() => updateEvent(agendaDetails.id)}
            disabled = {postLoading === true}
          >
            Update
          </Button>
          <Button
            onClick={closeViewAgenda}
            size="small"
            variant="contained"
            color="error"
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
