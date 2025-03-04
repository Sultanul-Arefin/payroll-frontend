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
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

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
  refetch,
}) {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const defaultEmployeeName = leaveDetails.employee_name || "";
  const defaultEmployeeEmail = leaveDetails.employee_email || "";
  const defaultLeaveId = leaveDetails.id || "";
  const defaultEmployeeDepartment = leaveDetails.employee_department || "";
  const defaultEmployeeLeaveType = leaveDetails.leave_type_name || "";
  const defaultEmployeeLeaveMessage = leaveDetails.employee_leave_message || "";
  const defaultAdminMessage = leaveDetails.admin_message || "";
  //handle leave approve or deny
  const handleAppproveDenyLeave = (statusId, leaveId) => {
    const user_leave_id = leaveId;
    const action_message = leaveMessage;
    const status = statusId;
    const postData = { user_leave_id, action_message, status };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/leave-status`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setLeaveMessage("");
          handleClose();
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
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        TransitionComponent={Transition}
        maxWidth="md"
        fullWidth={true}
        keepMounted
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle
          aria-labelledby="alert-dialog-title"
          className="flex justify-between"
        >
          <p>{t("LeaveRequest")}</p>
          <Button variant="contained" color="error" onClick={handleClose}>
            {t("Close")}
          </Button>
        </DialogTitle>
        <DialogContent>
          <div id="alert-dialog-slide-description">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <p>
                <span className="font-semibold">{t("Name")}:</span>{" "}
                {defaultEmployeeName}
              </p>
              <p>
                <span className="font-semibold">{t("Email")}:</span>{" "}
                {defaultEmployeeEmail}
              </p>
              <p>
                <span className="font-semibold">{t("Department")}:</span>{" "}
                {defaultEmployeeDepartment}
              </p>
              <p>
                <span className="font-semibold">{t("LeaveType")}:</span>{" "}
                {defaultEmployeeLeaveType}
              </p>
              {leaveDetails?.files !== null && (
                <div>
                  {" "}
                  <span className="font-semibold">Documents:</span>{" "}
                  <Link
                    to={leaveDetails?.files}
                    target="_blank"
                    className="px-8 py-4 bg-navy text-white rounded"
                  >
                    View Now
                  </Link>
                </div>
              )}
              <p>
                <span className="font-semibold">{t("EmployeeMessage")}:</span>{" "}
                {defaultEmployeeLeaveMessage}
              </p>
              {defaultAdminMessage !== "" && (
                <p>
                  <span className="font-semibold">{t("AdminMessage")}:</span>{" "}
                  {defaultAdminMessage}
                </p>
              )}
            </div>
            <div className="mt-8">
              <p className="font-semibold mb-8">{t("LeaveDates")}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                {leaveDetails?.leave_details?.map((ld, i) => (
                  <p
                    key={i}
                    className="px-8 py-4 bg-gray-300 rounded-full w-fit"
                  >
                    {ld.date}
                  </p>
                ))}
              </div>
            </div>
          </div>
          {pathname !== "/leave" && (
            <div className="mt-8">
              <p className="font-semibold mb-8">{t("EnterMessage")}</p>
              <TextField
                value={leaveMessage}
                onChange={(e) => setLeaveMessage(e.target.value)}
                fullWidth
                multiline
                placeholder={t("EnterMessage")}
                rows={4}
              />
            </div>
          )}
        </DialogContent>
        {pathname !== "/leave" && (
          <DialogActions>
            <Button
              variant="contained"
              color="success"
              onClick={() => handleAppproveDenyLeave(1, defaultLeaveId)}
            >
              {t("Approve")}
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={() => handleAppproveDenyLeave(3, defaultLeaveId)}
            >
              {t("Deny")}
            </Button>
          </DialogActions>
        )}
      </Dialog>
    </div>
  );
}
