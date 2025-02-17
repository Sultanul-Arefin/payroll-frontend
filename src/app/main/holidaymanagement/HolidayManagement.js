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
import { useTranslation } from "react-i18next";
import { t } from "i18next";
import AddOvertime from "./timemanagement/AddOvertime";

function CustomTabPanel(props) {
  const {t} = useTranslation();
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
            <Tab label={t("AddLeaveRequest")} {...a11yProps(0)} />
            <Tab label={t("IndividualRequest")} {...a11yProps(1)} />
            <Tab label={t("ManagementReports")} {...a11yProps(2)} />
            <Tab label={t("Attendance&BonusReports")} {...a11yProps(3)} />
            <Tab label={t("AddOvertime/DoubleOvertime/Bonus")} {...a11yProps(4)} />
            <Tab label={t("CalendarOverview")} {...a11yProps(5)} />
          </Tabs>
        </Box>
        {/* Add Leave Requests */}
        <CustomTabPanel value={value} index={0}>
          <AddLeaveRequest/>
        </CustomTabPanel>
        {/* Holiday Time Management */}
        <CustomTabPanel value={value} index={1}>
          <HolidayTimeManagement/>
        </CustomTabPanel>
        {/* Time Management Report */}
        <CustomTabPanel value={value} index={2}>
          <TimeManagementReport/>
        </CustomTabPanel>
        {/* Attendance Report */}
        <CustomTabPanel value={value} index={3}>
          <AttendanceReport/>
        </CustomTabPanel>
        {/* Add Overtime */}
        <CustomTabPanel value={value} index={4}>
          <AddOvertime/>
        </CustomTabPanel>
        {/* Calendar Overview */}
        <CustomTabPanel value={value} index={5}>
          <CalendarOverview/>
        </CustomTabPanel>
      </Box>
    </div>
  );
}
