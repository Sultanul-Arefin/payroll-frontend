import React from "react";
import { Link } from "react-router-dom";
import {
  Popover,
  MenuItem
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from "react-i18next";

export default function ActionPopover({ isOpen, onClose, onEdit, onDelete, anchorEl, taskId }) {
const { t } = useTranslation();
  return (
    <Popover
      open={isOpen}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      sx={{ boxShadow: 0 }}
    >
      <MenuItem
        className="p-8"
        component={Link}
        to={`/projects_planner/${taskId}`}
        onClick={onClose}
      >
        <VisibilityIcon className="mr-5 text-navy" sx={{ color: '#1e3a8a' }} />
        {t("View")}
      </MenuItem>
      
      <MenuItem
        className="p-8"
        onClick={onEdit}
      >
        <EditIcon className="mr-5 text-yellow-800" sx={{ color: '#92400e' }} />
        {t("Update")}
      </MenuItem>

      <MenuItem
        className="p-8"
        onClick={onDelete}
      >
        <DeleteIcon className="mr-5 text-red-500" sx={{ color: '#ef4444' }} />
        {t("Delete")}
      </MenuItem>
    </Popover>
  );
}