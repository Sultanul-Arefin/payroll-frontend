import { Button, Divider, Paper, TextField } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function DedicatedSocialReport() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    setLoading(true);
    e.preventDefault();
    const user_name = e.target.user_name.value;
    const country_name = e.target.country_name.value;
    const formData = new FormData();
    formData.append("user_name", user_name);
    formData.append("country_name", country_name);
    formData.append("file_name", file);
    fetch(
      `${process.env.REACT_APP_API_ROOT}/upload-dedicated-digital-social-report`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      }
    )
      .then((res) => res.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "200") {
          toast.success(jsonResponse.message);
          e.target.reset();
          setFile(null);
          setLoading(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            console.error(jsonResponse.message);
            setLoading(false);
            toast.error(jsonResponse.message);
          }
        }
      });
  };
  return (
    <section className="m-24 p-24 md:flex flex-col justify-center items-center">
      <div className="md:w-1/2">
        <h2 className="text-xl font-semibold text-navy">
          Upload your dedicated Government Social Report Format
        </h2>
        <Divider className="my-16" />
        <p className="">
          Upload your dedicated Government Social Report Format here,clicking
          upload will send it to softdrive on receipt. Softdrive will install
          your dedicated country Government Social Report Format into your
          software. SoftDrive will update you on the installation progress by
          email.
        </p>
        <Paper className="mt-24 p-24">
          <form className="flex flex-col gap-12" onSubmit={handleSubmit}>
            <TextField required name="user_name" fullWidth label="User Name" />
            <TextField
              required
              name="country_name"
              fullWidth
              label="Enter Country"
            />
            <TextField
              required
              onChange={(e) => setFile(e.target.files[0])}
              fullWidth
              type="file"
            />
            <Button
              className="flex gap-4 items-center"
              variant="contained"
              color="secondary"
              type="submit"
              disabled={loading}
            >
              Upload
              {loading && <MoonLoader size={14} />}
            </Button>
            <p className="font-semibold">
              User name and Password will be emailed to the employee.
            </p>
          </form>
        </Paper>
      </div>
    </section>
  );
}
