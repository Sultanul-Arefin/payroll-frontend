import React from "react";
import { Button, Card, Divider, TextField, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function AddNewProject() {
  const {t} = useTranslation();
  const [addProjectTitle, setAddProjectTitle] = useState(false);
  const navigate = useNavigate();
  //handle add projects
  const handleAddProject = (e) => {
    e.preventDefault();
    const project_title = e.target.project_title.value;
    const project_description = e.target.project_description.value;
    const postData = { project_title, project_description };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`${process.env.REACT_APP_API_ROOT}/projects`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          navigate("/projects");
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
    <div className="p-24">
      {addProjectTitle ? (
        <Card className="p-24 sm:w-1/2">
          <form onSubmit={handleAddProject} className="flex flex-col gap-16">
            <TextField
              label={t("ProjectTitle")}
              name="project_title"
              className="w-full"
              required
            />
            <TextField
              label={t("ProjectDescription")}
              name="project_description"
              className="w-full"
              required
            />
            <div className="flex gap-2">
              <Button
                color="secondary"
                variant="contained"
                type="submit"
                size="small"
              >
                {t('Add')}
              </Button>
              <Button
                color="error"
                variant="contained"
                onClick={() => setAddProjectTitle(false)}
                size="small"
              >
                <CloseIcon />
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div
          className="flex gap-4 items-center cursor-pointer"
          onClick={() => setAddProjectTitle(true)}
        >
          <Typography variant="h5" className="font-bold">
            {t('UntitledProject')}
          </Typography>
          <RemoveRedEyeIcon />
        </div>
      )}
      <Divider className="my-16" />
    </div>
  );
}
