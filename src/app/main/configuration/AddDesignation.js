import React, { useState } from "react";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
// import PostHeader from "src/helpers/PostHeader";
import { Button, Card, CircularProgress, TextField } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useQuery } from "@tanstack/react-query";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function AddDesignation() {
  const { t } = useTranslation();
  const token = localStorage.getItem("accessToken");
  const [postloading, setPostLoading] = useState(false);
  const navigate = useNavigate();
  const [updatedDesignation, setUpdatedDesignation] = useState("");
  //update name area
  const [updateArea, setUpdateArea] = useState({
    target: null,
    status: false,
  });
  const handleUpdateArea = (id) => {
    setUpdateArea({
      target: id,
      status: true,
    });
  };

  //get all designation
  const { isLoading, isError, data, error, refetch } = useQuery(
    ["designation"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/designation`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    if (response.status === 401) {
      navigate("/sign-in");
    }
    return response.json();
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return console.error(isError.message);
  }
  //handle Update Designation
  const handleUpdateDesignation = (id) => {
    const postData = { company_id: id, name: updatedDesignation };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/designation/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
          setUpdateArea({
            status: false,
          });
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

  //add department function
  const handleAddDesignation = (e) => {
    setPostLoading(true);
    e.preventDefault();
    const name = e.target.designation_name.value;
    const postData = { name };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/designation`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          refetch();
          setPostLoading(false);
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
    <div className="p-24 md:flex gap-16">
      <Card className="h-fit md:w-1/3">
        <form
          onSubmit={handleAddDesignation}
          className="p-24 flex flex-col gap-10"
        >
          <p className="font-semibold text-xl">Add Designation</p>
          <TextField
            label={t("EnterDesignationName")}
            placeholder={t("EnterDesignationName")}
            name="designation_name"
            required
          />
          <Button
            type="submit"
            disabled={postloading}
            color="secondary"
            variant="contained"
            className="flex items-center gap-8"
          >
            {t("Add")}
            {postloading && <CircularProgress size={16} color="inherit" />}
          </Button>
        </form>
      </Card>
      <TableContainer component={Paper} className="md:w-2/3 mt-16 md:mt-0">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>{t("DesignationName")}</TableCell>
              <TableCell>{t("Action")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.data.map((d) => (
              <TableRow
                key={d.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {updateArea.target === d.id && updateArea.status === true ? (
                    <div className="relative w-3/4">
                      <TextField
                        defaultValue={d.name}
                        fullWidth
                        onChange={(e) => setUpdatedDesignation(e.target.value)}
                      />
                      <div className="absolute top-0 right-5 h-full">
                        <div className="w-fit flex items-center h-full gap-2">
                          <button
                            className="bg-navy rounded-full"
                            onClick={() => handleUpdateDesignation(d.id)}
                          >
                            <CheckIcon className="text-white" />
                          </button>
                          <button
                            className="bg-red-600 rounded-full"
                            onClick={() => setUpdateArea(false)}
                          >
                            <CloseIcon className="text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p>{d.name}</p>
                  )}
                </TableCell>
                <TableCell>
                  <Button
                    color="secondary"
                    variant="contained"
                    onClick={() => handleUpdateArea(d.id)}
                    size="small"
                  >
                    {t("Update")}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
