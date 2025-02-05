import { Button, Typography } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import NewBoardItem from "./NewBoardItem";
import Loader from "../../../components/Loader";
import ProjectItem from "./ProjectItem";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AuthContext } from "src/app/context/AuthProvider";
import YouTubeIcon from "@mui/icons-material/YouTube";


export default function Projects() {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(2);
  const { videos } = useContext(AuthContext);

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
        {videos !== null && (
          <Button target="_blank" component={Link} to={videos[10]?.video_link}>
            <YouTubeIcon color="error" />
          </Button>
        )}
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
