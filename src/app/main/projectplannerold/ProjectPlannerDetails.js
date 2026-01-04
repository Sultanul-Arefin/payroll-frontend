import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import Loader from "src/components/Loader";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export default function ProjectPlannerDetails() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [allEmployees, setAllEmployees] = useState([]);
  const [mainPoints, setMainPoints] = useState([]);

  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    fetchTaskDetails();
    fetchEmployees();
  }, [id]);

  const mapProgressToValue = (progress) => {
  switch (progress) {
    case "complete":
      return 1;
    case "incomplete":
      return 2;
    case "pending":
    default:
      return 3;
  }
};

  const fetchTaskDetails = async () => {
  setLoading(true);
  try {
    const response = await fetch(
      `${process.env.REACT_APP_API_ROOT}/staff-tasks/details/${id}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );

    if (response.status === 401) {
      navigate("/sign-in");
    } else if (response.ok) {
      const jsonData = await response.json();
      const data = jsonData.data;

      // Normalize mainPoints and subPoints
      const normalizedMainPoints = (data.main_points || []).map((mp) => ({
        ...mp,
        title: mp.title ?? "",
        manager_id: mp.manager?.id ?? "",
        assigned_to: mp.assigned?.id ?? "",
        progress: mapProgressToValue(mp.progress) ?? 3,
        given_date: mp.given_date ?? "",
        start_date: mp.start_date ?? "",
        end_date: mp.end_date ?? "",
        estimated_time: mp.estimated_time ?? "",
        signed_off_time: mp.signed_off_time ?? "",
        signed_off_by_manager:
          mp.signed_off_by_manager?.toLowerCase() === "yes"
            ? "yes"
            : mp.signed_off_by_manager?.toLowerCase() === "no"
            ? "no"
            : "",
        sub_points: Array.isArray(mp.sub_points)
    ? mp.sub_points.map((sp) => ({
        ...sp,
        title: sp.title ?? "",
        manager_id: sp.manager?.id ?? "",
        assigned_to: sp.assigned?.id ?? "",
        progress: mapProgressToValue(sp.progress) ?? 3,
        given_date: sp.given_date ?? "",
        start_date: sp.start_date ?? "",
        end_date: sp.end_date ?? "",
        estimated_time: sp.estimated_time ?? "",
        signed_off_by_manager:
                sp.signed_off_by_manager?.toLowerCase() === "yes"
                  ? "yes"
                  : sp.signed_off_by_manager?.toLowerCase() === "no"
                  ? "no"
                  : "",
    }))
    : [],
      }));

      setTaskData(data);
      setMainPoints(normalizedMainPoints);
    } else {
      console.log("Failed to fetch task details");
    }
  } catch (error) {
    console.error("Error fetching task details:", error);
  }
  setLoading(false);
};



  const fetchEmployees = async () => {
    try {
      // Replace with your actual employees API endpoint
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/user?is_activated=1`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      if (response.ok) {
        const jsonData = await response.json();
        setAllEmployees(jsonData.data || []);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      // Fallback to task employees if employees API fails
      if (taskData?.employees) {
        setAllEmployees(taskData.employees);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toISOString().split("T")[0];
  };

  const getStatusChip = (status) => {
    const isActive = status === 1;
    return (
      <Chip
        label={isActive ? t("Active") : t("Inactive")}
        color={isActive ? "success" : "default"}
        variant="outlined"
      />
    );
  };

  const addMainPoint = () => {
    const newMainPoint = {
      id: `new_${Date.now()}`,
      title: "",
      manager_id: "",
      assigned_to: "",
      given_date: "",
      start_date: "",
      end_date: "",
      progress: 3, // pending
      documents: null,
      estimated_time: "",
      signed_off_time: "",
      sub_points: [],
    };
    setMainPoints([...mainPoints, newMainPoint]);
  };

  const addSubPoint = (mainPointIndex) => {
    const newSubPoint = {
      id: `new_sub_${Date.now()}`,
      title: "",
      manager_id: "",
      assigned_to: "",
      given_date: "",
      start_date: "",
      end_date: "",
      progress: 3, // pending
      documents: null,
      estimated_time: "",
    };

    const updatedMainPoints = [...mainPoints];
    updatedMainPoints[mainPointIndex].sub_points.push(newSubPoint);
    setMainPoints(updatedMainPoints);
  };

    const updateMainPoint = (index, field, value) => {
    setMainPoints((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]:
                ["manager_id", "assigned_to", "progress"].includes(field) &&
                value !== ""
                  ? Number(value)
                  : value,
              manager:
                field === "manager_id"
                  ? allEmployees.find((e) => e.id === Number(value)) || null
                  : item.manager,
              assigned:
                field === "assigned_to"
                  ? allEmployees.find((e) => e.id === Number(value)) || null
                  : item.assigned,
            }
          : item
      )
    );
  };

  const updateSubPoint = (mainIndex, subIndex, field, value) => {
  setMainPoints((prev) =>
    prev.map((mp, i) =>
      i === mainIndex
        ? {
            ...mp,
            sub_points: mp.sub_points.map((sp, j) =>
              j === subIndex
                ? {
                    ...sp,
                    [field]:
                      ["manager_id", "assigned_to", "progress"].includes(field) &&
                      value !== ""
                        ? Number(value)
                        : value,
                    manager:
                      field === "manager_id"
                        ? allEmployees.find((e) => e.id === Number(value)) || null
                        : sp.manager,
                    assigned:
                      field === "assigned_to"
                        ? allEmployees.find((e) => e.id === Number(value)) || null
                        : sp.assigned,
                  }
                : sp
            ),
          }
        : mp
    )
  );
};

  const deleteMainPoint = (index) => {
    const updatedMainPoints = mainPoints.filter((_, i) => i !== index);
    setMainPoints(updatedMainPoints);
  };

  const deleteSubPoint = (mainIndex, subIndex) => {
    const updatedMainPoints = [...mainPoints];
    updatedMainPoints[mainIndex].sub_points = updatedMainPoints[
      mainIndex
    ].sub_points.filter((_, i) => i !== subIndex);
    setMainPoints(updatedMainPoints);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/staff-tasks/details/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            main_points: mainPoints.map((mp) => ({
              ...mp,
              sub_points: mp.sub_points || [],
            })),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Task points updated successfully");
        // Refresh data
        fetchTaskDetails();
      } else {
        // Handle error response
        toast.error(data?.message);
      }
    } catch (error) {
      console.error("Error saving task points:", error);
      toast.error("Network error occurred while saving");
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    navigate(`/projects_planner`);
  };

  const getEmployeeName = (employeeId) => {
    const employee = allEmployees.find(
      (emp) => emp.id === parseInt(employeeId)
    );
    return employee ? employee.name : "";
  };

  const getProgressOptions = () => [
    { value: 1, label: t("Complete") },
    { value: 2, label: t("Incomplete") },
    { value: 3, label: t("Pending") },
  ];

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Loader />
      </Box>
    );
  }

  if (!taskData) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">{"TaskNotFound"}</Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ mt: 2 }}
        >
          {"BackToProjectPlanner"}
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={3}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            variant="outlined"
          >
            {t("Back")}
          </Button>
          <Typography variant="h4" component="h1" fontWeight="bold">
            {t("TaskPointDetails")}
          </Typography>
        </Box>
        {getStatusChip(taskData.status)}
      </Box>

      {/* Basic Task Info */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label={t("TaskName")}
            value={taskData.title}
            disabled
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label={t("StartDate")}
            type="date"
            value={formatDateForInput(taskData.start_date)}
            disabled
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label={t("DeliveryDate")}
            type="date"
            value={formatDateForInput(taskData.end_date)}
            disabled
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
      </Grid>

      {/* Task Points Table */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          {t("TaskPlannerPointsAssignments")}
        </Typography>

        <TableContainer sx={{ bgcolor: "#f5f5f5", borderRadius: 1 }}>
          <Table>
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white" sx={{ minWidth: 60 }}>
                  {t("SLNo")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 150 }}>
                  {t("PointDetails")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 120 }}>
                  {t("MainPointManager")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("GivenDate")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("AssignedTo")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("StartDate")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("Progress")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 80 }}>
                  {t("EndDate")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("Documents")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("Hours")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 120 }}>
                  {t("TaskSignedOffByManager")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 80 }}>
                  {t("Date")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 100 }}>
                  {t("Documents")}
                </TableCell>
                <TableCell className="text-white" sx={{ minWidth: 60 }}>
                  {t("Actions")}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mainPoints.map((mainPoint, mainIndex) => (
                <React.Fragment key={mainPoint.id || mainIndex}>
                  {/* Main Point Row */}
                  <TableRow sx={{ bgcolor: "#e8f5e8" }}>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <RadioButtonUncheckedIcon
                          sx={{ color: "#666", fontSize: 16 }}
                        />
                        <Typography variant="body2">{mainIndex + 1}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <TextField
                        fullWidth
                        size="small"
                        value={mainPoint.title}
                        onChange={(e) =>
                          updateMainPoint(mainIndex, "title", e.target.value)
                        }
                        placeholder={t("MainPoint")}
                      />
                    </TableCell>
                    <TableCell>
                      <FormControl fullWidth size="small">
                        <Select
                          value={
                            mainPoint.manager_id ?? mainPoint.manager?.id ?? ""
                          }
                          onChange={(e) =>
                            updateMainPoint(
                              mainIndex,
                              "manager_id",
                              Number(e.target.value)
                            )
                          }
                          displayEmpty
                        >
                          <MenuItem value="">{t("SelectManager")}</MenuItem>

                          {allEmployees?.map((emp) => (
                            <MenuItem key={emp.id} value={emp.id}>
                              {emp.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="date"
                        size="small"
                        value={formatDateForInput(mainPoint.given_date)}
                        onChange={(e) =>
                          updateMainPoint(
                            mainIndex,
                            "given_date",
                            e.target.value
                          )
                        }
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                    <TableCell>
                      <FormControl fullWidth size="small">
                        <Select
                          value={
                            mainPoint.assigned_to ??
                            mainPoint.assigned?.id ??
                            ""
                          }
                          onChange={(e) =>
                            updateMainPoint(
                              mainIndex,
                              "assigned_to",
                              Number(e.target.value)
                            )
                          }
                          displayEmpty
                        >
                          <MenuItem value="">{t("SelectOne")}</MenuItem>

                          {allEmployees?.map((emp) => (
                            <MenuItem key={emp.id} value={emp.id}>
                              {emp.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="date"
                        size="small"
                        value={formatDateForInput(mainPoint.start_date)}
                        onChange={(e) =>
                          updateMainPoint(
                            mainIndex,
                            "start_date",
                            e.target.value
                          )
                        }
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                    <TableCell>
                      <FormControl fullWidth size="small">
                        <Select
                          value={mainPoint.progress || 3}
                          onChange={(e) =>
                            updateMainPoint(mainIndex, "progress", Number(e.target.value))
                          }
                        >
                          {getProgressOptions().map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="date"
                        size="small"
                        value={formatDateForInput(mainPoint.end_date)}
                        onChange={(e) =>
                          updateMainPoint(mainIndex, "end_date", e.target.value)
                        }
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: "10px", minWidth: "auto", px: 1 }}
                      >
                        {t("ChooseFile")}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <TextField
                        type="number"
                        size="small"
                        value={mainPoint.estimated_time || ""}
                        onChange={(e) =>
                          updateMainPoint(
                            mainIndex,
                            "estimated_time",
                            e.target.value
                          )
                        }
                        placeholder={t("Hours")}
                      />
                    </TableCell>
                    <TableCell>
                    <FormControl fullWidth size="small">
                      <Select
                        value={mainPoint.signed_off_by_manager || ""}
                        onChange={(e) =>
                          updateMainPoint(mainIndex, "signed_off_by_manager", e.target.value)
                        }
                        displayEmpty
                      >
                        <MenuItem value="">{t("SelectOne")}</MenuItem>
                        <MenuItem value="yes">{t("Yes")}</MenuItem>
                        <MenuItem value="no">{t("No")}</MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                    {/* <TableCell>
                      <TextField
                        type="date"
                        size="small"
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell> */}

                    <TableCell>
                      <TextField
                        type="date"
                        size="small"
                        value={formatDateForInput(mainPoint.signed_off_time)}
                        onChange={(e) =>
                          updateMainPoint(mainIndex, "signed_off_time", e.target.value)
                        }
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: "10px", minWidth: "auto", px: 1 }}
                      >
                        {t("ChooseFile")}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" gap={1}>
                        <IconButton
                          size="small"
                          onClick={() => addSubPoint(mainIndex)}
                          sx={{
                            bgcolor: "#4caf50",
                            color: "white",
                            "&:hover": { bgcolor: "#45a049" },
                          }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => deleteMainPoint(mainIndex)}
                          sx={{
                            bgcolor: "#f44336",
                            color: "white",
                            "&:hover": { bgcolor: "#d32f2f" },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>

                  {/* Sub Points */}
                  {mainPoint.sub_points &&
                    mainPoint.sub_points.map((subPoint, subIndex) => (
                      <TableRow
                        key={subPoint.id || `sub_${subIndex}`}
                        sx={{ bgcolor: "#f9f9f9" }}
                      >
                        <TableCell>
                          <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            pl={2}
                          >
                            <FiberManualRecordIcon
                              sx={{ color: "#666", fontSize: 12 }}
                            />
                            <Typography variant="body2" color="error">
                              ●
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <TextField
                            fullWidth
                            size="small"
                            value={subPoint.title}
                            onChange={(e) =>
                              updateSubPoint(
                                mainIndex,
                                subIndex,
                                "title",
                                e.target.value
                              )
                            }
                            placeholder={t("SubPoint")}
                          />
                        </TableCell>
                        <TableCell>
                          <FormControl fullWidth size="small">
                            <Select
                              value={subPoint.manager_id || ""}
                              onChange={(e) =>
                                updateSubPoint(
                                  mainIndex,
                                  subIndex,
                                  "manager_id",
                                  e.target.value
                                )
                              }
                              displayEmpty
                            >
                              <MenuItem value="">{t("SelectManager")}</MenuItem>
                              {allEmployees.map((emp) => (
                                <MenuItem key={emp.id} value={emp.id}>
                                  {emp.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="date"
                            size="small"
                            value={formatDateForInput(subPoint.given_date)}
                            onChange={(e) =>
                              updateSubPoint(
                                mainIndex,
                                subIndex,
                                "given_date",
                                e.target.value
                              )
                            }
                            InputLabelProps={{ shrink: true }}
                          />
                        </TableCell>
                        <TableCell>
                          <FormControl fullWidth size="small">
                            <Select
                              value={subPoint.assigned_to || ""}
                              onChange={(e) =>
                                updateSubPoint(
                                  mainIndex,
                                  subIndex,
                                  "assigned_to",
                                  e.target.value
                                )
                              }
                              displayEmpty
                            >
                              <MenuItem value="">{t("SelectOne")}</MenuItem>
                              {allEmployees.map((emp) => (
                                <MenuItem key={emp.id} value={emp.id}>
                                  {emp.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="date"
                            size="small"
                            value={formatDateForInput(subPoint.start_date)}
                            onChange={(e) =>
                              updateSubPoint(
                                mainIndex,
                                subIndex,
                                "start_date",
                                e.target.value
                              )
                            }
                            InputLabelProps={{ shrink: true }}
                          />
                        </TableCell>
                        <TableCell>
                          <FormControl fullWidth size="small">
                            <Select
                              value={subPoint.progress || 3}
                              onChange={(e) =>
                                updateSubPoint(
                                  mainIndex,
                                  subIndex,
                                  "progress",
                                  e.target.value
                                )
                              }
                            >
                              {getProgressOptions().map((option) => (
                                <MenuItem
                                  key={option.value}
                                  value={option.value}
                                >
                                  {option.label}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="date"
                            size="small"
                            value={formatDateForInput(subPoint.end_date)}
                            onChange={(e) =>
                              updateSubPoint(
                                mainIndex,
                                subIndex,
                                "end_date",
                                e.target.value
                              )
                            }
                            InputLabelProps={{ shrink: true }}
                          />
                        </TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: "10px", minWidth: "auto", px: 1 }}
                          >
                            {t("ChooseFile")}
                          </Button>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="number"
                            size="small"
                            value={subPoint.estimated_time || ""}
                            onChange={(e) =>
                              updateSubPoint(
                                mainIndex,
                                subIndex,
                                "estimated_time",
                                e.target.value
                              )
                            }
                            placeholder={t("Hours")}
                          />
                        </TableCell>
                        <TableCell>
                          <FormControl fullWidth size="small">
                            <Select
                              value={subPoint.signed_off_by_manager || ""}
                              onChange={(e) =>
                                updateSubPoint(mainIndex, subIndex, "signed_off_by_manager", e.target.value)
                              }
                              displayEmpty
                            >
                              <MenuItem value="">{t("SelectOne")}</MenuItem>
                              <MenuItem value="yes">{t("Yes")}</MenuItem>
                              <MenuItem value="no">{t("No")}</MenuItem>
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="date"
                            size="small"
                            InputLabelProps={{ shrink: true }}
                          />
                        </TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: "10px", minWidth: "auto", px: 1 }}
                          >
                            {t("ChooseFile")}
                          </Button>
                        </TableCell>
                        <TableCell>
                          <IconButton
                            size="small"
                            onClick={() => deleteSubPoint(mainIndex, subIndex)}
                            sx={{
                              bgcolor: "#f44336",
                              color: "white",
                              "&:hover": { bgcolor: "#d32f2f" },
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add Main Point Button */}
        <Box mt={2}>
          <Button
            variant="contained"
            onClick={addMainPoint}
            sx={{
              bgcolor: "#3730a3",
              color: "#ffffff",
              "&:hover": { bgcolor: "#3730a3" },
            }}
            startIcon={<AddIcon />}
          >
            {t("AddMainPoint")}
          </Button>
        </Box>
      </Paper>

      {/* Save and Cancel Buttons */}
      <Box display="flex" justifyContent="center" gap={2}>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving}
          sx={{
            bgcolor: "#3730a3",
            "&:hover": { bgcolor: "#3730a3" },
            minWidth: 120,
            color: "white",
          }}
        >
          {saving ? t("Updating...") : t("Update")}
        </Button>
        <Button
          variant="contained"
          onClick={handleBack}
          sx={{
            bgcolor: "#f44336",
            "&:hover": { bgcolor: "#d32f2f" },
            minWidth: 120,
            color: "white",
          }}
        >
          {t("Cancel")}
        </Button>
      </Box>
    </Box>
  );
}
