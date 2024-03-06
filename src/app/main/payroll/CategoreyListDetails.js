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
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function CategoreyListDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categoreiersDetailsData, setCategoreiersDetailsData] = useState([]);
  // const [paginationLinks, setPaginationLinks] = useState({});
  const [paginationMeta, setPaginationMeta] = useState({});
  console.log(paginationMeta);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");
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
  }, [id, currentPage, perPage]);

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
                  <TableCell className="font-semibold text-white">
                    Validate
                  </TableCell>
                  {/* <TableCell className="font-semibold text-white">
                    Actions
                  </TableCell> */}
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
                    <TableCell component="th" scope="row">
                      No
                    </TableCell>
                    {/* <TableCell component="th" scope="row">
                      <Button variant="contained" color="secondary">
                        Actions
                      </Button>
                    </TableCell> */}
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
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small" >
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
