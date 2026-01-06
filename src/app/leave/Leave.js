import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Button, Paper } from "@mui/material";
import RequestLeave from "./RequestLeave";
import LeaveReport from "./LeaveReport";
import { useTranslation } from "react-i18next";
import { t } from "i18next";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

function CustomTabPanel(props) {
  const { t } = useTranslation();
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function Leave() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // manage modal
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="p-24">
      <div className="flex justify-between mb-16">
        <p className="text-xl font-semibold">{t("HolidayManagement")}</p>
        <Button component={Link} variant="contained" onClick={handleClickOpen}>
          <QuestionMarkIcon color="error" />
        </Button>
      </div>
      <Box sx={{ width: "100%" }} component={Paper}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            aria-label="basic tabs example"
          >
            <Tab label={t("RequestLeave")} {...a11yProps(0)} />
            <Tab label={t("CheckReport")} {...a11yProps(1)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <RequestLeave setValue={setValue} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <LeaveReport />
        </CustomTabPanel>
      </Box>
      {/* help doc informations */}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Add Leave Request
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <p>
              <span className="font-semibold">Purpose:</span><br />
              To allow employees to apply for leave requests with necessary details
              and attachments.
            </p>

            <p className="font-semibold mt-6">Procedure</p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="font-semibold">Step 1:</span> Go to Leave → Leave Request.
              </li>

              <li>
                <span className="font-semibold">Step 2:</span> Fill in all required fields:
                <ul className="list-disc pl-5 mt-1">
                  <li>Select Dates – Choose the start and end date of your leave</li>
                  <li>Select Reason – Pick the reason for leave from the dropdown list</li>
                  <li>Upload File – Attach supporting documents (if required)</li>
                  <li>Enter Message – Optionally, write a short note or message for the manager</li>
                </ul>
              </li>

              <li>
                <span className="font-semibold">Step 3:</span> Click <span className="font-semibold">Submit</span> to create and send the leave request for approval.
              </li>
            </ul>
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
