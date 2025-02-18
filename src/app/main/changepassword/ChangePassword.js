import { Button, Paper, TextField } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export default function ChangePassword() {
  const{t}=useTranslation();
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [postLoading, setPostLoading] = useState(false);
  const token = localStorage.getItem("accessToken");
  const navigate = useNavigate();

  //add department function
  const handleChangePassword = () => {
    setPostLoading(true);
    if (newPass !== confirmPass) {
      toast.error("New password and confirm password did not match!");
      setPostLoading(false);
      return;
    }
    const postData = {
      current_password: currentPass,
      new_password: newPass,
    };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/change-password`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setPostLoading(false);
          navigate("/home");
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setPostLoading(false);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <section className="m-24 p-24 md:flex md:flex-col md:justify-center md:items-center">
      <Paper className="p-24 flex flex-col gap-16 mt-16 md:w-1/2">
        <h2 className="text-xl font-semibold text-navy">{t("ChangePassword")}</h2>
        <TextField
          onChange={(e) => setCurrentPass(e.target.value)}
          fullWidth
          label={t("EnterCurrentPassword")}
        />
        <TextField
          onChange={(e) => setNewPass(e.target.value)}
          fullWidth
          label={t("EnterNewPassword")}
        />
        <TextField
          onChange={(e) => setConfirmPass(e.target.value)}
          fullWidth
          label={t("ConfirmNewPassword")}
        />
        <Button
          onClick={handleChangePassword}
          variant="contained"
          color="secondary"
          disabled={
            postLoading ||
            newPass === "" ||
            currentPass === "" ||
            confirmPass === ""
          }
        >
          {t("UpdatePassword")}
        </Button>
      </Paper>
    </section>
  );
}
