import { Paper } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function HelpArticleDetails() {
  const { id } = useParams();
  const [data, setData] = useState({});
  const [loader, setLoader] = useState(false);
  //get modules
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/help-article/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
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
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="p-24 m-24">
      {loader ? (
        <Loader />
      ) : (
        <Paper className="p-24">
          <h2 className="font-semibold text-navy">{data?.title}</h2>
          <div className="mt-12" dangerouslySetInnerHTML={{ __html: data?.body }} />
        </Paper>
      )}
    </div>
  );
}
