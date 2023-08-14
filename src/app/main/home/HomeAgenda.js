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

export default function HomeAgenda() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const events = [];
  const [eventDetails, setEventDetails] = useState({
    title: "",
    start: null,
    end: null,
  });
  const openDialog = (date) => {
    setEventDetails({
      title: "",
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
    const newEvent = {
      title: eventDetails.title,
      start: eventDetails.start,
      end: eventDetails.end,
    };

    // Update your events array or data source with the newEvent
    events.push(newEvent);
    closeDialog();
  };

  return (
    <Paper className="my-16 p-16">
      <Fullcalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        headerToolbar={{
          start: "today prev,next", // will normally be on the left. if RTL, will be on the right
          center: "title",
          end: "dayGridMonth,timeGridDay", // will normally be on the right. if RTL, will be on the left
        }}
        events={events}
        height={"80vh"}
        initialView={"dayGridMonth"}
        dateClick={(info) => openDialog(info.dateStr)}
      />
      <Dialog open={dialogOpen} onClose={closeDialog}>
        <DialogTitle>Add Event</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            name="title"
            value={eventDetails.title}
            onChange={handleInputChange}
            fullWidth
            margin="dense"
          />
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
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDialog} color="primary">
            Cancel
          </Button>
          <Button onClick={saveEvent} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
