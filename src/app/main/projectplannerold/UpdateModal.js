import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Autocomplete,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import { useTranslation } from "react-i18next";
export default function UpdateModal({ isOpen, onClose, onTaskUpdated, taskId }) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    title: "",
    manager_id: null,
    start_date: "",
    end_date: "",
    employees: [],
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingTask, setFetchingTask] = useState(false);
  const [errors, setErrors] = useState({});

  const accessToken = localStorage.getItem("accessToken");

  // Fetch task data and users when modal opens
  useEffect(() => {
    if (isOpen && taskId) {
      fetchUsers();
      fetchTaskData();
      setErrors({});
    }
  }, [isOpen, taskId]);

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/user?is_activated=1`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setUsers(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const fetchTaskData = async () => {
    setFetchingTask(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/staff-tasks/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        const task = data.data;

        setFormData({
          title: task.title || "",
          manager_id: task.manager ? task.manager.id : null,
          start_date: task.start_date || "",
          end_date: task.end_date || "",
          employees: task.employees ? task.employees.map(emp => emp.id) : [],
        });
      }
    } catch (error) {
      console.error("Error fetching task data:", error);
    } finally {
      setFetchingTask(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleManagerChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      manager_id: event.target.value,
    }));
    if (errors.manager_id) {
      setErrors((prev) => ({
        ...prev,
        manager_id: "",
      }));
    }
  };

  const handleEmployeesChange = (event, newValue) => {
    setFormData((prev) => ({
      ...prev,
      employees: newValue.map((user) => user.id),
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.start_date) {
      newErrors.start_date = "Start date is required";
    }

    if (!formData.end_date) {
      newErrors.end_date = "End date is required";
    }

    if (
      formData.start_date &&
      formData.end_date &&
      new Date(formData.start_date) > new Date(formData.end_date)
    ) {
      newErrors.end_date = "End date must be after start date";
    }

    if (!formData.employees || formData.employees.length === 0) {
      newErrors.employees = "At least one employee must be selected";
    }

    console.log("Validation errors:", newErrors);
    console.log("Form data:", formData);

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const payload = {
        _method: "PUT",
        title: formData.title,
        start_date: formData.start_date, // Send as YYYY-MM-DD (same as CreateModal)
        end_date: formData.end_date, // Send as YYYY-MM-DD (same as CreateModal)
        manager_id: formData.manager_id,
        employees: formData.employees,
      };

      console.log("Sending update payload:", payload);

      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/staff-tasks/${taskId}`,
        {
          method: "POST", // Using POST with _method: PUT as per API docs
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const result = await response.json();
        console.log("Task updated successfully:", result);
        onTaskUpdated(); // Trigger refetch
        onClose(); // Close modal
      } else {
        const errorData = await response.json();
        console.error("Error updating task:", errorData);
        // Handle server validation errors
        if (errorData.errors) {
          setErrors(errorData.errors);
        }
      }
    } catch (error) {
      console.error("Network error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" component="div">
            {t("UpdateStaffTask")}
          </Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{ color: "grey.500" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <form onSubmit={handleSubmit} noValidate>
        <DialogContent dividers sx={{ py: 3 }}>
          {fetchingTask ? (
            <Box display="flex" justifyContent="center" py={4}>
              <Typography>{t("LoadingTasData")}...</Typography>
            </Box>
          ) : (
            <>
              {/* Title */}
              <TextField
                fullWidth
                label={t("Title")}
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                error={!!errors.title}
                helperText={errors.title}
                margin="normal"
                required
                variant="outlined"
              />

              {/* Manager Selection */}
              <FormControl fullWidth margin="normal" error={!!errors.manager_id}>
                <InputLabel>
                  <Box display="flex" alignItems="center" gap={1}>
                    <PersonIcon sx={{ fontSize: 16 }} />
                    {t("Manager")}
                  </Box>
                </InputLabel>
                <Select
                  value={formData.manager_id || ""}
                  onChange={handleManagerChange}
                  label="Manager"
                >
                  <MenuItem value="">
                    <em>{t("NoManager")}</em>
                  </MenuItem>
                  {users.map((user) => (
                    <MenuItem key={user.id} value={user.id}>
                      {user.name}
                    </MenuItem>
                  ))}
                </Select>
                {errors.manager_id && (
                  <Typography
                    variant="caption"
                    color="error"
                    sx={{ mt: 0.5, ml: 2 }}
                  >
                    {errors.manager_id}
                  </Typography>
                )}
              </FormControl>

              {/* Date Range */}
              <Box display="flex" gap={2} mt={2}>
                <TextField
                  fullWidth
                  label={t("StartDate")}
                  name="start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={handleInputChange}
                  error={!!errors.start_date}
                  helperText={errors.start_date}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  InputProps={{
                    startAdornment: (
                      <CalendarTodayIcon
                        sx={{ fontSize: 16, mr: 1, color: "grey.500" }}
                      />
                    ),
                    inputProps: {
                      min: new Date().toISOString().split("T")[0], // Today's date as minimum
                    },
                  }}
                  required
                />
                <TextField
                  fullWidth
                  label={t("EndDate")}
                  name="end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={handleInputChange}
                  error={!!errors.end_date}
                  helperText={errors.end_date}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  InputProps={{
                    startAdornment: (
                      <CalendarTodayIcon
                        sx={{ fontSize: 16, mr: 1, color: "grey.500" }}
                      />
                    ),
                    inputProps: {
                      min:
                        formData.start_date ||
                        new Date().toISOString().split("T")[0], // Start date or today as minimum
                    },
                  }}
                  required
                />
              </Box>

              {/* Employee Selection */}
              <Box mt={2}>
                <Autocomplete
                  multiple
                  options={users}
                  getOptionLabel={(option) => `${option.name} (${option.email})`}
                  value={users.filter((user) =>
                    formData.employees.includes(user.id)
                  )}
                  onChange={handleEmployeesChange}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <Box display="flex" alignItems="center" gap={1}>
                          <GroupIcon sx={{ fontSize: 16 }} />
                          {t("Employees")} *
                        </Box>
                      }
                      placeholder={t("SelectEmployees")}
                      error={!!errors.employees}
                      helperText={
                        errors.employees || t("SelectatLeastOneEmployee")
                      }
                      // Remove required attribute to prevent HTML5 validation conflicts
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        variant="outlined"
                        label={option.name}
                        size="small"
                        color="primary"
                        {...getTagProps({ index })}
                        key={option.id}
                      />
                    ))
                  }
                  renderOption={(props, option) => (
                    <Box {...props} key={option.id}>
                      {option.name}
                    </Box>
                  )}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  noOptionsText={t("NoEmployeesFound")}
                />
                {errors.employees && (
                  <Typography
                    variant="caption"
                    color="error"
                    sx={{ mt: 0.5, ml: 2, display: "block" }}
                  >
                    {errors.employees}
                  </Typography>
                )}
              </Box>
            </>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={onClose}
            disabled={loading || fetchingTask}
            variant="outlined"
            color="inherit"
          >
            {t("Cancel")}
          </Button>
          <Button
            type="submit"
            disabled={loading || fetchingTask}
            variant="contained"
            sx={{ minWidth: 120 }}
          >
            {loading ? t("Updating...") : t("UpdateTask")}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}