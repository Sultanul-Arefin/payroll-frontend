import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
import PostHeader from "src/helpers/PostHeader";
import { Button, Card, MenuItem, Select, TextField } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useQuery } from "@tanstack/react-query";

export default function AddDepartment() {
  const [departments, setDepartments] = useState([]);
  // const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  // get departments data
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const accessToken = localStorage.getItem("accessToken");
  //       const response = await fetch(
  //         "https://tellpe.com/api/v1/all-departments",
  //         {
  //           headers: {
  //             Authorization: `Bearer ${accessToken}`,
  //           },
  //         }
  //       );
  //       const jsonData = await response.json();
  //       setDepartments(jsonData.data);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   fetchData();
  // }, []);
  const { isLoading, isError, data, error, refetch } = useQuery(
    ["departments"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/all-departments`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return toast.error(error.message);
  }

  //add department function
  const handleAddDepartment = (e) => {
    e.preventDefault();
    const department_name = e.target.department_name.value;
    const parent_id = e.target.parent_id.value;
    const postData = { department_name, parent_id };
    const requestOptions = {
      method: "POST",
      headers: PostHeader,
      body: JSON.stringify(postData),
    };

    fetch(`https://tellpe.com/api/v1/department`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          e.target.reset();
          toast.success(jsonResponse.message);
          refetch();
        } else if (jsonResponse.status === "error") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <div className="p-24 grid gap-6 md:grid-cols-2">
      <Card className="h-fit">
        <form
          onSubmit={handleAddDepartment}
          className="p-24 flex flex-col gap-6"
        >
          <TextField
            placeholder="Enter Department Name"
            name="department_name"
            required
          />
          <Select name="parent_id">
            {data.data.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.department_name}
              </MenuItem>
            ))}
          </Select>
          <Button type="submit" color="secondary" variant="contained">
            Add
          </Button>
        </form>
      </Card>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Department Name</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.data.map((d) => (
              <TableRow
                key={d.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {d.department_name}
                </TableCell>
                <TableCell>Button</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
