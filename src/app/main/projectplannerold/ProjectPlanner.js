import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  Box,
  Typography
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import Loader from "src/components/Loader";
import ActionPopover from "./ActionPopover";
import CreateModal from "./CreateModal";
import UpdateModal from "./UpdateModal";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
export default function ProjectPlanner() {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popover, setPopover] = useState({ isOpen: false, taskId: null, anchorEl: null });
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/staff-tasks`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.status === 401) {
        navigate("/sign-in");
      } else {
        const jsonData = await response.json();
        setData(jsonData.data || []);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [accessToken, navigate]);

  const handleActionClick = (event, taskId) => {
    event.stopPropagation();
    setPopover({
      isOpen: true,
      taskId,
      anchorEl: event.currentTarget
    });
  };

  const handlePopoverClose = () => {
    setPopover({ isOpen: false, taskId: null, anchorEl: null });
  };

  const handleEdit = () => {
    console.log("Edit task:", popover.taskId);
    setUpdateModalOpen(true);
    // Don't close popover here, we'll close it when the modal closes
  };

  const handleDelete = async () => {
    console.log("Delete task:", popover.taskId);
    
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/staff-tasks/${popover.taskId}`,
          {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.ok) {
          setData(prevData => prevData.filter(task => task.id !== popover.taskId));
          toast.success("Task deleted successfully");
        } else {
          toast.error("Failed to delete task");
        }
      } catch (error) {
        console.error("Error deleting task:", error);
      }
    }
    handlePopoverClose();
  };

  const handleTaskCreated = () => {
    fetchData();
  };

  const handleTaskUpdated = () => {
    fetchData();
    handlePopoverClose();
  };

  const handleUpdateModalClose = () => {
    setUpdateModalOpen(false);
    handlePopoverClose();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusChip = (status) => {
    const isActive = status === 1;
    return (
      <Chip
        label={isActive ? "Active" : "Inactive"}
        color={isActive ? "success" : "default"}
        size="small"
        variant="outlined"
      />
    );
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Project Planner
          </Typography>
        </Box>
        <Loader />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          {t("ProjectPlanner")}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateModalOpen(true)}
          className="bg-navy text-white hover:bg-navy hover:text-white"
        >
          {t("CreateStaffTask")}
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table sx={{ minWidth: 650 }} aria-label="staff tasks table">
          <TableHead className="bg-navy">
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                {t("Title")}
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                {t("Manager")}
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                {t("StartDate")}
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
               {t("EndDate")}
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                {t("Status")}
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                {t("Employees")}
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">
                {t("Action")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((task) => (
              <TableRow 
                key={task.id}
                sx={{
                  '&:hover': {
                    backgroundColor: '#f5f5f5'
                  }
                }}
              >
                <TableCell 
                  component="th" 
                  scope="row"
                  sx={{ 
                    borderBottom: '2px solid #e0e0e0',
                    fontWeight: 'medium'
                  }}
                >
                  {task.title}
                </TableCell>
                <TableCell
                  sx={{ 
                    borderLeft: '2px solid #e0e0e0',
                    borderBottom: '2px solid #e0e0e0'
                  }}
                >
                  {task.manager ? task.manager.name : "Not Assigned"}
                </TableCell>
                <TableCell
                  sx={{ 
                    borderLeft: '2px solid #e0e0e0',
                    borderBottom: '2px solid #e0e0e0'
                  }}
                >
                  {formatDate(task.start_date)}
                </TableCell>
                <TableCell
                  sx={{ 
                    borderLeft: '2px solid #e0e0e0',
                    borderBottom: '2px solid #e0e0e0'
                  }}
                >
                  {formatDate(task.end_date)}
                </TableCell>
                <TableCell
                  sx={{ 
                    borderLeft: '2px solid #e0e0e0',
                    borderBottom: '2px solid #e0e0e0'
                  }}
                >
                  {getStatusChip(task.status)}
                </TableCell>
                <TableCell
                  sx={{ 
                    borderLeft: '2px solid #e0e0e0',
                    borderBottom: '2px solid #e0e0e0'
                  }}
                >
                  <Box display="flex" flexWrap="wrap" gap={0.5}>
                    {task.employees.slice(0, 2).map((employee) => (
                      <Chip
                        key={employee.id}
                        label={employee.name}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                    {task.employees.length > 2 && (
                      <Chip
                        label={`+${task.employees.length - 2} more`}
                        size="small"
                        variant="outlined"
                      />
                    )}
                  </Box>
                </TableCell>
                <TableCell
                  sx={{ 
                    borderLeft: '2px solid #e0e0e0',
                    borderBottom: '2px solid #e0e0e0'
                  }}
                  align="center"
                >
                  <MoreVertIcon
                    onClick={(e) => handleActionClick(e, task.id)}
                    sx={{
                      cursor: 'pointer',
                      color: '#1e40af',
                      '&:hover': {
                        color: '#1d4ed8'
                      }
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {data.length === 0 && (
          <Box textAlign="center" py={4}>
            <Typography variant="body1" color="text.secondary">
              {t("NoStaffTasksFund")}
            </Typography>
          </Box>
        )}
      </TableContainer>

      {/* Action Popover */}
      <ActionPopover
        isOpen={popover.isOpen}
        onClose={handlePopoverClose}
        onEdit={handleEdit}
        onDelete={handleDelete}
        anchorEl={popover.anchorEl}
        taskId={popover.taskId}
      />

      {/* Create Modal */}
      <CreateModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onTaskCreated={handleTaskCreated}
      />

      {/* Update Modal */}
      <UpdateModal
        isOpen={updateModalOpen}
        onClose={handleUpdateModalClose}
        onTaskUpdated={handleTaskUpdated}
        taskId={popover.taskId}
      />
    </Box>
  );
}