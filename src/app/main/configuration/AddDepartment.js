import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
import {
  Button,
  Card,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";

export default function AddDepartment() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [postloading, setPostLoading] = useState(false);
  const [updateloading, setUpdateLoading] = useState(false);
  // const [data, setData] = useState([]);
  const [updatedDepartment, setUpdatedDepartment] = useState("");
  const token = localStorage.getItem("accessToken");
  const navigate = useNavigate();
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
  const { isLoading, isError, data, refetch } = useQuery(
    ["designation"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/all-departments`, {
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

  //handle Update department
  const handleUpdateDepartment = (id) => {
    const postData = { department_id: id, department_name: updatedDepartment };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/department/${id}`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setUpdateArea({
            status: false,
          });
          refetch();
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

  //get department
  // useEffect(() => {
  //   const fetchData = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await fetch(
  //         `https://tellpe.com/api/v1/all-departments`,
  //         {
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //           },
  //         }
  //       );
  //       const jsonData = await response.json();
  //       if (response.status === 401) {
  //         navigate("/sign-in");
  //         return;
  //       }
  //       if (response.status === 403) {
  //         navigate("/company/details");
  //         toast.error(jsonData.message);
  //         return;
  //       }
  //       if (response.status === 409) {
  //         navigate("/company/company_payslip_settings");
  //         toast.error(jsonData.message);
  //         return;
  //       }
  //       setData(jsonData.data);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //     setLoading(false);
  //   };

  //   fetchData();
  // }, [postloading, updateloading]);

  //add department function
  const handleAddDepartment = (e) => {
    setPostLoading(true);
    e.preventDefault();
    const department_name = e.target.department_name.value;
    const parent_id = e.target.parent_id.value;
    const postData = { department_name, parent_id };
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/department`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          setPostLoading(false);
          refetch();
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
          onSubmit={handleAddDepartment}
          className="p-24 flex flex-col gap-10"
        >
          <p className="font-semibold text-xl">Add Department</p>
          <TextField
            label={t("EnterDepartmentName")}
            placeholder={t("EnterDepartmentName")}
            name="department_name"
            required
          />
          <FormControl fullWidth className="mt-8">
            <InputLabel id="department-label">
              {t("SelectDepartmentName")}
            </InputLabel>
            <Select
              name="parent_id"
              labelId="department-label"
              id="department_id"
              label={t("SelectDepartmentName")}
            >
              {data?.data?.map((option) => (
                <MenuItem key={option.id} value={option.id}>
                  {option.department_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            type="submit"
            color="secondary"
            variant="contained"
            className="flex items-center gap-8"
            disabled={postloading}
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
              <TableCell>{t("DepartmentName")}</TableCell>
              <TableCell>{t("Action")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.data?.map((d) => (
              <TableRow
                key={d.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {updateArea.target === d.id && updateArea.status === true ? (
                    <div className="relative w-3/4">
                      <TextField
                        defaultValue={d.department_name}
                        fullWidth
                        onChange={(e) => setUpdatedDepartment(e.target.value)}
                      />
                      <div className="absolute top-0 right-5 h-full">
                        <div className="w-fit flex items-center h-full gap-2">
                          <button
                            className="bg-navy rounded-full"
                            onClick={() => handleUpdateDepartment(d.id)}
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
                    <p>{d.department_name}</p>
                  )}
                </TableCell>
                <TableCell>
                  <Button
                    onClick={() => handleUpdateArea(d.id)}
                    type="submit"
                    color="secondary"
                    variant="contained"
                    className="flex items-center gap-8"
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
