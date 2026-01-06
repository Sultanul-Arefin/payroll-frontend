import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Typography } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import NewBoardItem from "./NewBoardItem";
import Loader from "../../../components/Loader";
import ProjectItem from "./ProjectItem";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AuthContext } from "src/app/context/AuthProvider";
import YouTubeIcon from "@mui/icons-material/YouTube";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";



export default function Projects() {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(2);
  const { videos } = useContext(AuthContext);
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
  
    const handleClickOpenDocs = (d) => {
      setOpenDocs(true);
    };
  
    const handleCloseDocs = () => {
      setOpenDocs(false);
    };

  const navigate = useNavigate();
  //get projects
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/projects?status=${status}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setData(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, [status]);
  return (
    <div className="flex flex-col items-center container p-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.1 } }}
        className="flex items-center gap-8"
      >
        <Typography className="text-3xl md:text-6xl font-extrabold tracking-tight leading-7 sm:leading-10 text-center">
          {t("ProjectManagement")}
        </Typography>
        <Button
          component={Link}
          variant="contained"
          onClick={handleClickOpenDocs}
        >
          <QuestionMarkIcon color="error" />
        </Button>
        {videos !== null && (
          <Button target="_blank" component={Link} to={videos[10]?.video_link}>
            <YouTubeIcon color="error" />
          </Button>
        )}

        {/* help doc informations */}
        <Dialog
          open={openDocs}
          onClose={handleCloseDocs}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">
            Project Management
          </DialogTitle>

          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              <p>
                <span className="font-semibold">Purpose:</span> <br />
                To allow managers or team leaders to create, organize, and monitor
                projects and their associated tasks, including tracking progress,
                assigning employees, and managing timelines.
              </p>

              <p className="font-semibold mt-6">Procedure</p>

              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="font-semibold">Step 1:</span> Go to Projects → Project
                  Management
                </li>

                <li>
                  <span className="font-semibold">Step 2:</span> Create a New Project
                  <ul className="list-disc pl-5 mt-1">
                    <li>Click the ( + ) icon</li>
                    <li>Enter Project Title</li>
                    <li>Enter Project Description</li>
                    <li>Click <span className="font-semibold">Add</span> to save the project</li>
                  </ul>
                </li>

                <li>
                  <span className="font-semibold">Step 3:</span> Add Tasks Under the Project
                  <ul className="list-disc pl-5 mt-1">
                    <li>Click on the created Project Title</li>
                    <li>Enter Task Title and click <span className="font-semibold">Add</span></li>
                  </ul>
                </li>

                <li>
                  <span className="font-semibold">Step 4:</span> View and Edit Task Details
                  <ul className="list-disc pl-5 mt-1">
                    <li>Click the <span className="font-semibold">Details</span> button</li>
                    <li>Task Description</li>
                    <li>Participants</li>
                    <li>Project Time (Start & End)</li>
                    <li>Estimated Time (Hours)</li>
                    <li>Attachment File</li>
                    <li>Comments</li>
                  </ul>
                </li>

                <li>
                  <span className="font-semibold">Step 5:</span> Update Task Progress
                  <ul className="list-disc pl-5 mt-1">
                    <li>Status: Backlog / In Progress / Completed / Cancelled</li>
                    <li>Percentage: 25%, 50%, 100%, etc.</li>
                    <li>Click <span className="font-semibold">Update</span></li>
                  </ul>
                </li>

                <li>
                  <span className="font-semibold">Step 6:</span> Filter Projects by Status
                  <ul className="list-disc pl-5 mt-1">
                    <li>Processing – Ongoing projects</li>
                    <li>Completed – Finished projects</li>
                    <li>Cancelled – Stopped projects</li>
                  </ul>
                </li>

                <li>
                  <span className="font-semibold">Step 7:</span> Task Drag & Drop
                  <ul className="list-disc pl-5 mt-1">
                    <li>
                      Drag tasks between columns (Backlog → In Progress → Completed)
                    </li>
                    <li>Task status updates visually and instantly</li>
                  </ul>
                </li>
              </ul>
            </DialogContentText>
          </DialogContent>

          <DialogActions>
            <Button onClick={handleCloseDocs}>Close</Button>
          </DialogActions>
        </Dialog>
      </motion.div>

      <div className="w-full flex justify-center gap-8 mt-32 md:mt-64">
        <Button
          onClick={() => setStatus(2)}
          className={`hover:bg-navy hover:text-white ${
            status === 2 ? "bg-navy text-white" : "bg-transparent text-navy"
          }`}
        >
          {t("Processing")}
        </Button>
        <Button
          onClick={() => setStatus(1)}
          className={`hover:bg-navy hover:text-white ${
            status === 1 ? "bg-navy text-white" : "bg-transparent text-navy"
          }`}
        >
          {t("Completed")}
        </Button>
        <Button
          onClick={() => setStatus(0)}
          className={`hover:bg-navy hover:text-white ${
            status === 0 ? "bg-navy text-white" : "bg-transparent text-navy"
          }`}
        >
          {t("Cancelled")}
        </Button>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <motion.div
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mt-32 md:mt-64"
        >
          {data?.map((board, i) => (
            <motion.div className="min-w-288 min-h-360" key={i}>
              <ProjectItem setStatus={setStatus} board={board} key={i} />
            </motion.div>
          ))}
          {status === 2 && (
            <motion.div className="min-w-288 min-h-360">
              <NewBoardItem />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );

}
