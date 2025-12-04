import {
  Box,
  Button,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { BeatLoader, MoonLoader } from "react-spinners";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import Paper from "@mui/material/Paper";
import { useTranslation } from "react-i18next";
import Loader from "src/components/Loader";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 4,
  boxShadow: 24,
  p: 4,
};

const apiBase = process.env.REACT_APP_API_ROOT;

export default function RotaLocation() {
  const { t } = useTranslation();
  const [postLoader, setPostLoader] = useState(false);
  const [gettLoader, setGetLoader] = useState(false);
  const [updateLoader, setUpdateLoader] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [updatedName, setUpdatedName] = useState("");
  const [updatedAddress, setUpdatedAddress] = useState("");
  const [locations, setLocations] = useState([]);
  const [modalData, setModalData] = useState({});
  const [open, setOpen] = React.useState(false);
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);
  const handleOpen = (data) => {
    setOpen(true);
    setModalData(data);
  };
  const handleClose = () => setOpen(false);

  const handleOpenDeleteModal = (data) => {
    setOpenDeleteModal(true);
    setModalData(data);
  };
  const handleCloseDeleteModal = () => setOpenDeleteModal(false);

  const token = localStorage.getItem("accessToken");

  // Fetch locations with token
  const fetchLocations = async () => {
    setGetLoader(true);
    try {
      const response = await fetch(`${apiBase}/rota_locations`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch locations");
      }

      const data = await response.json();
      setLocations(data?.data);
      setGetLoader(false);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  // Submit form with token
  const handleSubmit = async (e) => {
    e.preventDefault();
    setPostLoader(true);

    try {
      const response = await fetch(`${apiBase}/rota_location`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, address }),
      });

      if (!response.ok) {
        throw new Error("Failed to add location");
      }

      setName("");
      setAddress("");
      fetchLocations(); // refresh
    } catch (error) {
      console.error("Error posting data:", error);
    } finally {
      setPostLoader(false);
    }
  };

  // update form data
  const handleFormUpdate = async (id) => {
    setUpdateLoader(true);
    const payload = {
      name: updatedName !== "" ? updatedName : modalData.name,
      address: updatedAddress !== "" ? updatedAddress : modalData.address,
      _method: "PATCH",
    };
    const formData = new URLSearchParams(payload).toString();
    try {
      const response = await fetch(`${apiBase}/rota_location/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to add location");
      }

      setName("");
      setAddress("");
      setOpen(false);
      fetchLocations(); // refresh
    } catch (error) {
      console.error("Error posting data:", error);
    } finally {
      setUpdateLoader(false);
    }
  };

  // delete location
  const handleDelete = async (id) => {
    setDeleteLoader(true);
    const payload = {
      _method: "DELETE",
    };
    const formData = new URLSearchParams(payload).toString();
    try {
      const response = await fetch(`${apiBase}/rota_location/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to add location");
      }

      setName("");
      setAddress("");
      setOpenDeleteModal(false);
      fetchLocations(); // refresh
    } catch (error) {
      console.error("Error posting data:", error);
    } finally {
      setDeleteLoader(false);
    }
  };

  return (
    <section className="p-24">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-16 rounded-xl shadow p-16 bg-white lg:w-1/2 h-fit"
        >
          <h5 className="text-xl font-semibold text-navy">{t("AddLocation")}</h5>
          <TextField
            label={t("EnterName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label={t("EnterAddress")}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <Button
            variant="contained"
            color="secondary"
            className="flex gap-4 items-center w-full mt-16"
            type="submit"
            size="large"
            disabled={postLoader}
          >
            {postLoader ? <MoonLoader color={"#ffffff"} size={18} /> : t("Submit")}
          </Button>
        </form>

        {/* Table */}
        {gettLoader ? (
          <div className="flex justify-center items-center h-[40vh] w-full">
            <BeatLoader
              color="#000080"
              size={16}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          </div>
        ) : (
          <TableContainer component={Paper} className="rounded-xl shadow h-fit">
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">{t("Name")} </TableCell>
                  <TableCell className="text-white">{t("Address")} </TableCell>
                  <TableCell className="text-white">{t("Action")} </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {locations?.map((loc, index) => (
                  <TableRow key={index} className="border-t">
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-b-2"
                    >
                      {loc.name}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {loc.address}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      <div className="flex items-center gap-8">
                        <button
                          onClick={() => handleOpen(loc)}
                          className="bg-orange-50 p-8 text-orange-400  rounded-full"
                        >
                          <ModeEditOutlineOutlinedIcon />
                        </button>
                        <button
                          onClick={() => handleOpenDeleteModal(loc)}
                          className="bg-red-50 p-8 text-red-400 rounded-full"
                        >
                          <DeleteOutlineOutlinedIcon />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form className="flex flex-col gap-16">
            <h5 className="text-xl font-semibold text-navy">{t("UpdateLocation")}</h5>
            <TextField
              label={t("EnterName")}
              // value={name}
              defaultValue={modalData?.name}
              onChange={(e) => setUpdatedName(e.target.value)}
            />
            <TextField
              label={t("EnterAddress")}
              // value={address}
              defaultValue={modalData?.address}
              onChange={(e) => setUpdatedAddress(e.target.value)}
            />
            <Button
              onClick={() => handleFormUpdate(modalData?.id)}
              variant="contained"
              color="secondary"
              className="flex gap-4 items-center w-full mt-16"
              size="small"
              disabled={updateLoader}
            >
              {updateLoader ? (
                <MoonLoader color={"#ffffff"} size={18} />
              ) : (
                t("Update")
              )}
            </Button>
          </form>
        </Box>
      </Modal>

      {/* delete modal */}
      <Modal
        open={openDeleteModal}
        onClose={handleCloseDeleteModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div>
            <h5 className="text-xl font-semibold text-navy text-center">{t("CofirmDelete")}</h5>
            <p className="mt-4 mb-2 text-center">
              {t("DoYouReallyWantToDelete")}{" "}
              <span className="font-semibold text-navy">
                {modalData?.name}?
              </span>
            </p>
            <p className="text-center">{t("ThisActionCanNotBeUndone")}.</p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <Button
              onClick={handleCloseDeleteModal}
              variant="contained"
              color="inherit"
              className="flex bg-grey-200 gap-4 items-center w-full mt-16"
              size="small"
              disabled={deleteLoader}
            >
              {t("Cancel")}
            </Button>

            <Button
              onClick={() => handleDelete(modalData?.id)}
              variant="contained"
              color="error"
              className="flex gap-4 items-center w-full mt-16"
              size="small"
              disabled={deleteLoader}
            >
              {deleteLoader ? (
                <MoonLoader color={"#ffffff"} size={18} />
              ) : (
                t("Delete")
              )}
            </Button>
          </div>
        </Box>
      </Modal>
    </section>
  );
}
