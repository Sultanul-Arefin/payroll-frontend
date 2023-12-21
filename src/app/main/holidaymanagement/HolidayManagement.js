import React from "react";
import {
  Box,
  Paper,
  Tab,
  Tabs,
  FormControl,
  InputLabel,
  Select,
  TextField,
  MenuItem,
  Typography,
  Button,
  Stack,
  Autocomplete,
} from "@mui/material";
import PropTypes from "prop-types";
import HolidayTimeManagement from "./HolidayTimeManagement";
import AddLeaveRequest from "./timemanagement/AddLeaveRequest";
import CalendarOverview from "./timemanagement/CalendarOverview";
import TimeManagementReport from "./timemanagement/TimeManagementReport";
import AttendanceReport from "./timemanagement/AttendanceReport";

function CustomTabPanel(props) {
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

export default function HolidayManagement() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <div className="p-24 min-h-screen">
      <Box sx={{ width: "100%" }} component={Paper}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            aria-label="basic tabs example"
            variant="fullWidth"
          >
            <Tab label="Add Leave Request" {...a11yProps(0)} />
            <Tab label="Individual Request" {...a11yProps(1)} />
            <Tab label="Management Reports" {...a11yProps(2)} />
            <Tab label="Attendance Reports" {...a11yProps(3)} />
            <Tab label="Calendar Overview" {...a11yProps(4)} />
          </Tabs>
        </Box>
        {/* personal information data field */}
        <CustomTabPanel value={value} index={0}>
          <AddLeaveRequest/>
        </CustomTabPanel>
        {/* office information data field */}
        <CustomTabPanel value={value} index={1}>
          <HolidayTimeManagement/>
        </CustomTabPanel>
        {/* contract documents */}
        <CustomTabPanel value={value} index={2}>
          <TimeManagementReport/>
        </CustomTabPanel>
        {/* officials documents */}
        <CustomTabPanel value={value} index={3}>
          <AttendanceReport/>
        </CustomTabPanel>
        {/* Other documents */}
        <CustomTabPanel value={value} index={4}>
          <CalendarOverview/>
        </CustomTabPanel>
      </Box>
    </div>
  );
}
