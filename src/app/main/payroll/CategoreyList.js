import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import PostHeader from "src/helpers/PostHeader";
import { Button, FormControl } from "@mui/material";

export default function CategoreyList() {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const accessToken = localStorage.getItem("accessToken");
  //   const {
  //     isLoading,
  //     isError,
  //     data: categories,
  //     error,
  //     refetch,
  //   } = useQuery(["categories"], fetchGetData);
  //   async function fetchGetData() {
  //     const response = await fetch(
  //       "https://tellpe.com/api/v1/salary-items-categories",
  //       {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  //         },
  //       }
  //     );
  //     if (!response.ok) {
  //       throw new Error("Network response was not ok");
  //     }
  //     return response.json();
  //   }

  //   if (isLoading) {
  //     return <Loader/>;
  //   }

  //   if (isError) {
  //     return toast.error(error.message);
  //   }

  //get employee data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await fetch(
          "https://tellpe.com/api/v1/salary-items-categories",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        setCategories(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //add salary items
  const addSalaryItem = (e) => {
    e.preventDefault();
    const salary_items_category_id = e.target.service_name.value;
    const name = e.target.item_name.value;
    const itemData = { salary_items_category_id, name };
    console.log(itemData);
    fetch(`https://tellpe.com/api/v1/salary-items`, {
      method: "POST",
      headers: PostHeader,
      body: JSON.stringify(itemData),
    })
      .then((res) => res.json())
      .then((jsonResponse) => {
        console.log(jsonResponse);
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpen(!open);
          //   refetch();
        } else if (jsonResponse.status === "error") {
          toast.error(jsonResponse.message);
        }
      });
  };
  return (
    <div className="p-24 min-h-screen">
      <div className="flex justify-end items-center">
        <div className="flex items-center gap-4">
          <Link to="/payroll/create-payslip-item">
            <Button variant="contained" color="secondary">
              Create Payslip Item
            </Button>
          </Link>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleClickOpen}
          >
            Add Items
          </Button>
          <Dialog open={open} onClose={handleClose}>
            <form onSubmit={addSalaryItem}>
              <DialogTitle>Add Items</DialogTitle>
              <DialogContent>
                <FormControl fullWidth>
                  <InputLabel id="select-service-label">
                    Select Service
                  </InputLabel>
                  <Select
                    labelId="select-service-label"
                    id="select-service"
                    name="service_name"
                    label="Select Service"
                  >
                    {categories.map((c, i) => (
                      <MenuItem key={i} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  autoFocus
                  margin="dense"
                  id="name"
                  label="Enter Item Name"
                  name="item_name"
                  type="text"
                  fullWidth
                  variant="outlined"
                />
              </DialogContent>
              <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button type="submit" variant="contained" color="secondary">
                  Add
                </Button>
              </DialogActions>
            </form>
          </Dialog>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} className="mt-10">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>CATEGOREY</TableCell>
                <TableCell>DETAILS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {categories.map((c) => (
                <TableRow
                  key={c.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {c.name}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    <Button variant="contained" color="secondary">
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
