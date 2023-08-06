import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slide,
  TextField,
} from "@mui/material";
import React from "react";
import { toast } from "react-toastify";
import PostHeader from "src/helpers/PostHeader";

// Dialogue transition
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function HolidayDetailsDialogue({
  leaveDetails,
  handleClose,
  open,
  leaveMessage,
  setLeaveMessage,
}) {
  const defaultEmployeeName = leaveDetails.employee_name || "";
  const defaultEmployeeEmail = leaveDetails.employee_email || "";
  const defaultEmployeeDepartment = leaveDetails.employee_department || "";
  const defaultEmployeeLeaveType = leaveDetails.leave_type_name || "";
  const defaultEmployeeLeaveMessage = leaveDetails.employee_leave_message || "";

  //handle leave approve or deny
  const handleAppproveDenyLeave = (statusId, leaveId) => {
    const user_leave_id = leaveId;
    const action_message = leaveMessage;
    const status = statusId;
    const postData = { user_leave_id, action_message, status };
    const requestOptions = {
      method: "POST",
      headers: PostHeader,
      body: JSON.stringify(postData),
    };
    fetch(`https://tellpe.com/api/v1/leave-status`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setLeaveMessage("");
          handleClose();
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
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        TransitionComponent={Transition}
        keepMounted
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle
          aria-labelledby="alert-dialog-title"
          className="flex justify-between"
        >
          <p>Leave Request</p>
          <Button variant="contained" color="error" onClick={handleClose}>
            Close
          </Button>
        </DialogTitle>
        <DialogContent>
          <div id="alert-dialog-slide-description">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <p className="mb-8 font-semibold">Name</p>
                <TextField disabled value={defaultEmployeeName} />
              </div>
              <div>
                <p className="mb-8 font-semibold">Email</p>
                <TextField disabled value={defaultEmployeeEmail} />
              </div>
              <div>
                <p className="mb-8 font-semibold">Department</p>
                <TextField disabled value={defaultEmployeeDepartment} />
              </div>
              <div>
                <p className="mb-8 font-semibold">Leave type</p>
                <TextField disabled value={defaultEmployeeLeaveType} />
              </div>
              <div>
                <p className="mb-8 font-semibold">Message</p>
                <TextField disabled value={defaultEmployeeLeaveMessage} />
              </div>
            </div>
            <div className="my-8">
              <p className="font-semibold mb-8">Leave Dates</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                {leaveDetails.leave_details?.map((ld, i) => (
                  <p key={i} className="px-8 py-4 bg-gray-300 rounded-full">
                    {ld.date}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="font-semibold mb-8">Enter Message</p>
            <TextField
              placeholder="Enter Message"
              size="small"
              value={leaveMessage}
              onChange={(e) => setLeaveMessage(e.target.value)}
              fullWidth
              className="mt-16"
            />
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color="success"
            onClick={() =>
              handleAppproveDenyLeave(1, leaveDetails.leave_status)
            }
          >
            Approve
          </Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() =>
              handleAppproveDenyLeave(3, 1, leaveDetails.leave_status)
            }
          >
            Deny
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
