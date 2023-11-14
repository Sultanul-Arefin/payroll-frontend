import React, { useState } from "react";
import Fullcalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { toast } from "react-toastify";

export default function HomeAgenda() {
  const [dialogOpen, setDialogOpen] = useState(false);
  // const events = [];
  const [eventDetails, setEventDetails] = useState({
    title: "",
    desc: "",
    start: null,
    end: null,
  });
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

  const saveEvent = () => {
    // Format date and time
    const formatDateTime = (dateTime) => {
      return new Date(dateTime).toISOString().slice(0, 19).replace("T", " ");
    };

    const formatTime = (dateTime) => {
      return new Date(dateTime).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    };

    const newEvent = {
      start: formatDateTime(eventDetails.start),
      end: formatDateTime(eventDetails.end),
      title: eventDetails.title,
      desc: eventDetails.desc,
    };
    console.log(newEvent);
    // events.push(newEvent);
    const formData = new FormData();
    //wages setup states
    formData.append("title", newEvent.title);
    formData.append("description", newEvent.desc);
    formData.append("start_date", newEvent.start);
    formData.append("end_date", newEvent.end);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };
    fetch(`https://tellpe.com/api/v1/agenda`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          // setLoader(false);
          closeDialog();
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            // setLoader(false);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <Paper className="my-16 p-16">
      <Fullcalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        headerToolbar={{
          start: "today prev,next",
          center: "title",
          end: "dayGridMonth,timeGridDay",
        }}
        // events={events}
        height={"80vh"}
        initialView={"dayGridMonth"}
        dateClick={(info) => openDialog(info.date)}
      />
      <Dialog open={dialogOpen} onClose={closeDialog}>
        <DialogTitle>Add Event</DialogTitle>
        <DialogContent>
          <TextField
            label="Start"
            type="datetime-local"
            name="start"
            value={eventDetails.start}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="End"
            type="datetime-local"
            name="end"
            value={eventDetails.end}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Title"
            name="title"
            value={eventDetails.title}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Description"
            name="desc"
            value={eventDetails.desc}
            onChange={handleInputChange}
            fullWidth
            multiline
            minRows={8}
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
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
