import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  TableContainer,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { MoonLoader } from "react-spinners";
import { toast } from "react-toastify";
import Loader from "src/components/Loader";

export default function CountrywiseSalaryItem() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [loader, setLoader] = useState(false);
  const [getLoader, setGetLoader] = useState(false);
  const [salaryItems, setSalaryItems] = useState([]);
  const [addItemCategories, setAddItemCategories] = useState([]);
  const [serviceId, setServiceId] = useState("");
  const [salaryItem, setSalaryItem] = useState("");
  const [countryStartLetter, setCountryStartLetter] = useState("");
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState(null);

  // API call to handle response errors and data retrieval
  const fetchData = async (url, options) => {
    try {
      const response = await fetch(url, options);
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

      return jsonData.data;
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while fetching data.");
    } finally {
      setGetLoader(false);
    }
  };

  // Fetch salary items
  const fetchSalaryItems = async () => {
    setGetLoader(true);
    const data = await fetchData(
      `${process.env.REACT_APP_API_ROOT}/country-wise-salary-items`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );
    if (data) setSalaryItems(data);
  };

  // Fetch categories of salary items
  const fetchCategories = async () => {
    const data = await fetchData(
      `${process.env.REACT_APP_API_ROOT}/salary-items-categories?country_wise_salary_items=1`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (data) setAddItemCategories(data);
  };

  // Fetch countries based on the selected start letter
  const fetchCountries = async () => {
    if (!countryStartLetter) return;

    const data = await fetchData(
      `${
        process.env.REACT_APP_API_ROOT
      }/country-list?starts_with=${countryStartLetter.toLowerCase()}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (data) setCountries(data);
  };

  useEffect(() => {
    fetchCategories();
    fetchSalaryItems();
  }, []);

  useEffect(() => {
    fetchCountries();
  }, [countryStartLetter]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId || !salaryItem || !selectedCountry) {
      toast.error("Please fill in all fields.");
      return;
    }

    setLoader(true);

    const postData = {
      salary_items_category_id: serviceId,
      name: salaryItem,
      country_id: selectedCountry,
    };

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/country-wise-salary-item`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(postData),
        }
      );
      const jsonData = await response.json();
      if (jsonData.status === "success") {
        toast.success(jsonData.message);
        fetchSalaryItems(); // Refetch the salary items
      } else {
        toast.error(jsonData.message || "Failed to save salary item.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while submitting the form.");
    } finally {
      setLoader(false);
    }
  };

  // Open the delete confirmation dialog
  const handleOpenDialog = (id, name) => {
    setDeleteItemId(id);
    setOpenDialog(true);
  };

  // Close the delete confirmation dialog
  const handleCloseDialog = () => {
    setDeleteItemId(null);
    setOpenDialog(false);
  };

  // Delete salary item
  const handleDelete = async () => {
    if (!deleteItemId) return;

    const postData = { salary_item_id: deleteItemId };
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_ROOT}/delete-country-wise-salary-item`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(postData),
        }
      );
      const jsonData = await response.json();
      if (jsonData.status === "success") {
        toast.success("Salary item deleted successfully.");
        fetchSalaryItems(); // Refetch the salary items
        handleCloseDialog(); // Close the dialog
      } else {
        toast.error(jsonData.message || "Failed to delete salary item.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while deleting the salary item.");
    }
  };

  return (
    <div className="p-24 min-h-screen">
      <p className="text-xl font-bold dark:text-white">
        Country Wise Salary Item
      </p>
      <form
        className="mt-5 rounded-md bg-white p-24 shadow-md"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-2 gap-16">
          <FormControl fullWidth>
            <InputLabel id="select-service-label">
              {t("SelectService")}
            </InputLabel>
            <Select
              defaultValue=""
              labelId="select-service-label"
              id="select-service"
              name="service_name"
              label={t("SelectService")}
              onChange={(e) => setServiceId(e.target.value)}
            >
              {addItemCategories?.map((c, i) => (
                <MenuItem key={i} value={c.id}>
                  {c.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            label="Enter Salary Item"
            name="salary_item"
            fullWidth
            onChange={(e) => setSalaryItem(e.target.value)}
          />

          <FormControl fullWidth>
            <InputLabel id="select-country-start-letter">
              {t("Select Country Start Letter")}
            </InputLabel>
            <Select
              defaultValue=""
              labelId="select-country-start-letter"
              id="select-country-start-letter"
              name="country_letter"
              label={t("Select Country Start Letter")}
              onChange={(e) => setCountryStartLetter(e.target.value)}
            >
              {Array.from(Array(26), (e, i) => String.fromCharCode(65 + i)).map(
                (letter) => (
                  <MenuItem key={letter} value={letter}>
                    {letter}
                  </MenuItem>
                )
              )}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="select-country">{t("Select Country")}</InputLabel>
            <Select
              value={selectedCountry}
              labelId="select-country"
              id="select-country"
              name="country_name"
              label={t("Select Country")}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              {countries?.map((country, i) => (
                <MenuItem key={i} value={country.id}>
                  {country.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <div className="mt-16">
          <Button
            variant="contained"
            type="submit"
            color="secondary"
            disabled={loader}
          >
            {t("Save")}
            {loader && (
              <MoonLoader
                color="#ffffff"
                size={14}
                aria-label="Loading Spinner"
                data-testid="loader"
              />
            )}
          </Button>
        </div>
      </form>

      <p className="text-xl font-bold dark:text-white mt-16">
        Salary Item List
      </p>
      <div className="mt-8">
        {getLoader ? (
          <Loader />
        ) : (
          <TableContainer component={Paper}>
            <Table aria-label="simple table">
              <TableHead className="bg-navy">
                <TableRow>
                  <TableCell className="text-white">
                    Category No
                  </TableCell>
                  <TableCell className="text-white">
                    Country Name
                  </TableCell>
                  <TableCell className="text-white">
                    Salary Item Name
                  </TableCell>
                  <TableCell className="text-white">
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {salaryItems?.map((item, index) => (
                  <TableRow key={item.id} hover>
                    <TableCell component="th" scope="row" className="border-l-2 ">
                      {item.category}
                    </TableCell>
                    <TableCell component="th" scope="row" className="border-l-2 ">
                      {item.country.name}
                    </TableCell>
                    <TableCell component="th" scope="row" className="border-l-2 ">
                      {item.name}
                    </TableCell>
                    <TableCell component="th" scope="row" className="border-l-2 ">
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={() => handleOpenDialog(item.id, item.name)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </div>

      {/* Dialog for Delete Confirmation */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          Are you sure you want to delete the salary item:{" "}
          <strong>{salaryItem}</strong>?
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          <Button onClick={handleDelete} color="secondary">
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
