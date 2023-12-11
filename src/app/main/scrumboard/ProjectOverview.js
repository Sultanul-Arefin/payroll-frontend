import { Card, Divider } from "@mui/material";
import React, { useState } from "react";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import VisibilityIcon from "@mui/icons-material/Visibility";

export default function ProjectOverview({ overviews, activities, totalTask }) {
  const [modal, setModal] = useState("");
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 2,
    borderRadius: 2,
  };
  const [open, setOpen] = React.useState(false);
  const handleOpen = (data) => {
    setOpen(true);
    setModal(data);
  };
  const handleClose = () => setOpen(false);
  return (
    <div>
      <Card className="p-16 h-full min-w-[350px] min-h-[80vh]">
        <div className="flex justify-between">
          <p className="text-xl font-semibold">Project Overview</p>
          <p className="text-xl font-semibold">{overviews[0]?.task_count}/{totalTask}</p>
        </div>
        <Divider className="my-8" />
        <div className="flex flex-col gap-8">
          {overviews.map((ov, i) => (
            <div key={i}>
              <div className="flex justify-between">
                <p>{ov?.column}</p>
                <p>{ov?.percentage} %</p>
              </div>
              <div className="h-12 w-full bg-gray-300 rounded relative mt-8">
                <div
                  className={`h-12 rounded absolute`}
                  style={{
                    width: `${ov.percentage}%`,
                    backgroundColor: `${ov.color}`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <p className="text-xl font-semibold">Activity</p>
          <Divider className="my-8" />
          <div className="flex flex-col gap-6">
            {activities.map((a, i) => (
              <div
                key={i}
                onClick={() => handleOpen(a)}
                className="flex items-center justify-between gap-6 p-6 shadow rounded cursor-pointer"
              >
                <div>
                  <p>{a?.data?.title}</p>
                  <Divider className="my-4" />
                  <div className="flex items-center gap-4">
                    <p>{a?.data?.action_by?.name}</p>
                    <Divider />
                    <p>{a?.data?.action_at}</p>
                  </div>
                </div>
                <VisibilityIcon className="text-navy" />
              </div>
            ))}
          </div>
          {/* details modal  */}
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <div className="flex gap-6 p-6">
                <AccessTimeFilledIcon className="text-navy" />
                <div>
                  <p>{modal?.data?.title}</p>
                  <p>{modal?.data?.description}</p>
                  <Divider className="my-4" />
                  <div className="flex items-center gap-4">
                    <p>{modal?.data?.action_by?.name}</p>
                    <Divider />
                    <p>{modal?.data?.action_at}</p>
                  </div>
                </div>
              </div>
            </Box>
          </Modal>
        </div>
      </Card>
    </div>
  );
}
