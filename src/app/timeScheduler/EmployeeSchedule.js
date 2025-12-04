import React, { useEffect, useState } from "react";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import Loader from "src/components/Loader";
import { Link } from "react-router-dom";

export default function EmployeeSchedule() {
  const accessToken = localStorage.getItem("accessToken");
  const { t } = useTranslation();
  const [getLoading, setGetLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");
  const employeeUrl = `${process.env.REACT_APP_API_ROOT}/user?is_staff_panel_given=1&is_activated=1&rows=${perPage}&cursor=${cursor}`;

  // fetching employee here
  useEffect(() => {
    const fetchEmployees = async () => {
      setGetLoading(true);
      try {
        const response = await fetch(employeeUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonData = await response.json();
        setEmployees(jsonData?.data);
        setPaginationMeta(jsonData?.meta);
        setPerPage(jsonData?.meta?.per_page);
      } catch (error) {
        console.error("Failed to fetch employees:", error);
      } finally {
        setGetLoading(false);
      }
    };

    fetchEmployees();
  }, [accessToken, employeeUrl, currentPage, perPage]);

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
    <div className="p-24">
      {getLoading ? (
        <Loader />
      ) : (
        <>
          <TableContainer component={Paper} className="mt-10">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">{t("Name")} </TableCell>
                  <TableCell className="text-white">{t("Email")} </TableCell>
                  <TableCell className="text-white">{t("Address")} </TableCell>
                  <TableCell className="text-white">{t("Phone")} </TableCell>
                  <TableCell className="text-white">{t("Action")} </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-b-2"
                    >
                      {d.name}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {d.email}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {d.user_details.user_city}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      {d.user_details.user_phone}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2 border-b-2"
                    >
                      <Link to={`/update_employee_schedule/${d.id}`}>
                        <Button
                          variant="contained"
                          size="small"
                          color="secondary"
                        >
                          {t("Update")}
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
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
              {t("Prev")}
            </Button>
            <Button
              disabled={!paginationMeta.next_cursor}
              onClick={() => handleNextPage(paginationMeta.next_cursor)}
              variant="contained"
              className="bg-navy text-white hover:text-blue"
            >
              {t("Next")}
            </Button>
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-simple-select-label">
                {t("PerPage")}
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={perPage}
                label={t("PerPage")}
                onChange={(e) => setPerPage(e.target.value)}
              >
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={15}>15</MenuItem>
              </Select>
            </FormControl>
          </div>
        </>
      )}
    </div>
  );
}
