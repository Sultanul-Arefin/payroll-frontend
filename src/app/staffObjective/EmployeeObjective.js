import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Link } from "react-router-dom";
import adobe from "../../images/adobe.png";
import { useTranslation } from "react-i18next";

export default function EmployeeObjective() {
  const {t} = useTranslation();
  const token = localStorage.getItem("accessToken");
  const [objectives, setObjectives] = useState([]);
  const [loader, setLoader] = useState(false);
  //manage modal
  const [objective, setObjective] = useState(null);
  // console.log(objective);
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = (data) => {
    setOpen(true);
    setObjective(data);
  };

  const handleClose = () => {
    setOpen(false);
  };
  //get objectives
  useEffect(() => {
    setLoader(true);
    let url = `${process.env.REACT_APP_API_ROOT}/staff-objective`;
    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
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
        setObjectives(jsonData.data);
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <section className="p-24">
      <div className="flex justify-between">
        <Typography variant="h6">{t("EmployeeObjectives")}</Typography>
        <Link to="/create_employee_objective">
          <Button variant="contained" color="secondary">
            {t("CreateObjective")}
          </Button>
        </Link>
      </div>
      {loader ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} className="mt-10">
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white">{t("Date")}</TableCell>
                <TableCell className="text-white">{t("Employee")}</TableCell>
                <TableCell className="text-white">{t("Reviewer")}</TableCell>
                <TableCell className="text-white">{t("Document")}</TableCell>
                <TableCell className="text-white">{t("View")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {objectives?.map((d) => (
                <TableRow
                  key={d.id}
                  className="border-b-2"
                >
                  <TableCell component="th" scope="row">
                    {d.review_data}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.employee_name}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {d.review_bye}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    <Link to={d?.review_document} target="_blank">
                      <img src={adobe} className="h-[30px]" />
                    </Link>
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    <Button
                      variant="contained"
                      size="small"
                      color="secondary"
                      onClick={() => handleClickOpen(d)}
                    >
                      {t("ViewDetails")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        fullWidth={true}
        maxWidth="md"
      >
        <DialogTitle id="alert-dialog-title">
          {t("ReviewFor")}{" "}
          <span className="text-navy font-semibold">
            {objective?.employee_name}
          </span>
        </DialogTitle>
        <DialogContent className="flex flex-col gap-8">
          <p className="text-xl">
            {" "}
            <span className="text-navy font-semibold">
             {t("DateOfReview")}:
            </span>{" "}
            {objective?.review_data}
          </p>
          <p className="text-xl">
            {" "}
            <span className="text-navy font-semibold">{t("ReViewer")}:</span>{" "}
            {objective?.review_bye}
          </p>
          <p className="text-xl">
            <span className="text-navy font-semibold">{t("MeetingDetails")}:</span>{" "}
            {objective?.meeting_details}
          </p>
          <p className="text-xl">
            {" "}
            <span className="text-navy font-semibold">{t("Notes")}:</span>{" "}
            {objective?.official_review_notes}
          </p>
          <p className="text-xl">
            {" "}
            <span className="text-navy font-semibold">
              {t("OfficialReview")}:
            </span>{" "}
            {objective?.review_notes}
          </p>
          <p className="text-xl text-navy font-semibold">{t("ReviewDocument")}:</p>
          <div className="flex gap-5 items-center">
            <img src={adobe} className="h-[30px]" />
            <Link to={objective?.review_document} target="_blank" className="px-8 py-4 rounded-full">
              {t("ClickToView")}
            </Link>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            autoFocus
            variant="contained"
            color="error"
          >
            {t("Close")}
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
