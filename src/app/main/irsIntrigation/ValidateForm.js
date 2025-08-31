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
} from "@mui/material";
import Loader from "../../../components/Loader";

export default function ValidateForm() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [validatingRows, setValidatingRows] = useState(new Set());
  const [validatedRows, setValidatedRows] = useState(new Set());
  const [generatingRows, setGeneratingRows] = useState(new Set());
  const [generatedRows, setGeneratedRows] = useState(new Set());
  const [downloadingRows, setDownloadingRows] = useState(new Set());
  const [deletingRows, setDeletingRows] = useState(new Set());
  const [transmittingRows, setTransmittingRows] = useState(new Set());
  const [statusRows, setStatusRows] = useState(new Set());

  // Get company filing data
  const fetchData = async () => {
    setLoading(true);
    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/filings`,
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
      setData(jsonData?.data?.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch data");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [navigate]);

  const handleValidate = async (id) => {
    setValidatingRows((prev) => new Set([...prev, id]));

    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form941/validate?id=${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const jsonData = await response.json();

      if (response.ok) {
        setValidatedRows((prev) => new Set([...prev, id]));
        toast.success("Validation successful!");
      } else {
        toast.error(jsonData.message || "Validation failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Validation failed");
    } finally {
      setValidatingRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleGenerate = async (id) => {
    setGeneratingRows((prev) => new Set([...prev, id]));

    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form941/get/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const jsonData = await response.json();

      if (response.ok) {
        setGeneratedRows((prev) => new Set([...prev, id]));
        toast.success("Form generated successfully!");
      } else {
        toast.error(jsonData.message || "Generation failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Generation failed");
    } finally {
      setGeneratingRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleDownload = async (id) => {
    setDownloadingRows((prev) => new Set([...prev, id]));

    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form941/download/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        // Handle file download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `form941_${id}.pdf`; // You can adjust the filename as needed
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("Download started!");
      } else {
        const jsonData = await response.json();
        toast.error(jsonData.message || "Download failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Download failed");
    } finally {
      setDownloadingRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleCheckStatus = async (id) => {
    setStatusRows((prev) => new Set([...prev, id]));

    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form941/status/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        setStatusRows((prev) => new Set([...prev, id]));
        toast.success(jsonData.status_name || "Status checked successfully!");
      } else {
        const jsonData = await response.json();
        toast.error(jsonData.message || "Status checking failed");
      }
    } catch (error) {
      console.log(error);
      toast.error(jsonData.message || "Status checking failed");
    } finally {
      setStatusRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleTransmit = async (id) => {
    setTransmittingRows((prev) => new Set([...prev, id]));

    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/transmit/form941/${id}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const jsonData = await response.json();

      if (response.ok) {
        toast.success("Form transmitted successfully!");
        // Optionally refetch data to update status
        await fetchData();
      } else {
        toast.error(jsonData.message || "Transmission failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Transmission failed");
    } finally {
      setTransmittingRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleDelete = async (id) => {
    setDeletingRows((prev) => new Set([...prev, id]));

    try {
      const accessToken = localStorage.getItem("accessToken");
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/irs/form941/delete/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const jsonData = await response.json();

      if (response.ok) {
        toast.success("Record deleted successfully!");
        // Remove the deleted row from all state sets
        setValidatedRows((prev) => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
        setGeneratedRows((prev) => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
        // Refetch data to update the table
        await fetchData();
      } else {
        toast.error(jsonData.message || "Delete failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Delete failed");
    } finally {
      setDeletingRows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  return (
    <div className="p-24 min-h-screen">
      {loading ? (
        <Loader />
      ) : (
        <>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="form 941 table">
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
                      <Stack direction="row" spacing={1} alignItems="center">
                        {!validatedRows.has(row.id) ? (
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={() => handleValidate(row.id)}
                            disabled={validatingRows.has(row.id)}
                            startIcon={
                              validatingRows.has(row.id) ? (
                                <CircularProgress size={16} />
                              ) : null
                            }
                          >
                            {validatingRows.has(row.id)
                              ? "Validating..."
                              : "Validate"}
                          </Button>
                        ) : (
                          <>
                            <Button
                              component={Link}
                              to={`/update_form/${row.id}`}
                              variant="outlined"
                              color="primary"
                              size="small"
                            >
                              Update
                            </Button>

                            {!generatedRows.has(row.id) ? (
                              <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={() => handleGenerate(row.id)}
                                disabled={generatingRows.has(row.id)}
                                startIcon={
                                  generatingRows.has(row.id) ? (
                                    <CircularProgress size={16} />
                                  ) : null
                                }
                              >
                                {generatingRows.has(row.id)
                                  ? "Generating..."
                                  : "Generate"}
                              </Button>
                            ) : (
                              <Button
                                variant="contained"
                                color="secondary"
                                size="small"
                                onClick={() => handleDownload(row.id)}
                                disabled={downloadingRows.has(row.id)}
                                startIcon={
                                  downloadingRows.has(row.id) ? (
                                    <CircularProgress size={16} />
                                  ) : null
                                }
                              >
                                {downloadingRows.has(row.id)
                                  ? "Downloading..."
                                  : "Download"}
                              </Button>
                            )}

                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                              onClick={() => handleDelete(row.id)}
                              disabled={deletingRows.has(row.id)}
                              startIcon={
                                deletingRows.has(row.id) ? (
                                  <CircularProgress size={16} />
                                ) : null
                              }
                            >
                              {deletingRows.has(row.id)
                                ? "Deleting..."
                                : "Delete"}
                            </Button>

                            <Button
                              variant="contained"
                              color="info"
                              size="small"
                              onClick={() => handleTransmit(row.id)}
                              disabled={transmittingRows.has(row.id)}
                              startIcon={
                                transmittingRows.has(row.id) ? (
                                  <CircularProgress size={16} />
                                ) : null
                              }
                            >
                              {transmittingRows.has(row.id)
                                ? "Transmitting..."
                                : "Transmit"}
                            </Button>
                            <Button
                              variant="contained"
                              color="warning"
                              size="small"
                              onClick={() => handleCheckStatus(row.id)}
                              disabled={statusRows.has(row.id)}
                              startIcon={
                                statusRows.has(row.id) ? (
                                  <CircularProgress size={16} />
                                ) : null
                              }
                            >
                              {statusRows.has(row.id)
                                ? "Status Checking..."
                                : "Check Status"}
                            </Button>
                          </>
                        )}
                      </Stack>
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
        </>
      )}
    </div>
  );
}