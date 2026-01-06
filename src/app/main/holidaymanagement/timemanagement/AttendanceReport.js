import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";
import DeleteIcon from "@mui/icons-material/Delete";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { Link } from "react-router-dom";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

export default function AttendanceReport() {
  const accessToken = localStorage.getItem("accessToken");
  const { t } = useTranslation();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  // manage help docs dialog
    const [openDocs, setOpenDocs] = React.useState(false);
    
    const handleClickOpenDocs = (d) => {
        setOpenDocs(true);
    };
    
    const handleCloseDocs = () => {
        setOpenDocs(false);
    };
  

  const [loader, setLoader] = useState(false);
  const [postLoader, setPostLoader] = useState(false);
  const [data, setData] = useState([]);
  const [bonusReport, setBonusReport] = useState([]);
  //manage modal
  const [modalData, setModalData] = React.useState({});
  const [open, setOpen] = React.useState(false);
  const handleOpen = (data) => {
    setOpen(true);
    setModalData(data);
  };
  const handleClose = () => setOpen(false);
  //get data
  const handleGetData = () => {
    if (!from || !to) {
      toast.error("Please fill in all required fields before fetching data.");
      return;
    }
    setLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/attendance-report?from_date=${from}&to_date=${to}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }
        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }
        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }
        setData(jsonData.data);
        setBonusReport(jsonData.meta.bonus_report);
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  };

  const handleDeleteBonus = (bonusId) => {
    setPostLoader(true);
    const deleteData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/delete-bonus/${bonusId}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          }
        );
        const jsonData = await response.json();

        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }

        if (response.status === 403) {
          navigate("/company/details");
          toast.error(jsonData.message);
          return;
        }

        if (response.status === 409) {
          navigate("/company/company_payslip_settings");
          toast.error(jsonData.message);
          return;
        }

        if (response.status === 200) {
          toast.success("Bonus deleted successfully");
          setBonusReport((prevBonusReport) =>
            prevBonusReport.filter((item) => item.id !== bonusId)
          );
          setOpen(false);
          setPostLoader(false);
        }
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong!");
        setPostLoader(false);
      }
    };
    deleteData();
  };

  return (
    <section>
      <div className="flex justify-end mb-16">
              <Button
                component={Link}
                variant="contained"
                onClick={handleClickOpenDocs}
              >
                <QuestionMarkIcon color="error" />
              </Button>
      </div>
      <div className="md:w-1/3 mx-auto flex flex-col gap-16">
        <p>{t("SelectFromDate")}</p>
        <TextField type="date" onChange={(e) => setFrom(e.target.value)} />

        <p>{t("SelectToDate")}</p>
        <TextField type="date" onChange={(e) => setTo(e.target.value)} />

        <Button
          onClick={handleGetData}
          variant="contained"
          color="secondary"
          disabled={loader}
        >
          {loader ? (
            <MoonLoader
              color={"#ffffff"}
              size={18}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          ) : (
            <>{t("Submit")}</>
          )}
        </Button>
      </div>
      {data.length > 0 && (
        <TableContainer component={Paper} className="mt-24">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white">{t("Name")}</TableCell>
                <TableCell className="text-white">{t("Department")}</TableCell>
                <TableCell className="text-white">{t("PresentDays")}</TableCell>
                <TableCell className="text-white">{t("Overtime")}</TableCell>
                <TableCell className="text-white">
                  {t("EarlyDeparture")}
                </TableCell>
                <TableCell className="text-white">
                  {t("DoubleOvertime")}
                </TableCell>
                <TableCell className="text-white">{t("AnnualLeave")}</TableCell>
                <TableCell className="text-white">{t("SickLeave")}</TableCell>
                <TableCell className="text-white">
                  {t("UnpaidSickLeave")}
                </TableCell>
                <TableCell className="text-white">
                  {t("RecuperatedHour")}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.map((d, i) => (
                <TableRow key={i} className="border-b-2">
                  <TableCell>{d?.name}</TableCell>
                  <TableCell className="border-l-2">
                    {d?.department_name}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {d?.present_days}
                  </TableCell>
                  <TableCell className="border-l-2">{d?.overtime}</TableCell>
                  <TableCell className="border-l-2">
                    {d?.early_departure}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {d?.double_overtime}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {d?.annual_leave}
                  </TableCell>
                  <TableCell className="border-l-2">{d?.sick_leave}</TableCell>
                  <TableCell className="border-l-2">
                    {d?.unpaid_sick_leave_absent}
                  </TableCell>
                  <TableCell className="border-l-2">
                    {d?.recuperated_hour}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {bonusReport.length > 0 && (
        <>
          <p className="text-xl font-semibold mt-24 text-center">
            {t("BonusReport")}
          </p>
          <TableContainer component={Paper} className="mt-12">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">
                    {" "}
                    {t("EmployeeName")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {" "}
                    Department Name{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {" "}
                    {t("BonusType")}{" "}
                  </TableCell>
                  <TableCell className="text-white">
                    {" "}
                    {t("GivenAmountBaseOnBonusType")}
                  </TableCell>
                  <TableCell className="text-white">{t("Amount")}</TableCell>
                  <TableCell className="text-white">{t("GivenDate")}</TableCell>
                  <TableCell className="text-white">{t("Month")}</TableCell>
                  <TableCell className="text-white">{t("Action")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {bonusReport?.map((d, i) => (
                  <TableRow key={i} className="border-b-2">
                    <TableCell>{d?.employee_name}</TableCell>
                    <TableCell className="border-l-2">
                      {d?.department_name}
                    </TableCell>
                    <TableCell className="border-l-2">
                      {d?.bonus_type}
                    </TableCell>
                    <TableCell className="border-l-2 text-center">
                      {d?.given_amount}
                    </TableCell>
                    <TableCell className="border-l-2">
                      {d?.generalize_amount}
                    </TableCell>
                    <TableCell className="border-l-2">
                      {d?.given_date}
                    </TableCell>
                    <TableCell className="border-l-2">{d?.month}</TableCell>
                    <TableCell className="border-l-2">
                      <Button
                        onClick={() => handleOpen(d)}
                        variant="contained"
                        color="error"
                        size="medium"
                      >
                        <DeleteIcon />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            textAlign={"center"}
          >
            {t("AreYouSure?")}
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 2 }}
            textAlign={"center"}
          >
            {t("YouWantToDelete")} {modalData.employee_name}'s{" "}
            {modalData.bonus_type} of {modalData.month}?
          </Typography>
          <div className="mt-8 flex justify-center gap-8">
            <Button
              disabled={postLoader}
              onClick={() => handleDeleteBonus(modalData.id)}
              variant="contained"
              size="small"
              color="error"
            >
              {t("Delete")}
            </Button>
            <Button
              onClick={handleClose}
              variant="contained"
              size="small"
              color="secondary"
            >
              {t("Cancel")}
            </Button>
          </div>
        </Box>
      </Modal>
      {/* help doc informations */}
      <Dialog
        open={openDocs}
        onClose={handleCloseDocs}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="alert-dialog-title">Attendance & Bonus Reports</DialogTitle>
        <DialogContent dividers>
          <DialogContentText id="alert-dialog-description">
            {/* Purpose Section */}
            <p>
              <strong>Purpose:</strong><br />
              To track employees attendance records and calculate attendance-based bonuses or incentives.
            </p>

            {/* Procedure Section */}
            <p className="font-semibold mt-4">Procedure:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Step 1:</strong> Navigate to <strong>Time Management → Attendance & Bonus Reports</strong>.
              </li>
              <li>
                <strong>Step 2:</strong> Select the <strong>From Date</strong> to define the start of the report period.
              </li>
              <li>
                <strong>Step 3:</strong> Select the <strong>To Date</strong> to define the end of the report period.
              </li>
              <li>
                <strong>Step 4:</strong> Click <strong>Submit</strong> to view the report.
              </li>
            </ul>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDocs}>Close</Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
