import React, { useContext, useEffect, useState } from "react";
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
import YouTubeIcon from "@mui/icons-material/YouTube";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  Select,
  Slide,
  TextField,
} from "@mui/material";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import { AuthContext } from "src/app/context/AuthProvider";
import { useTranslation } from "react-i18next";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const [employee, setEmployee] = useState({});
  const [updatedAmount, setUpdatedAmount] = useState("");
  const [isAmount, setIsAmount] = useState(true);
  const [isPercentage, setIsPercentage] = useState(false);
  const [companyDeduction, setCompanyDeduction] = React.useState("");
  const [employeeContribution, setEmployeeContribution] = React.useState("");
  const [employeeDeduction, setEmployeeDeduction] = React.useState("");
  const [startPercentage, setStartPercentage] = React.useState("");
  const [endPercentage, setEndPercentage] = React.useState("");
  //manage dialog
  const [modalData, setModalData] = useState({});
  const [open, setOpen] = useState(false);
  const { videos } = useContext(AuthContext);
  const handleClickOpen = (data) => {
    setOpen(true);
    setModalData(data);
    setIsPercentage(data?.is_percentage === 1 ? true : false);
    setIsAmount(data?.is_percentage === 1 ? false : true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  //manage confirm box
  const [openModal, setOpenModal] = useState(false);
  const [confirmBoxData, setConfirmBoxData] = useState({});
  const handleOpenModal = (data) => {
    setOpenModal(true);
    setConfirmBoxData(data);
  };
  const handleCloseModal = () => setOpenModal(false);

  // get employee data
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/user/${id}`,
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
        setEmployee(jsonData.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [updateLoading]);

  // handle update
  const handleUpdate = () => {
    let payload = {};
    if (modalData?.category_id === 7) {
      payload = {
        company_deduction: companyDeduction,
        employee_contribution: employeeContribution,
        is_percentage: isPercentage,
        _method: "PATCH",
      };
    } else if (modalData?.category_id === 8) {
      payload = {
        company_deduction: companyDeduction,
        employee_deduction: employeeDeduction,
        is_percentage: isPercentage,
        _method: "PATCH",
      };
    } else if (modalData?.category_id === 5 && modalData.is_threshold === 1) {
      payload = {
        start_percentage_after: startPercentage,
        end_percentage_at: endPercentage,
        is_percentage: isPercentage,
        amount: updatedAmount,
        _method: "PATCH",
      };
    } else {
      payload = {
        amount: updatedAmount,
        is_percentage: isPercentage,
        _method: "PATCH",
      };
    }
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/salary-item-amount/${modalData?.employee_salary_item_id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setUpdateLoading(true);
          setOpen(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  // handle delete
  const handleDelete = (id) => {
    const payload = {
      _method: "DELETE",
    };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/salary-item-amount/${id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          window.location.reload();
          setOpenModal(false);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      })
      .catch((error) => console.error(error));
  };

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
                <Link to={`/company/update-employee/${employee?.id}`}>
                  <Button variant="contained" color="secondary" size="small">
                    {t("Update")}
                  </Button>
                </Link>
              </Paper>
              <Paper className="p-24 flex flex-col gap-5">
                <p className="text-xl font-semibold">{t("BasicInformation")}</p>
                <hr />
                <p>
                  {" "}
                  <span className="font-semibold">{t("Name")}:</span>{" "}
                  {employee?.name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">
                    {t("DateofBirth")}:
                  </span>{" "}
                  {employee?.user_details?.date_of_birth}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("Phone")}:</span>{" "}
                  {employee?.user_details?.user_phone}
                </p>

                <p>
                  {" "}
                  <span className="font-semibold">{t("Email")}:</span>{" "}
                  {employee?.email}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("Gender")}:</span>{" "}
                  {employee?.user_details?.gender_value}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("Country")}:</span>{" "}
                  {employee?.user_details?.country_id}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("PostalCode")}:</span>{" "}
                  {employee?.user_details?.zip_code}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("City")}:</span>{" "}
                  {employee?.user_details?.user_city}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("Area")}:</span>{" "}
                  {employee?.user_details?.user_area}
                </p>

                {employee?.user_details?.national_identity_number && (
                  <p>
                    {" "}
                    <span className="font-semibold">
                      {t("NationalIdentityNumber")}:
                    </span>{" "}
                    {employee?.user_details?.national_identity_number}
                  </p>
                )}

                {employee?.user_details?.pension_number && (
                  <p>
                    {" "}
                    <span className="font-semibold">
                      {t("PensionNumber")}:
                    </span>{" "}
                    {employee?.user_details?.pension_number}
                  </p>
                )}
                {employee?.user_details?.social_security_number && (
                  <p>
                    {" "}
                    <span className="font-semibold">
                      {t("SocialSecurityNumber")}:
                    </span>{" "}
                    {employee?.user_details?.social_security_number}
                  </p>
                )}

                {employee?.user_details?.tax_number && (
                  <p>
                    {" "}
                    <span className="font-semibold">
                      {t("TaxNumber")}:
                    </span>{" "}
                    {employee?.user_details?.tax_number}
                  </p>
                )}

                {employee?.user_details?.visa_number && (
                  <p>
                    {" "}
                    <span className="font-semibold">
                      {t("VisaNumber")}:
                    </span>{" "}
                    {employee?.user_details?.visa_number}
                  </p>
                )}

                {employee?.user_details?.work_permit_number && (
                  <p>
                    {" "}
                    <span className="font-semibold">
                      {"WorkPermitNumber"}:
                    </span>{" "}
                    {employee?.user_details?.work_permit_number}
                  </p>
                )}

                {employee?.user_details?.others?.length > 0 && (
                  <>
                    {employee?.user_details?.others?.map((udo, i) => (
                      <p key={i}>
                        {" "}
                        <span className="font-semibold">{udo?.type}:</span>{" "}
                        {udo?.value}
                      </p>
                    ))}
                  </>
                )}
              </Paper>
              <Paper className="p-24 flex flex-col gap-5">
                <p className="text-xl font-semibold">{t("OfficeDetails")}</p>
                <hr />
                <p>
                  {" "}
                  <span className="font-semibold">{t("Name")}:</span>{" "}
                  {employee?.company_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("Department")}:</span>{" "}
                  {employee?.department_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">
                    {t("Designation")}:
                  </span>{" "}
                  {employee?.designation_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">
                    {t("JoiningDate")}:
                  </span>{" "}
                  {employee?.user_details?.joining_date}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("BankName")}:</span>{" "}
                  {employee?.user_details?.bank_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("BranchName")}:</span>{" "}
                  {employee?.user_details?.bank_name}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">
                    {t("AccountNumber")}:
                  </span>{" "}
                  {employee?.user_details?.bank_iban_or_account_no}
                </p>
                <p>
                  {" "}
                  <span className="font-semibold">{t("SwiftCode")}:</span>{" "}
                  {employee?.user_details?.bank_bic_or_swift_code}
                </p>
              </Paper>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-8">
                <p className="text-xl font-semibold">{t("SalaryDetails")}</p>
                {videos !== null && (
                  <Button
                    target="_blank"
                    component={Link}
                    to={videos[2]?.video_link}
                  >
                    <YouTubeIcon color="error" />
                  </Button>
                )}
                {videos !== null && (
                  <Button
                    target="_blank"
                    component={Link}
                    to={videos[4]?.video_link}
                  >
                    <YouTubeIcon color="error" />
                  </Button>
                )}
              </div>
              <Link to="/payroll/create-payslip-item">
                <Button variant="contained" color="secondary">
                  {t("CreatePayslipItem")}
                </Button>
              </Link>
            </div>
            <TableContainer component={Paper} className="p-24">
              <Table
                sx={{ minWidth: 650 }}
                aria-label="simple table"
                className="mt-12"
              >
                <TableHead>
                  <TableRow>
                    <TableCell className="border">{t("Category")}</TableCell>
                    <TableCell className="border">{t("SalaryName")}</TableCell>
                    <TableCell className="border">
                      {t("SalaryAMTPercent")}
                    </TableCell>
                    <TableCell className="border">{t("TimeMTHHR")}</TableCell>
                    <TableCell className="border">{t("TimePer")}</TableCell>
                    <TableCell className="border">{t("GovtAmount")}</TableCell>
                    <TableCell className="border">
                      {t("EmployeeAmount")}
                    </TableCell>
                    <TableCell className="border">{t("Action")}</TableCell>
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
                        <Button onClick={() => handleClickOpen(row)}>
                          <BorderColorIcon className="text-navy" />
                        </Button>
                        {row?.is_deletable && (
                          <Button onClick={() => handleOpenModal(row)}>
                            <DeleteIcon className="text-red-500" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </div>
      )}
      {/* update dialog box  */}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{t("UpdateSalaryItems")}</DialogTitle>
        <DialogContent className="p-24">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p>{t("EmployeeName")}</p>
              <TextField
                fullWidth
                disabled
                defaultValue={modalData?.user?.name}
                className="mt-8"
              />
            </div>

            <div>
              <p>{t("CategoreyName")}</p>
              <TextField
                fullWidth
                disabled
                defaultValue={modalData?.category}
                className="mt-8"
              />
            </div>

            <div>
              <p>{t("ItemName")}</p>
              <TextField
                fullWidth
                disabled
                defaultValue={modalData?.name}
                className="mt-8"
              />
            </div>

            {modalData?.category_id !== 7 &&
              modalData?.category_id !== 8 &&
              modalData?.category_id !== 5 && (
                <div>
                  <p>{t("SalaryAmount")}</p>
                  <TextField
                    onChange={(e) => setUpdatedAmount(e.target.value)}
                    fullWidth
                    type="number"
                    defaultValue={modalData?.amount}
                    className="mt-8"
                  />
                </div>
              )}
          </div>

          {modalData?.category_id === 7 && (
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <p>{t("CompanyDeduction")}</p>
                <TextField
                  onChange={(e) => setCompanyDeduction(e.target.value)}
                  fullWidth
                  defaultValue={modalData?.govt_amount}
                  className="mt-8"
                />
              </div>
              <div>
                <p>{t("EmployeeContribution")}</p>
                <TextField
                  onChange={(e) => setEmployeeContribution(e.target.value)}
                  fullWidth
                  defaultValue={modalData?.employee_amount}
                  className="mt-8"
                />
              </div>
            </div>
          )}

          {modalData?.category_id === 8 && (
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <p>{t("CompanyDeduction")}</p>
                <TextField
                  onChange={(e) => setCompanyDeduction(e.target.value)}
                  fullWidth
                  defaultValue={modalData?.govt_amount}
                  className="mt-8"
                />
              </div>
              <div>
                <p>{t("EmployeeDeduction")}</p>
                <TextField
                  onChange={(e) => setEmployeeDeduction(e.target.value)}
                  fullWidth
                  defaultValue={modalData?.employee_amount}
                  className="mt-8"
                />
              </div>
            </div>
          )}

          {modalData?.category_id === 5 && (
            <>
              {modalData.is_threshold === 1 ? (
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <div>
                    <p>{t("StartPercentage")}</p>
                    <TextField
                      onChange={(e) => setStartPercentage(e.target.value)}
                      fullWidth
                      defaultValue={
                        modalData?.threshold_value?.start_percentage_after
                      }
                      className="mt-8"
                    />
                  </div>
                  <div>
                    <p>{t("EndPercentage")}</p>
                    <TextField
                      onChange={(e) => setEndPercentage(e.target.value)}
                      fullWidth
                      defaultValue={
                        modalData?.threshold_value?.end_percentage_at
                      }
                      className="mt-8"
                    />
                  </div>
                  <div>
                    <p>{t("SalaryAmount")}</p>
                    <TextField
                      onChange={(e) => setUpdatedAmount(e.target.value)}
                      fullWidth
                      defaultValue={modalData?.amount}
                      className="mt-8"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-8">
                  <p>{t("SalaryAmount")}</p>
                  <TextField
                    onChange={(e) => setUpdatedAmount(e.target.value)}
                    fullWidth
                    defaultValue={modalData?.amount}
                    className="mt-8"
                  />
                </div>
              )}
            </>
          )}

          <div className="flex gap-4 mt-16">
            {/* Checkboxes for Amount and Percentage */}
            <div className="flex items-center gap-4">
              <input
                checked={isAmount}
                type="checkbox"
                id="amount-checkbox"
                name="amount-checkbox"
                onChange={(e) => {
                  setIsAmount(e.target.checked);
                  setIsPercentage(!e.target.checked);
                }}
              />
              <p>{t("Amount")}</p>
            </div>
            {modalData?.category_id !== 1 && modalData?.category_id !== 2 && (
              <div className="flex items-center gap-4">
                <input
                  checked={isPercentage}
                  type="checkbox"
                  id="percentage-checkbox"
                  name="percentage-checkbox"
                  onChange={(e) => {
                    setIsPercentage(e.target.checked);
                    setIsAmount(!e.target.checked);
                  }}
                />
                <p>{t("Percentage")}</p>
              </div>
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={handleClose}
          >
            {t("Close")}
          </Button>
          <Button
            variant="contained"
            color="secondary"
            size="small"
            onClick={handleUpdate}
            autoFocus
            className="flex gap-2"
          >
            {t("Update")}
            {/* {updateLoading && (
              <MoonLoader
                color="#ffffff"
                size={14}
                aria-label="Loading Spinner"
                data-testid="loader"
              />
            )} */}
          </Button>
        </DialogActions>
      </Dialog>
      {/* confirm box  */}
      <Dialog
        open={openModal}
        TransitionComponent={Transition}
        onClose={handleCloseModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <DialogContent className="flex flex-col items-center gap-16">
          <p className="text-xl font-semibold">{t("AreYouSure?")}</p>
          <p>
            {t("YouWantToDeleteSalaryItem")}{" "}
            <span className="font-semibold">{confirmBoxData?.name}</span>
          </p>
          <div className="flex gap-4">
            <Button
              onClick={() =>
                handleDelete(confirmBoxData?.employee_salary_item_id)
              }
              size="small"
              variant="contained"
              color="secondary"
            >
              {t("Confirm")}
            </Button>
            <Button
              onClick={handleCloseModal}
              size="small"
              variant="contained"
              color="error"
            >
              {t("Cancel")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
