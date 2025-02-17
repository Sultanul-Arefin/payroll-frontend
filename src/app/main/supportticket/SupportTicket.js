import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import { useTranslation } from "react-i18next";


export default function SupportTicket() {
  const{t}=useTranslation();
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  //get modules
  useEffect(() => {
    const fetchData = async () => {
      setLoader(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/support-tickets`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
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
        setLoader(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <section className="p-24 m-24">
      <div className="flex justify-between">
        <p className="text-xl font-bold">{t("SupportTickets")}</p>
        <Link to="/submit_ticket">
          <Button variant="contained" color="secondary">
          {t("SubmitATicket")}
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
                <TableCell className="text-white"> {t("TicketDate")}</TableCell>
                <TableCell className="text-white"> {t("Subject")}</TableCell>
                <TableCell className="text-white"> {t("PageName")}</TableCell>
                <TableCell className="text-white"> {t("Status")}</TableCell>
                <TableCell className="text-white"> {t("Action")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.map((c) => (
                <TableRow
                  key={c.id}
                  className="border-b-2"
                >
                  <TableCell component="th" scope="row">
                    {c?.created_at}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {c?.subject}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {c?.page_name}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    {c?.status}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    <Link to={`/support_ticket/${c?.id}`}>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                      >
                        {t("Details")}
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </section>
  );
}
