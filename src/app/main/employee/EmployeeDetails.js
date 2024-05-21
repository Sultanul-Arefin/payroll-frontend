import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button } from "@mui/material";

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const [employee, setEmployee] = useState({});

  //get employee data
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(`https://tellpe.com/api/v1/user/${id}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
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
        setEmployee(jsonData.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <section className="p-24 min-h-screen">
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-16">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
              <Paper className="p-12 flex flex-col gap-5 justify-center items-center">
                <img
                  src={employee?.user_details?.user_image}
                  alt="Employee_Image"
                  className="rounded-full border h-[150px] w-[150px]"
                />
                <p className="font-semibold">{employee?.name}</p>
                <p>{employee?.customer_id}</p>
                <Link
                  className="px-8 py-4 bg-navy rounded shadow"
                  to={`/company/update-employee/${employee?.id}`}
                >
                  <span className="text-white">Update</span>
                </Link>
              </Paper>
              <Paper className="p-24 flex flex-col gap-5">
                <p className="text-xl font-semibold">Basic Information</p>
                <hr />
                <p>
                  {" "}
                  <span className="font-semibold">Name:</span> {employee?.name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Name:</span> {employee?.name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Date of Birth:</span>{" "}
                  {employee?.user_details?.date_of_birth}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">NID:</span>{" "}
                  {employee?.user_details?.nid}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Mobile:</span>{" "}
                  {employee?.user_details?.user_phone}
                </p>

                <p>
                  {" "}
                  <span className="font-semibold">Email:</span>{" "}
                  {employee?.email}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Gender:</span>{" "}
                  {employee?.user_details?.gender_value}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Country:</span>{" "}
                  {employee?.user_details?.country_id}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Postal Code:</span>{" "}
                  {employee?.user_details?.zip_code}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">City:</span>{" "}
                  {employee?.user_details?.user_city}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Area:</span>{" "}
                  {employee?.user_details?.user_area}
                </p>
              </Paper>
              <Paper className="p-24 flex flex-col gap-5">
                <p className="text-xl font-semibold">Office Details</p>
                <hr />
                <p>
                  {" "}
                  <span className="font-semibold">Department:</span>{" "}
                  {employee?.department_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Designation:</span>{" "}
                  {employee?.designation_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Joining Date:</span>{" "}
                  {employee?.user_details?.joining_date}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Bank Name:</span>{" "}
                  {employee?.user_details?.bank_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Branch Name:</span>{" "}
                  {employee?.user_details?.bank_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">Account Number:</span>{" "}
                  {employee?.user_details?.bank_iban_or_account_no}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">BIC/SWIFT Number:</span>{" "}
                  {employee?.user_details?.bank_bic_or_swift_code}
                </p>
              </Paper>
            </div>
            <TableContainer component={Paper} className="p-12">
              <p className="text-xl font-semibold">Salary Details</p>
              <Table
                sx={{ minWidth: 650 }}
                aria-label="simple table"
                className="mt-12"
              >
                <TableHead>
                  <TableRow>
                    <TableCell className="border">Categorey</TableCell>
                    <TableCell className="border">Salary Name</TableCell>
                    <TableCell className="border">Salary AMT/%</TableCell>
                    <TableCell className="border">Time MTH/HR</TableCell>
                    <TableCell className="border">Time Per</TableCell>
                    <TableCell className="border">Govt Amount</TableCell>
                    <TableCell className="border">Employee Amount</TableCell>
                    <TableCell className="border">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employee?.salary_items?.map((row, i) => (
                    <TableRow key={i}>
                      <TableCell className="border">{row?.category}</TableCell>
                      <TableCell className="border">{row?.name}</TableCell>
                      <TableCell className="border">{row?.amount}</TableCell>
                      <TableCell className="border">
                        {row?.time_month_hour}
                      </TableCell>
                      <TableCell className="border">{row?.time_per}</TableCell>
                      <TableCell className="border">
                        {row?.govt_amount}
                      </TableCell>
                      <TableCell className="border">
                        {row?.employee_amount}
                      </TableCell>
                      <TableCell className="border flex gap-4">
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                        >
                          Edit
                        </Button>
                        <Button variant="contained" color="error" size="small">
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </div>
      )}
    </section>
  );
}
