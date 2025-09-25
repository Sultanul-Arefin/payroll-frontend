import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  CircularProgress,
  Typography,
  Stack,
  Modal,
  Box,
  TextField,
} from "@mui/material";
import Loader from "../../../components/Loader";

export default function ValidateForm940() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(new Set());
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  // Track generation status for each row
  const [generatedRows, setGeneratedRows] = useState(new Set());

  const accessToken = localStorage.getItem("accessToken");

  // Get company filing data
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/filings940`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      const jsonData = await response.json();
      if (response.status === 401) {
        navigate("/sign-in");
        toast.error(jsonData.message);
        return;
      }
      setData(jsonData?.data?.data || []);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch data");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [navigate]);

  // Generic action handler to reduce code duplication
  const handleAction = async (
    id,
    action,
    endpoint,
    method = "GET",
    body = null,
    shouldRefetch = false
  ) => {
    const actionKey = `${action}_${id}`;
    setActionLoading((prev) => new Set([...prev, actionKey]));

    try {
      const config = {
        method,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      };

      if (body) {
        config.headers["Content-Type"] = "application/json";
        config.body = JSON.stringify(body);
      }

      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}${endpoint}`,
        config
      );

      const jsonData = await response.json();
      if (response.ok) {
        toast.success(jsonData.message || jsonData.status_name);
        // Only refetch data when specified
        if (shouldRefetch) {
          await fetchData();
        }
        return jsonData;
      } else {
        toast.error(jsonData.message || `${action} failed`);
      }
    } catch (error) {
      console.log(error);
      toast.error(`${action} failed`);
    } finally {
      setActionLoading((prev) => {
        const newSet = new Set(prev);
        newSet.delete(actionKey);
        return newSet;
      });
    }
  };

  const handleValidate = async (id) => {
    const result = await handleAction(
      id,
      "Validation",
      `/irs/form940/validate/${id}`
    );
  };

  const handleGenerate = async (id) => {
    const result = await handleAction(
      id,
      "Generation",
      `/irs/form940/request-pdf/${id}`
    );
    if (result) {
      // Check if generation was successful and update the generated rows state
      if (
        result.status === "generated" ||
        result.generation_complete ||
        result.success
      ) {
        setGeneratedRows((prev) => new Set([...prev, id]));
      }
    }
  };

  const handleTransmit = async (id) => {
    const result = await handleAction(
      id,
      "Transmission",
      `/irs/transmit/form940/${id}`,
      "POST"
    );
    if (result) {
      await fetchData();
    }
  };

  const handleCheckStatus = (id) =>
    handleAction(id, "Status Check", `/irs/form940/status/${id}`);

  const handleDelete = async (id) => {
    const result = await handleAction(
      id,
      "Delete",
      `/irs/form940/delete/${id}`,
      "DELETE"
    );
    if (result) {
      // Remove from generated rows if deleted
      setGeneratedRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
      await fetchData();
    }
  };

  const handleDownload = async (id) => {
    const actionKey = `download_${id}`;
    setActionLoading((prev) => new Set([...prev, actionKey]));

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form940/download/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const jsonData = await response.json();

        if (jsonData.status === "success" && jsonData.data?.pdfs) {
          // Create a temporary link element to trigger download
          const a = document.createElement("a");
          a.href = jsonData.data.pdfs;
          a.download = `form940_${id}.zip`;
          a.target = "_blank";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          toast.success("Download started!");
        } else {
          toast.error("PDF not available for download");
        }
      } else {
        const jsonData = await response.json();
        toast.error(jsonData.message || "Download failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Download failed");
    } finally {
      setActionLoading((prev) => {
        const newSet = new Set(prev);
        newSet.delete(actionKey);
        return newSet;
      });
    }
  };

  const handleDownload8453 = async (id) => {
    const actionKey = `download8453_${id}`;
    setActionLoading((prev) => new Set([...prev, actionKey]));

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/taxbandits/form8453empFor940/download/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `form8453emp_${id}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("Form 8453 EMP download started!");
      } else {
        const jsonData = await response.json();
        toast.error(jsonData.message || "Download failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Download failed");
    } finally {
      setActionLoading((prev) => {
        const newSet = new Set(prev);
        newSet.delete(actionKey);
        return newSet;
      });
    }
  };

  const handleUpload8453 = async () => {
    if (!uploadFile) {
      toast.error("Please select a file to upload");
      return;
    }

    const actionKey = `upload8453_${selectedRowId}`;
    setActionLoading((prev) => new Set([...prev, actionKey]));

    try {
      const formData = new FormData();
      formData.append("pdf_file", uploadFile);
      formData.append("id", selectedRowId);

      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form940/upload-8453emp`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: formData,
        }
      );

      const jsonData = await response.json();

      if (response.ok) {
        toast.success("Form 8453 EMP uploaded successfully!");
        setUploadModalOpen(false);
        setUploadFile(null);
        setSelectedRowId(null);
        await fetchData();
      } else {
        toast.error(jsonData.message || "Upload failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Upload failed");
    } finally {
      setActionLoading((prev) => {
        const newSet = new Set(prev);
        newSet.delete(actionKey);
        return newSet;
      });
    }
  };

  const openUploadModal = (id) => {
    setSelectedRowId(id);
    setUploadModalOpen(true);
  };

  const closeUploadModal = () => {
    setUploadModalOpen(false);
    setUploadFile(null);
    setSelectedRowId(null);
  };

  // Determine button state based on status
  const getButtonState = (row) => {
    const status = row.status?.toLowerCase();

    switch (status) {
      case "draft":
      case "created":
        return "initial";
      case "validated":
        return "validated";
      case "generated":
        return "generated";
      case "transmitted":
        return "transmitted";
      default:
        return "initial";
    }
  };

  // Check if a row has been generated (either from API response or original status)
  const isRowGenerated = (row) => {
    return (
      generatedRows.has(row.id) ||
      row.status?.toLowerCase() === "generated" ||
      row.generation_complete
    );
  };

  const renderActionButtons = (row) => {
    const buttonState = getButtonState(row);
    const id = row.id;

    const isLoading = (action) => actionLoading.has(`${action}_${id}`);

    switch (buttonState) {
      case "initial":
        return (
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              component={Link}
              to={`/update_form_940/${id}`}
              variant="outlined"
              color="primary"
              size="small"
            >
              Update
            </Button>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => handleDelete(id)}
              disabled={isLoading("Delete")}
              startIcon={
                isLoading("Delete") ? <CircularProgress size={16} /> : null
              }
            >
              {isLoading("Delete") ? "Deleting..." : "Delete"}
            </Button>
            <Button
              variant="contained"
              color="primary"
              size="small"
              onClick={() => handleValidate(id)}
              disabled={isLoading("Validation")}
              startIcon={
                isLoading("Validation") ? <CircularProgress size={16} /> : null
              }
            >
              {isLoading("Validation") ? "Validating..." : "Validate"}
            </Button>
          </Stack>
        );

      case "validated":
        return (
          <Stack direction="row" spacing={1} alignItems="center">
            {/* Show Generate or Download button based on generation status */}
            {isRowGenerated(row) ? (
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => handleDownload(id)}
                disabled={isLoading("download")}
                startIcon={
                  isLoading("download") ? <CircularProgress size={16} /> : null
                }
              >
                {isLoading("download") ? "Downloading..." : "Download"}
              </Button>
            ) : (
              <Button
                variant="contained"
                color="success"
                size="small"
                onClick={() => handleGenerate(id)}
                disabled={isLoading("Generation")}
                startIcon={
                  isLoading("Generation") ? (
                    <CircularProgress size={16} />
                  ) : null
                }
              >
                {isLoading("Generation") ? "Generating..." : "Generate"}
              </Button>
            )}
            <Button
              variant="contained"
              color="info"
              size="small"
              onClick={() => handleTransmit(id)}
              disabled={isLoading("Transmission")}
              startIcon={
                isLoading("Transmission") ? (
                  <CircularProgress size={16} />
                ) : null
              }
            >
              {isLoading("Transmission") ? "Transmitting..." : "Transmit"}
            </Button>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => handleDelete(id)}
              disabled={isLoading("Delete")}
              startIcon={
                isLoading("Delete") ? <CircularProgress size={16} /> : null
              }
            >
              {isLoading("Delete") ? "Deleting..." : "Delete"}
            </Button>
            <Button
              variant="contained"
              color="secondary"
              size="small"
              onClick={() => handleDownload8453(id)}
              disabled={isLoading("download8453")}
              startIcon={
                isLoading("download8453") ? (
                  <CircularProgress size={16} />
                ) : null
              }
            >
              {isLoading("download8453") ? "Downloading..." : "Download 8453"}
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="small"
              onClick={() => openUploadModal(id)}
            >
              Upload 8453
            </Button>
          </Stack>
        );

      case "generated":
        return (
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              variant="contained"
              color="secondary"
              size="small"
              onClick={() => handleDownload(id)}
              disabled={isLoading("download")}
              startIcon={
                isLoading("download") ? <CircularProgress size={16} /> : null
              }
            >
              {isLoading("download") ? "Downloading..." : "Download"}
            </Button>
            <Button
              variant="contained"
              color="info"
              size="small"
              onClick={() => handleTransmit(id)}
              disabled={isLoading("Transmission")}
              startIcon={
                isLoading("Transmission") ? (
                  <CircularProgress size={16} />
                ) : null
              }
            >
              {isLoading("Transmission") ? "Transmitting..." : "Transmit"}
            </Button>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => handleDelete(id)}
              disabled={isLoading("Delete")}
              startIcon={
                isLoading("Delete") ? <CircularProgress size={16} /> : null
              }
            >
              {isLoading("Delete") ? "Deleting..." : "Delete"}
            </Button>
          </Stack>
        );

      // Updated transmitted case in renderActionButtons
      case "transmitted":
        return (
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              variant="contained"
              color="warning"
              size="small"
              onClick={() => handleCheckStatus(id)}
              disabled={isLoading("Status Check")}
              startIcon={
                isLoading("Status Check") ? (
                  <CircularProgress size={16} />
                ) : null
              }
            >
              {isLoading("Status Check") ? "Checking..." : "Check Status"}
            </Button>
            {/* Show Generate or Download button based on generation status */}
            {isRowGenerated(row) ? (
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => handleDownload(id)}
                disabled={isLoading("download")}
                startIcon={
                  isLoading("download") ? <CircularProgress size={16} /> : null
                }
              >
                {isLoading("download") ? "Downloading..." : "Download"}
              </Button>
            ) : (
              <Button
                variant="contained"
                color="success"
                size="small"
                onClick={() => handleGenerate(id)}
                disabled={isLoading("Generation")}
                startIcon={
                  isLoading("Generation") ? (
                    <CircularProgress size={16} />
                  ) : null
                }
              >
                {isLoading("Generation") ? "Generating..." : "Generate"}
              </Button>
            )}
          </Stack>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-24 min-h-screen">
      {loading ? (
        <Loader />
      ) : (
        <>
          {" "}
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-navy mb-6">
              Form 940 Filing Dashboard
            </h1>
            <Button
              color="secondary"
              component={Link}
              variant="contained"
              to="/manage-irs-form-940"
            >
              Help Docs
            </Button>
          </div>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="form 940 table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">Created</TableCell>
                  <TableCell className="text-white">Form Type</TableCell>
                  <TableCell className="text-white">Quarter</TableCell>
                  <TableCell className="text-white">Status</TableCell>
                  <TableCell className="text-white">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-b-2"
                    >
                      {row.created_date}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {row.form_type}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {row.quarter}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {row.status}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {renderActionButtons(row)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {data.length === 0 && !loading && (
            <div className="text-center mt-10">
              <Typography variant="h6" className="text-gray-500">
                No records found
              </Typography>
            </div>
          )}
          {/* Upload Modal */}
          <Modal
            open={uploadModalOpen}
            onClose={closeUploadModal}
            aria-labelledby="upload-modal-title"
          >
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 400,
                bgcolor: "background.paper",
                border: "2px solid #000",
                boxShadow: 24,
                p: 4,
                borderRadius: 2,
              }}
            >
              <Typography
                id="upload-modal-title"
                variant="h6"
                component="h2"
                mb={2}
              >
                Upload Form 8453 EMP
              </Typography>
              <TextField
                type="file"
                fullWidth
                accept=".pdf"
                onChange={(e) => setUploadFile(e.target.files[0])}
                sx={{ mb: 2 }}
                helperText="Please select a PDF file"
              />
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <Button variant="outlined" onClick={closeUploadModal}>
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={handleUpload8453}
                  disabled={
                    !uploadFile ||
                    actionLoading.has(`upload8453_${selectedRowId}`)
                  }
                  startIcon={
                    actionLoading.has(`upload8453_${selectedRowId}`) ? (
                      <CircularProgress size={16} />
                    ) : null
                  }
                >
                  {actionLoading.has(`upload8453_${selectedRowId}`)
                    ? "Uploading..."
                    : "Upload"}
                </Button>
              </Stack>
            </Box>
          </Modal>
        </>
      )}
    </div>
  );
}
