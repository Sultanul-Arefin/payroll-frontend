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
import { useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";

export default function CategoreyListDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categoreiersDetailsData, setCategoreiersDetailsData] = useState([]);
  // get cetegories details data
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://tellpe.com/api/v1/salary-items-value-against-category?salary_items_category_id=${id}`,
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
          setCategoreiersDetailsData(jsonData.data);
          setLoading(false);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <section className="p-24">
      {loading ? (
        <Loader />
      ) : (
        <div>
          <p className="text-xl font-bold">{categoreiersDetailsData[0]?.category} Details</p>
          <TableContainer component={Paper} className="mt-20">
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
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
                    <TableCell component="th" scope="row">
                      <Button variant="contained" color="secondary">
                        Actions
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
    </section>
  );
}
