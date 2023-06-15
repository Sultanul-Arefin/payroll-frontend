import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
import PostHeader from "src/helpers/PostHeader";
import { Button, MenuItem, Select, TextField } from "@mui/material";

export default function AddDepartment() {
  const [departments, setDepartments] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  // get departments data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch(
          "https://tellpe.com/api/v1/all-departments",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        setDepartments(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
//get departments data
// useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const accessToken = localStorage.getItem("accessToken");
//         const response = await fetch("https://tellpe.com/api/v1/departments", {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//           },
//         });
//         const jsonData = await response.json();
//         setData(jsonData.data);
//       } catch (error) {
//         console.error(error);
//       }
//       setLoading(false);
//     };

//     fetchData();
//   }, []);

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
      <form onSubmit={handleAddDepartment} className="p-24 bg-white flex flex-col gap-6">
        <TextField
          placeholder="Enter Department Name"
          name="department_name"
          required
        />
        <Select
          name="parent_id"
        >
          {departments?.map((option) => (
            <MenuItem key={option.id} value={option.id}>
              {option.department_name}
            </MenuItem>
          ))}
        </Select>
        <Button
          type="submit"
          color="secondary"
          variant="contained"
        >
          Add
        </Button>
      </form>

    </div>
  );
}
