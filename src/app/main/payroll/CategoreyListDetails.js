import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Popover,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "src/components/Loader";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export default function CategoreyListDetails() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [categoreiersDetailsData, setCategoreiersDetailsData] = useState([]);
  const [paginationMeta, setPaginationMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(15);
  const [cursor, setCursor] = useState("");
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState(null);

  //modal data
  const [modalData, setModalData] = React.useState({});
  const [updatedAmount, setUpdatedAmount] = React.useState("");
  const [startPercentage, setStartPercentage] = React.useState("");
  const [endPercentage, setEndPercentage] = React.useState("");
  const [companyDeduction, setCompanyDeduction] = React.useState("");
  const [employeeContribution, setEmployeeContribution] = React.useState("");
  const [employeeDeduction, setEmployeeDeduction] = React.useState("");
  const [isGeneral, setIsGeneral] = useState(false);
  const [isAmount, setIsAmount] = useState(true);
  const [isPercentage, setIsPercentage] = useState(false);

  //manage popover
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event, data) => {
    setAnchorEl(event.currentTarget);
    setModalData(data);
    setIsGeneral(data?.is_general === 1 ? true : false);
    setIsPercentage(data?.is_percentage === 1 ? true : false);
    setIsAmount(data?.is_percentage === 1 ? false : true);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const popoverId = open ? "simple-popover" : undefined;

  //manage update modal
  const [openModal, setOpenModal] = React.useState(false);

  const handleClickOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };
  //manage delete modal
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);

  const handleClickOpenDeleteModal = () => {
    setOpenDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
  };

  // get cetegories details data
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/salary-items-value-against-category?salary_items_category_id=${id}&rows=${perPage}&cursor=${cursor}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setCategoreiersDetailsData(jsonData?.data);
          setPaginationMeta(jsonData?.meta);
          setPerPage(jsonData?.meta?.per_page);
          setLoading(false);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [id, currentPage, perPage, updateLoading]);

  //handle update salary item
  const handleUpdateSalaryItem = () => {
    let payload = {};
    if (id === "7") {
      payload = {
        company_deduction: companyDeduction,
        employee_contribution: employeeContribution,
        is_general: isGeneral,
        is_percentage: isPercentage,
        employee_id: isGeneral === false ? employeeId : null,
        _method: "PATCH",
      };
    } else if (id === "8") {
      payload = {
        company_deduction: companyDeduction,
        employee_deduction: employeeDeduction,
        is_general: isGeneral,
        is_percentage: isPercentage,
        employee_id: isGeneral === false ? employeeId : null,
        _method: "PATCH",
      };
    } else if (id === "5" && modalData.is_threshold === 1) {
      payload = {
        start_percentage_after: startPercentage,
        end_percentage_at: endPercentage,
        is_general: isGeneral,
        is_percentage: isPercentage,
        employee_id: isGeneral === false ? employeeId : null,
        amount: updatedAmount,
        _method: "PATCH",
      };
    } else {
      payload = {
        amount: updatedAmount,
        is_general: isGeneral,
        is_percentage: isPercentage,
        employee_id: isGeneral === false ? employeeId : null,
        _method: "PATCH",
      };
    }
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/salary-item-amount/${modalData.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpenModal(false);
          setAnchorEl(null);
          setUpdateLoading(true);
          setUserId("");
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

  //delete salary items
  const handleSalaryItemDelete = () => {
    const payload = { _method: "DELETE" };
    const formData = new URLSearchParams(payload).toString();
    const requestOptions = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: formData,
    };

    fetch(
      `${process.env.REACT_APP_API_ROOT}/salary-item-amount/${modalData.id}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpenDeleteModal(false);
          setAnchorEl(null);
          setUpdateLoading(true);
          // setCategoreiersDetailsData(
          //   categoreiersDetailsData.filter((p) => p.id !== id)
          // );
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

  // Handle previous and next page navigation
  const handlePrevPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage - 1);
    setCursor(cursor);
  };

  const handleNextPage = (cursor) => {
    setCurrentPage((prevPage) => prevPage + 1);
    setCursor(cursor);
  };

  // get departments data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/departments`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (response.status === 401) {
          // Handle 401 Unauthorized
          navigate("/sign-in");
        } else {
          const jsonData = await response.json();
          setDepartments(jsonData.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //get employees data
  useEffect(() => {
    if (departmentId) {
      fetch(
        `${process.env.REACT_APP_API_ROOT}/user?department_id=${departmentId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )
        .then((res) => res.json())
        .then((data) => setEmployees(data.data));
    }
  }, [departmentId]);

  return (
    <section className="p-24">
      {loading ? (
        <Loader />
      ) : (
        <div>
          <p className="text-xl font-bold">
            {categoreiersDetailsData[0]?.category} {t("Details")}
          </p>
          <TableContainer component={Paper} className="mt-20">
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="font-semibold text-white">
                    {t("SerialNo")}
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    {t("SalaryItem")}
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    {t("Categorey")}
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    {t("SalaryAmount")}
                  </TableCell>
                  <TableCell className="font-semibold text-white">
                    {t("IssuedTo")}
                  </TableCell>
                  {/* <TableCell className="font-semibold text-white">
                    Validate
                  </TableCell> */}
                  <TableCell className="font-semibold text-white">
                    {t("Action")}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categoreiersDetailsData.map((cd, i) => (
                  <TableRow key={i} className="border-b-2">
                    <TableCell component="th" scope="row">
                      {i + 1}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      {cd?.item_name}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      {cd?.category}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      {id === "7" && (
                        <>
                          {cd?.salary_amount?.company_deduction},
                          {cd?.salary_amount?.employee_contribution}
                        </>
                      )}
                      {id === "8" && (
                        <>
                          {cd?.salary_amount?.company_deduction},
                          {cd?.salary_amount?.employee_deduction}
                        </>
                      )}
                      {id === "5" && (
                        <>
                          {cd?.is_threshold === 1 ? (
                            <div>
                              <p>Amount: {cd?.salary_amount?.amount}</p>
                              <p>
                                Start Percentage:{" "}
                                {cd?.salary_amount?.start_percentage_after}
                              </p>
                              <p>
                                End Percentage:{" "}
                                {cd?.salary_amount?.end_percentage_at}
                              </p>
                            </div>
                          ) : (
                            <>{cd?.salary_amount}</>
                          )}
                        </>
                      )}
                      {id !== "7" && id !== "8" && id !== "5" && (
                        <>{cd?.salary_amount}</>
                      )}
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      {cd?.issue_to}
                    </TableCell>
                    {/* <TableCell component="th" scope="row">
                      No
                    </TableCell> */}
                    <TableCell
                      component="th"
                      scope="row"
                      className="border-l-2"
                    >
                      <Button
                        aria-describedby={popoverId}
                        onClick={(e) => handleClick(e, cd)}
                      >
                        <MoreVertIcon />
                      </Button>
                      <Popover
                        id={popoverId}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "left",
                        }}
                      >
                        <MenuItem
                          className="p-8"
                          onClick={handleClickOpenModal}
                        >
                          <EditIcon className="mr-5 text-navy" />
                          {t("Update")}
                        </MenuItem>
                        {id != 1 && id != 2 && (
                          <MenuItem
                            className="p-8"
                            onClick={handleClickOpenDeleteModal}
                          >
                            <DeleteIcon className="mr-5 text-red-500" />
                            {t("Delete")}
                          </MenuItem>
                        )}
                      </Popover>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* update modal jsx */}
          <Dialog
            open={openModal}
            onClose={handleCloseModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            fullWidth
            maxWidth={"md"}
          >
            <DialogTitle id="alert-dialog-title">
              {t("UpdateSalaryAmount")}
            </DialogTitle>
            <DialogContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p>{t("IssuedTo")}</p>
                  <TextField
                    fullWidth
                    disabled
                    defaultValue={modalData.issue_to}
                    className="mt-8"
                  />
                </div>
                <div>
                  <p>{t("ItemName")}</p>
                  <TextField
                    fullWidth
                    disabled
                    defaultValue={modalData.item_name}
                    className="mt-8"
                  />
                </div>
                <div>
                  <p>{t("CategoreyName")}</p>
                  <TextField
                    fullWidth
                    disabled
                    defaultValue={modalData.category}
                    className="mt-8"
                  />
                </div>
              </div>

              <div>
                {id === "7" && (
                  <div className="grid md:grid-cols-2 gap-8 mt-8">
                    <div>
                      <p>{t("CompanyDeduction")}</p>
                      <TextField
                        onChange={(e) => setCompanyDeduction(e.target.value)}
                        fullWidth
                        defaultValue={
                          modalData?.salary_amount?.company_deduction
                        }
                        className="mt-8"
                      />
                    </div>
                    <div>
                      <p>{t("EmployeeContribution")}</p>
                      <TextField
                        onChange={(e) =>
                          setEmployeeContribution(e.target.value)
                        }
                        fullWidth
                        defaultValue={
                          modalData?.salary_amount?.employee_contribution
                        }
                        className="mt-8"
                      />
                    </div>
                  </div>
                )}

                {id === "8" && (
                  <div className="grid md:grid-cols-2 gap-8 mt-8">
                    <div>
                      <p>{t("CompanyDeduction")}</p>
                      <TextField
                        onChange={(e) => setCompanyDeduction(e.target.value)}
                        fullWidth
                        defaultValue={
                          modalData?.salary_amount?.company_deduction
                        }
                        className="mt-8"
                      />
                    </div>
                    <div>
                      <p>{t("EmployeeDeduction")}</p>
                      <TextField
                        onChange={(e) => setEmployeeDeduction(e.target.value)}
                        fullWidth
                        defaultValue={
                          modalData?.salary_amount?.employee_deduction
                        }
                        className="mt-8"
                      />
                    </div>
                  </div>
                )}

                {id === "5" && (
                  <>
                    {modalData.is_threshold === 1 ? (
                      <div className="grid md:grid-cols-2 gap-8 mt-8">
                        <div>
                          <p>{t("StartPercentage")}</p>
                          <TextField
                            onChange={(e) => setStartPercentage(e.target.value)}
                            fullWidth
                            defaultValue={
                              modalData?.salary_amount?.start_percentage_after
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
                              modalData?.salary_amount?.end_percentage_at
                            }
                            className="mt-8"
                          />
                        </div>
                        <div>
                          <p>{t("SalaryAmount")}</p>
                          <TextField
                            onChange={(e) => setUpdatedAmount(e.target.value)}
                            fullWidth
                            defaultValue={modalData?.salary_amount?.amount}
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
                          defaultValue={modalData?.salary_amount}
                          className="mt-8"
                        />
                      </div>
                    )}
                  </>
                )}

                {id !== "7" && id !== "8" && id !== "5" && (
                  <div className="mt-8">
                    <p>{t("SalaryAmount")}</p>
                    <TextField
                      onChange={(e) => setUpdatedAmount(e.target.value)}
                      fullWidth
                      defaultValue={modalData?.salary_amount}
                      className="mt-8"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-16">
                {/* Checkboxes for Amount and Percentage */}
                {modalData?.is_threshold !== 1 && (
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
                )}

                {modalData?.category_id !== 1 &&
                  modalData?.category_id !== 2 && (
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

              {id !== "1" && id !== "2" && (
                <>
                  <div className="flex gap-4 mt-16">
                    <p>{t("IssuedTo")}</p>
                    <div className="flex items-center gap-4">
                      <input
                        checked={isGeneral}
                        type="checkbox"
                        id="role"
                        name="role"
                        onChange={(e) => setIsGeneral(e.target.checked)}
                      />
                      <p>{t("GeneralorIndividual")}</p>
                    </div>
                  </div>
                  {isGeneral === false && (
                    <div className="flex flex-col sm:flex-row gap-16 mt-16">
                      <FormControl fullWidth className="">
                        <InputLabel id="department-name-label">
                          {t("SelectDepartmentName")}
                        </InputLabel>
                        <Select
                          defaultValue=""
                          labelId="department-name-label"
                          id="department_name"
                          name="department_name"
                          label={t("SelectDepartmentName")}
                          onChange={(e) => setDepartmentId(e.target.value)}
                        >
                          {departments.map((d, i) => (
                            <MenuItem key={i} value={d.id}>
                              {d.department_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <FormControl fullWidth className="">
                        <InputLabel id="employee-label">
                          {t("SelectEmployeeName")}
                        </InputLabel>
                        <Select
                          defaultValue=""
                          labelId="employee-label"
                          id="employee_name"
                          name="employee_id"
                          label={t("SelectEmployeeName")}
                          disabled={employees.length === 0}
                          onChange={(e) => setEmployeeId(e.target.value)}
                        >
                          {employees.map((e, i) => (
                            <MenuItem key={i} value={e.id}>
                              {e.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </div>
                  )}
                </>
              )}
            </DialogContent>
            <DialogActions className="p-24">
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={handleCloseModal}
              >
                {t("Close")}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={handleUpdateSalaryItem}
                autoFocus
              >
                {t("Update")}
              </Button>
            </DialogActions>
          </Dialog>
          {/* delete confirm modal jsx */}
          <Dialog
            open={openDeleteModal}
            onClose={handleCloseDeleteModal}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogContent className="p-12">
              <p className="text-3xl">
              {t("DoYouWantToDelete")}  {" "}
                <span className="font-semibold">{modalData.item_name}</span> ?
              </p>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDeleteModal}>{t("Close")}</Button>
              <Button onClick={handleSalaryItemDelete} autoFocus>
                {t("Delete")}
              </Button>
            </DialogActions>
          </Dialog>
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
              {t("Next")}
            </Button>
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-simple-select-label">{t("Per Page")}</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={perPage}
                label={t("Per Page")}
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
