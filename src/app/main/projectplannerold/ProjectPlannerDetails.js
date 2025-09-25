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
  Divider,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Collapse
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import GroupIcon from '@mui/icons-material/Group';
import BusinessIcon from '@mui/icons-material/Business';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

export default function ProjectPlannerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openMainPointDialog, setOpenMainPointDialog] = useState(false);
  const [openSubPointDialog, setOpenSubPointDialog] = useState(false);
  const [editingMainPoint, setEditingMainPoint] = useState(null);
  const [editingSubPoint, setEditingSubPoint] = useState(null);
  const [selectedMainPointId, setSelectedMainPointId] = useState(null);
  const [expandedPoints, setExpandedPoints] = useState({});
  
  // Sample employees for dropdown (in real app, fetch from API)
  const [allEmployees] = useState([
    { id: 1, name: "Admin", email: "admin@bfin.it" },
    { id: 6, name: "BFIN Test 1", email: "bfin-test-1@bfin.com" },
    { id: 272, name: "test Indian new", email: "testIndianNew@bfin.com" }
  ]);

  // Form state for main point
  const [mainPointForm, setMainPointForm] = useState({
    title: '',
    manager_id: '',
    assigned_to: '',
    given_date: '',
    start_date: '',
    end_date: '',
    progress: 'pending',
    estimated_time: '',
    signed_off_by_manager: 'no'
  });

  // Form state for sub point
  const [subPointForm, setSubPointForm] = useState({
    title: '',
    manager_id: '',
    assigned_to: '',
    given_date: '',
    start_date: '',
    end_date: '',
    progress: 'pending',
    estimated_time: ''
  });

  const accessToken = "sample-token"; // In real app, get from localStorage

  useEffect(() => {
    fetchTaskDetails();
  }, [id]);

  const fetchTaskDetails = async () => {
    setLoading(true);
    try {
      // Simulated API response based on your data pattern
      const sampleData = {
        id: 1,
        title: "Sample Project",
        created_by: null,
        manager: {
          id: 227,
          name: "John Manager",
          email: "john@gmail.com"
        },
        start_date: "2025-09-25",
        end_date: "2025-10-11",
        status: 1,
        employees: [
          {
            id: 272,
            name: "test Indian new",
            email: "testIndianNew@bfin.com"
          },
          {
            id: 1,
            name: "Admin",
            email: "admin@bfin.it"
          }
        ],
        main_points: [
          {
            id: 1,
            title: "Data Collection Phase",
            manager: {
              id: 1,
              name: "Admin",
              email: "admin@bfin.it"
            },
            assigned: {
              id: 1,
              name: "Admin",
              email: "admin@bfin.it"
            },
            given_date: "2025-09-14",
            start_date: "2025-09-10",
            end_date: "2025-09-12",
            progress: "in_progress",
            estimated_time: 2,
            signed_off_by_manager: "no",
            signed_off_time: "2025-09-21 13:51:04",
            sub_points: [
              {
                id: 1,
                title: "Database Setup",
                manager: {
                  id: 1,
                  name: "Admin",
                  email: "admin@bfin.it"
                },
                assigned: {
                  id: 1,
                  name: "Admin",
                  email: "admin@bfin.it"
                },
                given_date: "2025-09-02",
                start_date: "2025-09-10",
                end_date: "2025-09-12",
                progress: "pending",
                estimated_time: null,
                signed_off_by_manager: null,
                signed_off_time: "2025-09-21 15:22:20"
              }
            ]
          }
        ]
      };
      setTaskData(sampleData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching task details:", error);
      setError("Network error occurred");
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  const getProgressChip = (progress) => {
    const colors = {
      pending: 'warning',
      in_progress: 'info',
      completed: 'success',
      on_hold: 'error'
    };
    return (
      <Chip
        label={progress.replace('_', ' ').toUpperCase()}
        color={colors[progress] || 'default'}
        size="small"
        variant="outlined"
      />
    );
  };

  const handleMainPointSubmit = () => {
    if (editingMainPoint) {
      // Update existing main point
      setTaskData(prev => ({
        ...prev,
        main_points: prev.main_points.map(mp => 
          mp.id === editingMainPoint.id 
            ? { 
                ...mp, 
                ...mainPointForm,
                manager: allEmployees.find(e => e.id === parseInt(mainPointForm.manager_id)),
                assigned: allEmployees.find(e => e.id === parseInt(mainPointForm.assigned_to))
              }
            : mp
        )
      }));
    } else {
      // Add new main point
      const newMainPoint = {
        id: Date.now(),
        ...mainPointForm,
        manager: allEmployees.find(e => e.id === parseInt(mainPointForm.manager_id)),
        assigned: allEmployees.find(e => e.id === parseInt(mainPointForm.assigned_to)),
        signed_off_time: new Date().toISOString(),
        sub_points: []
      };
      setTaskData(prev => ({
        ...prev,
        main_points: [...prev.main_points, newMainPoint]
      }));
    }
    
    setOpenMainPointDialog(false);
    setEditingMainPoint(null);
    resetMainPointForm();
  };

  const handleSubPointSubmit = () => {
    if (editingSubPoint) {
      // Update existing sub point
      setTaskData(prev => ({
        ...prev,
        main_points: prev.main_points.map(mp => 
          mp.id === selectedMainPointId 
            ? {
                ...mp,
                sub_points: mp.sub_points.map(sp => 
                  sp.id === editingSubPoint.id 
                    ? {
                        ...sp,
                        ...subPointForm,
                        manager: allEmployees.find(e => e.id === parseInt(subPointForm.manager_id)),
                        assigned: allEmployees.find(e => e.id === parseInt(subPointForm.assigned_to))
                      }
                    : sp
                )
              }
            : mp
        )
      }));
    } else {
      // Add new sub point
      const newSubPoint = {
        id: Date.now(),
        ...subPointForm,
        manager: allEmployees.find(e => e.id === parseInt(subPointForm.manager_id)),
        assigned: allEmployees.find(e => e.id === parseInt(subPointForm.assigned_to)),
        signed_off_time: new Date().toISOString()
      };
      
      setTaskData(prev => ({
        ...prev,
        main_points: prev.main_points.map(mp => 
          mp.id === selectedMainPointId 
            ? { ...mp, sub_points: [...mp.sub_points, newSubPoint] }
            : mp
        )
      }));
    }
    
    setOpenSubPointDialog(false);
    setEditingSubPoint(null);
    setSelectedMainPointId(null);
    resetSubPointForm();
  };

  const resetMainPointForm = () => {
    setMainPointForm({
      title: '',
      manager_id: '',
      assigned_to: '',
      given_date: '',
      start_date: '',
      end_date: '',
      progress: 'pending',
      estimated_time: '',
      signed_off_by_manager: 'no'
    });
  };

  const resetSubPointForm = () => {
    setSubPointForm({
      title: '',
      manager_id: '',
      assigned_to: '',
      given_date: '',
      start_date: '',
      end_date: '',
      progress: 'pending',
      estimated_time: ''
    });
  };

  const handleEditMainPoint = (mainPoint) => {
    setEditingMainPoint(mainPoint);
    setMainPointForm({
      title: mainPoint.title,
      manager_id: mainPoint.manager?.id || '',
      assigned_to: mainPoint.assigned?.id || '',
      given_date: mainPoint.given_date,
      start_date: mainPoint.start_date,
      end_date: mainPoint.end_date,
      progress: mainPoint.progress,
      estimated_time: mainPoint.estimated_time || '',
      signed_off_by_manager: mainPoint.signed_off_by_manager
    });
    setOpenMainPointDialog(true);
  };

  const handleEditSubPoint = (subPoint, mainPointId) => {
    setEditingSubPoint(subPoint);
    setSelectedMainPointId(mainPointId);
    setSubPointForm({
      title: subPoint.title,
      manager_id: subPoint.manager?.id || '',
      assigned_to: subPoint.assigned?.id || '',
      given_date: subPoint.given_date,
      start_date: subPoint.start_date,
      end_date: subPoint.end_date,
      progress: subPoint.progress,
      estimated_time: subPoint.estimated_time || ''
    });
    setOpenSubPointDialog(true);
  };

  const handleDeleteMainPoint = (mainPointId) => {
    setTaskData(prev => ({
      ...prev,
      main_points: prev.main_points.filter(mp => mp.id !== mainPointId)
    }));
  };

  const handleDeleteSubPoint = (mainPointId, subPointId) => {
    setTaskData(prev => ({
      ...prev,
      main_points: prev.main_points.map(mp => 
        mp.id === mainPointId 
          ? { ...mp, sub_points: mp.sub_points.filter(sp => sp.id !== subPointId) }
          : mp
      )
    }));
  };

  const toggleExpandPoint = (pointId) => {
    setExpandedPoints(prev => ({
      ...prev,
      [pointId]: !prev[pointId]
    }));
  };

  const handleBack = () => {
    navigate('/projects-planner');
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading...</Typography>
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
        <Typography variant="h6">Task not found</Typography>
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
          <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>
          <Typography variant="h4" component="h1" fontWeight="bold">
            {taskData.title}
          </Typography>
        </Box>
        {getStatusChip(taskData.status)}
      </Box>

      <Grid container spacing={3}>
        {/* Main Task Information */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BusinessIcon />
              Project Information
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

          {/* Task Points Management */}
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h5" gutterBottom>
                Task Points Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setOpenMainPointDialog(true)}
                color="primary"
              >
                Add Main Point
              </Button>
            </Box>

            {taskData.main_points && taskData.main_points.length > 0 ? (
              <Box>
                {taskData.main_points.map((mainPoint) => (
                  <Card key={mainPoint.id} variant="outlined" sx={{ mb: 2 }}>
                    <CardContent>
                      {/* Main Point Header */}
                      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Box display="flex" alignItems="center" gap={2}>
                          <IconButton
                            onClick={() => toggleExpandPoint(mainPoint.id)}
                            size="small"
                          >
                            {expandedPoints[mainPoint.id] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                          </IconButton>
                          <Typography variant="h6" fontWeight="bold">
                            {mainPoint.title}
                          </Typography>
                          {getProgressChip(mainPoint.progress)}
                        </Box>
                        <Box>
                          <IconButton
                            onClick={() => handleEditMainPoint(mainPoint)}
                            size="small"
                            color="primary"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            onClick={() => handleDeleteMainPoint(mainPoint.id)}
                            size="small"
                            color="error"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </Box>

                      {/* Main Point Details */}
                      <Collapse in={expandedPoints[mainPoint.id]}>
                        <Grid container spacing={2} mb={2}>
                          <Grid item xs={6} sm={3}>
                            <Typography variant="caption" color="text.secondary">Manager</Typography>
                            <Typography variant="body2">
                              {mainPoint.manager?.name || 'Not Assigned'}
                            </Typography>
                          </Grid>
                          <Grid item xs={6} sm={3}>
                            <Typography variant="caption" color="text.secondary">Assigned To</Typography>
                            <Typography variant="body2">
                              {mainPoint.assigned?.name || 'Not Assigned'}
                            </Typography>
                          </Grid>
                          <Grid item xs={6} sm={3}>
                            <Typography variant="caption" color="text.secondary">Start Date</Typography>
                            <Typography variant="body2">
                              {formatDate(mainPoint.start_date)}
                            </Typography>
                          </Grid>
                          <Grid item xs={6} sm={3}>
                            <Typography variant="caption" color="text.secondary">End Date</Typography>
                            <Typography variant="body2">
                              {formatDate(mainPoint.end_date)}
                            </Typography>
                          </Grid>
                        </Grid>

                        {/* Sub Points Section */}
                        <Box mt={2}>
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                            <Typography variant="subtitle1" fontWeight="medium">
                              Sub Points ({mainPoint.sub_points?.length || 0})
                            </Typography>
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<AddIcon />}
                              onClick={() => {
                                setSelectedMainPointId(mainPoint.id);
                                setOpenSubPointDialog(true);
                              }}
                            >
                              Add Sub Point
                            </Button>
                          </Box>

                          {mainPoint.sub_points && mainPoint.sub_points.length > 0 ? (
                            <TableContainer component={Paper} variant="outlined">
                              <Table size="small">
                                <TableHead>
                                  <TableRow>
                                    <TableCell>Title</TableCell>
                                    <TableCell>Assigned To</TableCell>
                                    <TableCell>Progress</TableCell>
                                    <TableCell>End Date</TableCell>
                                    <TableCell align="center">Actions</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {mainPoint.sub_points.map((subPoint) => (
                                    <TableRow key={subPoint.id}>
                                      <TableCell>{subPoint.title}</TableCell>
                                      <TableCell>{subPoint.assigned?.name || 'Not Assigned'}</TableCell>
                                      <TableCell>{getProgressChip(subPoint.progress)}</TableCell>
                                      <TableCell>{formatDate(subPoint.end_date)}</TableCell>
                                      <TableCell align="center">
                                        <IconButton
                                          size="small"
                                          color="primary"
                                          onClick={() => handleEditSubPoint(subPoint, mainPoint.id)}
                                        >
                                          <EditIcon />
                                        </IconButton>
                                        <IconButton
                                          size="small"
                                          color="error"
                                          onClick={() => handleDeleteSubPoint(mainPoint.id, subPoint.id)}
                                        >
                                          <DeleteIcon />
                                        </IconButton>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          ) : (
                            <Typography variant="body2" color="text.secondary" textAlign="center" py={2}>
                              No sub points added yet
                            </Typography>
                          )}
                        </Box>
                      </Collapse>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                No main points added yet. Click "Add Main Point" to get started.
              </Typography>
            )}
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
      </Grid>

      {/* Main Point Dialog */}
      <Dialog open={openMainPointDialog} onClose={() => setOpenMainPointDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingMainPoint ? 'Edit Main Point' : 'Add New Main Point'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Point Title"
                value={mainPointForm.title}
                onChange={(e) => setMainPointForm({...mainPointForm, title: e.target.value})}
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Manager</InputLabel>
                <Select
                  value={mainPointForm.manager_id}
                  onChange={(e) => setMainPointForm({...mainPointForm, manager_id: e.target.value})}
                  label="Manager"
                >
                  {allEmployees.map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Assigned To</InputLabel>
                <Select
                  value={mainPointForm.assigned_to}
                  onChange={(e) => setMainPointForm({...mainPointForm, assigned_to: e.target.value})}
                  label="Assigned To"
                >
                  {allEmployees.map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="date"
                label="Given Date"
                InputLabelProps={{ shrink: true }}
                value={mainPointForm.given_date}
                onChange={(e) => setMainPointForm({...mainPointForm, given_date: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="date"
                label="Start Date"
                InputLabelProps={{ shrink: true }}
                value={mainPointForm.start_date}
                onChange={(e) => setMainPointForm({...mainPointForm, start_date: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="date"
                label="End Date"
                InputLabelProps={{ shrink: true }}
                value={mainPointForm.end_date}
                onChange={(e) => setMainPointForm({...mainPointForm, end_date: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <FormControl fullWidth>
                <InputLabel>Progress</InputLabel>
                <Select
                  value={mainPointForm.progress}
                  onChange={(e) => setMainPointForm({...mainPointForm, progress: e.target.value})}
                  label="Progress"
                >
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="on_hold">On Hold</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="number"
                label="Estimated Hours"
                value={mainPointForm.estimated_time}
                onChange={(e) => setMainPointForm({...mainPointForm, estimated_time: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <FormControl fullWidth>
                <InputLabel>Signed Off by Manager</InputLabel>
                <Select
                  value={mainPointForm.signed_off_by_manager}
                  onChange={(e) => setMainPointForm({...mainPointForm, signed_off_by_manager: e.target.value})}
                  label="Signed Off by Manager"
                >
                  <MenuItem value="yes">Yes</MenuItem>
                  <MenuItem value="no">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenMainPointDialog(false)}>Cancel</Button>
          <Button onClick={handleMainPointSubmit} variant="contained">
            {editingMainPoint ? 'Update' : 'Add'} Point
          </Button>
        </DialogActions>
      </Dialog>

      {/* Sub Point Dialog */}
      <Dialog open={openSubPointDialog} onClose={() => setOpenSubPointDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingSubPoint ? 'Edit Sub Point' : 'Add New Sub Point'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Sub Point Title"
                value={subPointForm.title}
                onChange={(e) => setSubPointForm({...subPointForm, title: e.target.value})}
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Manager</InputLabel>
                <Select
                  value={subPointForm.manager_id}
                  onChange={(e) => setSubPointForm({...subPointForm, manager_id: e.target.value})}
                  label="Manager"
                >
                  {allEmployees.map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Assigned To</InputLabel>
                <Select
                  value={subPointForm.assigned_to}
                  onChange={(e) => setSubPointForm({...subPointForm, assigned_to: e.target.value})}
                  label="Assigned To"
                >
                  {allEmployees.map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="date"
                label="Given Date"
                InputLabelProps={{ shrink: true }}
                value={subPointForm.given_date}
                onChange={(e) => setSubPointForm({...subPointForm, given_date: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="date"
                label="Start Date"
                InputLabelProps={{ shrink: true }}
                value={subPointForm.start_date}
                onChange={(e) => setSubPointForm({...subPointForm, start_date: e.target.value})}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                type="date"
                label="End Date"
                InputLabelProps={{ shrink: true }}
                value={subPointForm.end_date}
                onChange={(e) => setSubPointForm({...subPointForm, end_date: e.target.value})}
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Progress</InputLabel>
                <Select
                  value={subPointForm.progress}
                  onChange={(e) => setSubPointForm({...subPointForm, progress: e.target.value})}
                  label="Progress"
                >
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="on_hold">On Hold</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="number"
                label="Estimated Hours"
                value={subPointForm.estimated_time}
                onChange={(e) => setSubPointForm({...subPointForm, estimated_time: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSubPointDialog(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleSubPointSubmit} variant="contained" color="primary">
            {editingSubPoint ? 'Update' : 'Add'} Sub Point
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}