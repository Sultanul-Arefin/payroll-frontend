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
import { Popover, MenuItem } from "@mui/material";

export default function Employee() {
  const [data, setData] = useState([]);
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
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch("https://tellpe.com/api/v1/user", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const jsonData = await response.json();
        setData(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);
  return (
    <div className="p-24 min-h-screen">
      {loading ? (
        <Loader />
      ) : (
        <>
          <Link to="/company/add-employee">
            <Button variant="contained" color="secondary">
              Add Employee
            </Button>
          </Link>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Id</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Edit</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((d) => (
                  <TableRow
                    key={d.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {d.name}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {d.id}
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
                        onClick={(e)=> handleClick(e,d.id)}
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
                          <EditIcon className="mr-5 text-gray-500" />
                          Update
                        </MenuItem>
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
