import React, { useEffect, useState } from "react";
import Loader from "../../../components/Loader";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import EditIcon from "@mui/icons-material/Edit";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import UnpublishedIcon from "@mui/icons-material/Unpublished";
import SearchIcon from "@mui/icons-material/Search";
import { Popover, MenuItem } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function Employee() {
  // const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  //basic popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event, id) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const popid = open ? "simple-popover" : undefined;

  //get employee data
  const { isLoading, isError, data, error, refetch } = useQuery(
    ["departments"],
    fetchGetData
  );
  async function fetchGetData() {
    const response = await fetch(`https://tellpe.com/api/v1/user`, {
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
  //handle Deactive User
  const handleDeactiveUser=()=>{
    const type = 0;
    const postData = {
      type: type
    }
    console.log(postData);
    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify(postData)
    };
    fetch(`https://tellpe.com/api/v1/user/${selectedId}/status`, requestOptions)
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          refetch();
        } else if (jsonResponse.status === "error") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  }
  return (
    <div className="p-24 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between">
        <div className="flex gap-4">
          <Button variant="contained" color="secondary">
            Actives
          </Button>
          <Button variant="contained" color="error">
            Deactives
          </Button>
        </div>
        <div className="flex gap-4 mt-8 sm:mt-0 justify-between">
          <div className="flex gap-2 pl-8 p-1 items-center bg-navy rounded-full">
            <SearchIcon className="text-white text-3xl" />
            <input
              placeholder="Search here"
              className="h-full px-4 rounded-r-full"
            />
          </div>
          <Link to="/company/add-employee">
            <Button variant="contained" color="secondary">
              Add Employee
            </Button>
          </Link>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Edit</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.data.map((d) => (
                  <TableRow
                    key={d.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {d.name}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.email}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.user_details.user_city}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.user_details.user_phone}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      <MoreVertIcon
                        aria-describedby={popid}
                        onClick={(e) => handleClick(e, d.id)}
                        className="h-[24px] text-blue-800 cursor-pointer"
                      />
                      <Popover
                        id={popid}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "right",
                        }}
                      >
                        <MenuItem
                          className="p-8"
                          component={Link}
                          to={`/company/update-employee/${selectedId}`}
                        >
                          <EditIcon className="mr-5 text-navy" />
                          Update
                        </MenuItem>
                        {d.status === 1 ? (
                          <MenuItem className="p-8" onClick={handleDeactiveUser}>
                            <CheckCircleIcon className="mr-5 text-red-500" />
                            Deactive
                          </MenuItem>
                        ) : (
                          <MenuItem className="p-8">
                            <UnpublishedIcon className="mr-5 text-navy" />
                            Active
                          </MenuItem>
                        )}
                      </Popover>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </div>
  );
}
