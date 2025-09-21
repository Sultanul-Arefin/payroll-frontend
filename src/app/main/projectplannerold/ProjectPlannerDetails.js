import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Button,
  Card,
  CardContent,
  Avatar,
  Divider
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import GroupIcon from '@mui/icons-material/Group';
import BusinessIcon from '@mui/icons-material/Business';
import Loader from "src/components/Loader";

export default function ProjectPlannerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    fetchTaskDetails();
  }, [id]);

  const fetchTaskDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/staff-tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.status === 401) {
        navigate("/sign-in");
      } else if (response.ok) {
        const jsonData = await response.json();
        console.log("Task details:", jsonData);
        setTaskData(jsonData.data);
      } else {
        setError("Failed to fetch task details");
      }
    } catch (error) {
      console.error("Error fetching task details:", error);
      setError("Network error occurred");
    }
    setLoading(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusChip = (status) => {
    const isActive = status === 1;
    return (
      <Chip
        label={isActive ? "Active" : "Inactive"}
        color={isActive ? "success" : "default"}
        variant="outlined"
      />
    );
  };

  const handleBack = () => {
    navigate('/projects-planner');
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Loader />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" color="error">
          {error}
        </Typography>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={handleBack}
          sx={{ mt: 2 }}
        >
          Back to Project Planner
        </Button>
      </Box>
    );
  }

  if (!taskData) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">
          Task not found
        </Typography>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={handleBack}
          sx={{ mt: 2 }}
        >
          Back to Project Planner
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Staff Task Details
          </Typography>
        </Box>
        {getStatusChip(taskData.status)}
      </Box>

      <Grid container spacing={3}>
        {/* Main Task Information */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BusinessIcon />
              {taskData.title}
            </Typography>
            
            <Divider sx={{ my: 2 }} />
            
            {/* Date Information */}
            <Box mb={3}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarTodayIcon />
                Project Timeline
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Start Date
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(taskData.start_date)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    End Date
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(taskData.end_date)}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Manager Information */}
            <Box mb={3}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonIcon />
                Project Manager
              </Typography>
              {taskData.manager ? (
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      {taskData.manager.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        {taskData.manager.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {taskData.manager.email}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No manager assigned
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Team Members */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <GroupIcon />
              Team Members ({taskData.employees?.length || 0})
            </Typography>
            
            <Box display="flex" flexDirection="column" gap={2}>
              {taskData.employees?.map((employee) => (
                <Card key={employee.id} variant="outlined">
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32 }}>
                        {employee.name.charAt(0)}
                      </Avatar>
                      <Box flex={1}>
                        <Typography variant="subtitle2" fontWeight="medium">
                          {employee.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {employee.email}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
              
              {(!taskData.employees || taskData.employees.length === 0) && (
                <Typography variant="body2" color="text.secondary" textAlign="center">
                  No team members assigned
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Task Summary */}
        {/* <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Task Summary
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Box textAlign="center" p={2} bgcolor="primary.light" borderRadius={2}>
                  <Typography variant="h4" fontWeight="bold" color="primary.contrastText">
                    {taskData.employees?.length || 0}
                  </Typography>
                  <Typography variant="subtitle2" color="primary.contrastText">
                    Team Members
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box textAlign="center" p={2} bgcolor="success.light" borderRadius={2}>
                  <Typography variant="h4" fontWeight="bold" color="success.contrastText">
                    {(() => {
                      const start = new Date(taskData.start_date);
                      const end = new Date(taskData.end_date);
                      const diffTime = Math.abs(end - start);
                      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                      return diffDays;
                    })()}
                  </Typography>
                  <Typography variant="subtitle2" color="success.contrastText">
                    Duration (Days)
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box textAlign="center" p={2} bgcolor="warning.light" borderRadius={2}>
                  <Typography variant="h4" fontWeight="bold" color="warning.contrastText">
                    {taskData.manager ? '1' : '0'}
                  </Typography>
                  <Typography variant="subtitle2" color="warning.contrastText">
                    Manager Assigned
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box textAlign="center" p={2} bgcolor={taskData.status === 1 ? 'success.light' : 'grey.300'} borderRadius={2}>
                  <Typography variant="h4" fontWeight="bold" color={taskData.status === 1 ? 'success.contrastText' : 'text.primary'}>
                    {taskData.status === 1 ? 'ON' : 'OFF'}
                  </Typography>
                  <Typography variant="subtitle2" color={taskData.status === 1 ? 'success.contrastText' : 'text.secondary'}>
                    Status
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid> */}
      </Grid>
    </Box>
  );
}