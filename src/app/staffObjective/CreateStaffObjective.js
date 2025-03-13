import {
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function CreateStaffObjective() {
  const {t} = useTranslation();
  const token = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const [postLoader, setPostLoader] = useState(false);
  const [admins, setAdmins] = useState([]);
  const [employees, setEmployees] = useState([]);
  //manage data
  const [adminId, setAdminId] = useState("");
  const [userId, setUserId] = useState("");
  const [reviewDocs, setReviewDocs] = useState("");
  //get admins
  useEffect(() => {
    let url = `${process.env.REACT_APP_API_ROOT}/user?is_admin=1`;
    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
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
        setAdmins(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //get employees
  useEffect(() => {
    let url = `${process.env.REACT_APP_API_ROOT}/user`;
    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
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
        setEmployees(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  //Create Staff Objective
  const handleCreateStaffObjective = (e) => {
    setPostLoader(true);
    e.preventDefault();
    const form = e.target;
    const review_date = form.review_date.value;
    const meeting_details = form.meeting_details.value;
    const review_notes = form.review_notes.value;
    const official_review_notes = form.official_review_notes.value;
    // console.log(
    //   review_date,
    //   meeting_details,
    //   review_notes,
    //   official_review_notes,
    //   adminId,
    //   userId,
    //   reviewDocs
    // );
    const formdata = new FormData();
    formdata.append("user_id", adminId);
    formdata.append("review_by", userId);
    formdata.append("review_date", review_date);
    formdata.append("meeting_details", meeting_details);
    formdata.append("review_notes", review_notes);
    formdata.append("official_review_notes", official_review_notes);
    formdata.append("review_document", reviewDocs);

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formdata,
    };
    fetch(`${process.env.REACT_APP_API_ROOT}/staff-objective`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        console.log(jsonResponse);
        if (jsonResponse.status === "200") {
          toast.success(jsonResponse.message);
          setPostLoader(false);
          navigate("/employee_objective")
        } else if (jsonResponse.status === "error") {
          setPostLoader(false);
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        } else if (jsonResponse.status === "403") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <Paper className="m-24 p-24">
      <h2 className="text-xl font-semibold text-navy">
        {t("CreateStaff")}
      </h2>
      <form onSubmit={handleCreateStaffObjective}>
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div>
            <p>{t("SelectDate")}</p>
            <TextField
              name="review_date"
              type="Date"
              fullWidth
              className="mt-8"
            />
          </div>
          <div>
            <p>{t("SelectEmployee")}</p>
            <FormControl fullWidth className="mt-8">
              <Select
                defaultValue=""
                labelId="leave-label"
                name="leave_type"
                id="leave_type"
                onChange={(e) => setAdminId(e.target.value)}
              >
                {employees?.map((s) => (
                  <MenuItem key={s?.id} value={s?.id}>
                    {s?.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <div>
            <p>{t("ReviewBy")}</p>
            <FormControl fullWidth className="mt-8">
              <Select
                defaultValue=""
                labelId="leave-label"
                name="leave_type"
                id="leave_type"
                onChange={(e) => setUserId(e.target.value)}
              >
                {admins?.map((s) => (
                  <MenuItem key={s?.id} value={s?.id}>
                    {s?.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <div>
            <p>{t("MeetingDetails")}</p>
            <TextField
              name="meeting_details"
              type="text"
              fullWidth
              className="mt-8"
            />
          </div>
          <div>
            <p>{t("ReviewNote")}</p>
            <TextField
              name="review_notes"
              type="text"
              fullWidth
              className="mt-8"
            />
          </div>
          <div>
            <p>{t("OfficialReview")}</p>
            <TextField
              name="official_review_notes"
              type="text"
              fullWidth
              className="mt-8"
            />
          </div>
          <div>
            <p>{t("ReviewDocument")}</p>
            <TextField
              type="file"
              accept=".pdf, .doc, .docx"
              fullWidth
              className="mt-8"
              onChange={(e) => setReviewDocs(e.target.files[0])}
            />
          </div>
        </div>
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          className="mt-16 flex items-center gap-8"
        >
          {t("Save")}
          {postLoader && <CircularProgress size={16} color="inherit" />}
        </Button>
      </form>
    </Paper>
  );
}
