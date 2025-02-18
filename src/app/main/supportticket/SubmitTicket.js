import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { useTransform } from "framer-motion";

export default function SubmitTicket() {
  const{t}=useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [pages, setPages] = useState([]);
  const [moduleId, setModuleId] = useState("");
  const [pageId, setPageId] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);
  //get modules
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/help-article-category`,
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
        setModules(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //get page name
  useEffect(() => {
    if (moduleId) {
      fetch(
        `${process.env.REACT_APP_API_ROOT}/help-articles?help_article_category_id=${moduleId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )
        .then((res) => res.json())
        .then((data) => setPages(data.data));
    }
  }, [moduleId]);

  //add ticket
  const handleAddTicket = () => {
    setLoader(true);
    // const formData = new FormData();
    // formData.append("category_id", moduleId);
    // formData.append("subject", subject);
    // formData.append("help_article_id", pageId);
    // formData.append("message", message);
    const postData = {
      category_id: moduleId,
      subject: subject,
      help_article_id: pageId,
      message: message,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/support-tickets`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate("/support_ticket");
          setLoader(false);
          toast.success(jsonResponse.message);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <section className="flex justify-center">
      <Paper className="w-full lg:w-1/2 p-24 m-24">
        <p className="text-xl font-bold mb-16">{t("SubmitTicket")}</p>
        <div className="flex flex-col gap-16">
          <TextField
            onChange={(e) => setSubject(e.target.value)}
            name="Enter Subject"
            label={t("EnterSubject")}
            fullWidth
          />
          <FormControl fullWidth className="">
            <InputLabel id="select-module">{t("SelectModule")}</InputLabel>
            <Select
              defaultValue=""
              labelId="select-module"
              id="select-module"
              name="select-module"
              label={t("SelectModule")}
              onChange={(e) => setModuleId(e.target.value)}
            >
              {modules.map((m) => (
                <MenuItem key={m?.id} value={m?.id}>
                  {m?.category_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth className="" disabled={pages.length === 0}>
            <InputLabel id="select-module">{t("SelectPageName")}</InputLabel>
            <Select
              defaultValue=""
              labelId="select-module"
              id="select-module"
              name="select-module"
              label={t("SelectPageName")}
              onChange={(e) => setPageId(e.target.value)}
            >
              {pages.map((m) => (
                <MenuItem key={m?.id} value={m?.id}>
                  {m?.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            onChange={(e) => setMessage(e.target.value)}
            name="Enter Message"
            label={t("EnterMessage")}
            fullWidth
          />
        </div>
        <div className="flex justify-center mt-16  gap-8">
          <Button
            onClick={handleAddTicket}
            variant="contained"
            color="secondary"
            disabled={
              moduleId === "" ||
              pageId === "" ||
              subject === "" ||
              message === "" ||
              loader === true
            }
          >
            {loader ? "Loading" : t("Submit")}
          </Button>
          <Button variant="contained" color="error">
            {t("Cancel")}
          </Button>
        </div>
      </Paper>
    </section>
  );
}
