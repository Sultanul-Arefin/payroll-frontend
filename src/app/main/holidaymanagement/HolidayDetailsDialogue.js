import {
    Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Slide,
} from "@mui/material";
import React from "react";

//dialogue transition
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function HolidayDetailsDialogue({
  leaveDetails,
  handleClose,
  open,
}) {
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      TransitionComponent={Transition}
      keepMounted
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle aria-labelledby="alert-dialog-title">
        Leave Request of {leaveDetails.leave_type_name}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-slide-description">
          Let Google help apps determine location. This means sending anonymous
          location data to Google, even when no apps are running.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" size="small" color="success">Approve</Button>
        <Button variant="contained" size="small" color="secondary">Deny</Button>
        <Button variant="contained" size="small" color="error" onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
