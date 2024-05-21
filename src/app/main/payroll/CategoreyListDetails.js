import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Popover,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { toast } from "react-toastify";

export default function CategoreyListDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [categoreiersDetailsData, setCategoreiersDetailsData] = useState([]);
  // const [paginationLinks, setPaginationLinks] = useState({});
  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");

  //modal data
  const [modalData, setModalData] = React.useState({});
  const [updatedAmount, setUpdatedAmount] = React.useState("");

  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event, data) => {
    setAnchorEl(event.currentTarget);
    setModalData(data);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const popoverId = open ? "simple-popover" : undefined;

  //manage update modal
  const [openModal, setOpenModal] = React.useState(false);

  const handleClickOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };
  //manage delete modal
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);

  const handleClickOpenDeleteModal = () => {
    setOpenDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
  };
  // get cetegories details data
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/salary-items-value-against-category?salary_items_category_id=${id}&rows=${perPage}&cursor=${cursor}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setCategoreiersDetailsData(jsonData?.data);
          // setPaginationLinks(jsonData?.links);
          setPaginationMeta(jsonData?.meta);
          setPerPage(jsonData?.meta?.per_page);
          setLoading(false);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [id, currentPage, perPage, updateLoading]);

  //handle update salary item
  const handleUpdateSalaryItem = () => {
    const payload = { amount: updatedAmount, _method: "PATCH" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(
      `https://tellpe.com/api/v1/salary-item-amount/${modalData.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpenModal(false);
          setAnchorEl(null);
          setUpdateLoading(true);
          setUserId("");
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

  //delete salary items
  const handleSalaryItemDelete = () => {
    const payload = { _method: "DELETE" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(
      `https://tellpe.com/api/v1/salary-item-amount/${modalData.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpenDeleteModal(false);
          setAnchorEl(null);
          setUpdateLoading(true);
          // setCategoreiersDetailsData(
          //   categoreiersDetailsData.filter((p) => p.id !== id)
          // );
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

  // Handle previous and next page navigation
  const handlePrevPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage - 1);
    setCursor(cursor);
  };

  const handleNextPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage + 1);
    setCursor(cursor);
  };
  return (
    <section className="p-24">
      {loading ? (
        <Loader />
      ) : (
        <div>
          <p className="text-xl font-bold">
            {categoreiersDetailsData[0]?.category} Details
          </p>
          <TableContainer component={Paper} className="mt-20">
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="font-semibold text-white">
                    Serial No
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    Salarey Item
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    Categorey
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    Salary Amount
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    Issued To
                  </TableCell>
                  {/* <TableCell className="font-semibold text-white">
                    Validate
                  </TableCell> */}
                  <TableCell className="font-semibold text-white">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categoreiersDetailsData.map((cd, i) => (
                  <TableRow
                    key={i}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {i + 1}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {cd.item_name}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {cd.category}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {cd.salary_amount}
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {cd.issue_to}
                    </TableCell>
                    {/* <TableCell component="th" scope="row">
                      No
                    </TableCell> */}
                    <TableCell component="th" scope="row">
                      <Button
                        aria-describedby={popoverId}
                        onClick={(e) => handleClick(e, cd)}
                      >
                        <MoreVertIcon />
                      </Button>
                      <Popover
                        id={popoverId}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "left",
                        }}
                      >
                        <MenuItem
                          className="p-8"
                          onClick={handleClickOpenModal}
                        >
                          <EditIcon className="mr-5 text-navy" />
                          Update
                        </MenuItem>
                        {(id != 1 && id != 2) && (
                          <MenuItem
                            className="p-8"
                            onClick={handleClickOpenDeleteModal}
                          >
                            <DeleteIcon className="mr-5 text-red-500" />
                            Delete
                          </MenuItem>
                        )}
                      </Popover>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* update modal jsx */}
          <Dialog
            open={openModal}
            onClose={handleCloseModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              Update Salary Amount
            </DialogTitle>
            <DialogContent className="p-24 grid md:grid-cols-2 gap-8">
              <div>
                <p>Issued To</p>
                <TextField
                  fullWidth
                  disabled
                  defaultValue={modalData.issue_to}
                  className="mt-8"
                />
              </div>
              <div>
                <p>Item Name</p>
                <TextField
                  fullWidth
                  disabled
                  defaultValue={modalData.item_name}
                  className="mt-8"
                />
              </div>
              <div>
                <p>Categorey Name</p>
                <TextField
                  fullWidth
                  disabled
                  defaultValue={modalData.category}
                  className="mt-8"
                />
              </div>
              <div>
                <p>Salary Amount</p>
                <TextField
                  onChange={(e) => setUpdatedAmount(e.target.value)}
                  fullWidth
                  defaultValue={modalData.salary_amount}
                  className="mt-8"
                />
              </div>
            </DialogContent>
            <DialogActions className="p-24">
              <Button variant="contained" color="error" size="small" onClick={handleCloseModal}>Close</Button>
              <Button variant="contained" color="secondary" size="small" onClick={handleUpdateSalaryItem} autoFocus>
                Update
              </Button>
            </DialogActions>
          </Dialog>
          {/* delete confirm modal jsx */}
          <Dialog
            open={openDeleteModal}
            onClose={handleCloseDeleteModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogContent className="p-12">
              <p className="text-3xl">
                Do you want to delete{" "}
                <span className="font-semibold">{modalData.item_name}</span> ?
              </p>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDeleteModal}>Close</Button>
              <Button onClick={handleSalaryItemDelete} autoFocus>
                Delete
              </Button>
            </DialogActions>
          </Dialog>
          <div
            style={{ marginTop: "20px" }}
            className="flex justify-center gap-5 items-center"
          >
            <Button
              disabled={!paginationMeta.prev_cursor}
              onClick={() => handlePrevPage(paginationMeta.prev_cursor)}
              variant="contained"
              className="bg-navy text-white hover:text-blue"
            >
              Prev
            </Button>
            {/* <span style={{ margin: "0 10px" }}>
              Page {currentPage} of{" "}
              {Math.ceil(categoreiersDetailsData.length / perPage)}
            </span> */}
            <Button
              disabled={!paginationMeta.next_cursor}
              onClick={() => handleNextPage(paginationMeta.next_cursor)}
              variant="contained"
              className="bg-navy text-white hover:text-blue"
            >
              Next
            </Button>
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-simple-select-label">Per Page</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={perPage}
                label="Per Page"
                onChange={(e) => setPerPage(e.target.value)}
              >
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={15}>15</MenuItem>
              </Select>
            </FormControl>
          </div>
        </div>
      )}
    </section>
  );
}
