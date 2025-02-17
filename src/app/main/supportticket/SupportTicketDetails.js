import { Paper } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";

export default function SupportTicketDetails() {
  const{t}=useTranslation();
  const { id } = useParams();
  const [data, setData] = useState({});
  const [loader, setLoader] = useState(false);
  //get modules
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/support-ticket/${id}`,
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
    <section className="p-24 m-24">
      {loader ? (
        <Loader />
      ) : (
        <Paper className="p-24">
          <p className="text-xl font-bold text-navy">{t("SupportTicketDetails")}</p>
          <div className="grid sm:grid-cols-2 gap-16 mt-16">
            <p>
              <span className="font-semibold">{t("TicketDate")}:</span> {data?.created_at}
            </p>
            <p>
              <span className="font-semibold">{t("Subject")}:</span> {data?.subject}
            </p>
            <p>
              <span className="font-semibold">{t("PageName")}:</span> {data?.page_name}
            </p>
          </div>
        </Paper>
      )}
    </section>
  );
}
