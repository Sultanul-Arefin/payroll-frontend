import { Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import NewBoardItem from "./NewBoardItem";
import Loader from "../../../components/Loader";
import ProjectItem from "./ProjectItem";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Projects() {
  const {t}= useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  //get projects
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch("https://tellpe.com/api/v1/projects", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        const jsonData = await response.json();
        setData(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col items-center container p-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.1 } }}
          >
            <Typography className="mt-16 text-3xl md:text-6xl font-extrabold tracking-tight leading-7 sm:leading-10 text-center">
              {t('ProjectManagement')}
            </Typography>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mt-32 md:mt-64"
          >
            {data.map((board, i) => (
              <motion.div className="min-w-288 min-h-360" key={i}>
                <ProjectItem board={board} key={i} />
              </motion.div>
            ))}

            <motion.div className="min-w-288 min-h-360">
              <NewBoardItem />
            </motion.div>
          </motion.div>
        </div>
      )}
    </>
  );
}
