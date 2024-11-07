import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import { Button, FormControl } from "@mui/material";
import { useTranslation } from "react-i18next";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { AuthContext } from "src/app/context/AuthProvider";

export default function CategoreyList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const [categories, setCategories] = useState([]);
  const [addItemCategories, setAddItemCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const accessToken = localStorage.getItem("accessToken");
  const { videos } = useContext(AuthContext);

  //get categories data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/salary-items-categories`,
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
        setCategories(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //get add items categories
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_ROOT}/salary-items-categories?add_new_salary_item=1`,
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
        setAddItemCategories(jsonData.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  //add salary items
  const addSalaryItem = (e) => {
    e.preventDefault();
    const salary_items_category_id = e.target.categorey_name.value;
    const name = e.target.item_name.value;
    const itemData = { salary_items_category_id, name };
    fetch(`${process.env.REACT_APP_API_ROOT}/salary-items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(itemData),
    })
      .then((res) => res.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          toast.success(jsonResponse.message);
          setOpen(!open);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
          }
        }
      });
  };
  return (
    <div className="p-24 min-h-screen">
      <div className="flex justify-end items-center">
        <div className="flex items-center gap-4">
          {videos !== null && (
            <Button
              target="_blank"
              component={Link}
              to={videos[3]?.video_link}
            >
              <YouTubeIcon color="error" />
            </Button>
          )}
          <Link to="/payroll/create-payslip-item">
            <Button variant="contained" color="secondary">
              {t("CreatePayslipItem")}
            </Button>
          </Link>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleClickOpen}
          >
            {t("AddItems")}
          </Button>
          <Dialog open={open} onClose={handleClose}>
            <form onSubmit={addSalaryItem}>
              <DialogContent>
                <p className="text-[18px] mb-16 font-bold">{t("AddItems")}</p>
                <FormControl fullWidth>
                  <InputLabel id="select-categorey-label">
                    {t("SelectCategorey")}
                  </InputLabel>
                  <Select
                    labelId="select-categorey-label"
                    id="select-categorey"
                    name="categorey_name"
                    label={t("SelectCategorey")}
                  >
                    {addItemCategories?.map((c, i) => (
                      <MenuItem key={i} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  autoFocus
                  margin="dense"
                  id="name"
                  label={t("EnterItemName")}
                  name="item_name"
                  type="text"
                  fullWidth
                  variant="outlined"
                  className="mt-16"
                />
              </DialogContent>
              <DialogActions>
                <Button onClick={handleClose}>{t("Cancel")}</Button>
                <Button type="submit" variant="contained" color="secondary">
                  {t("Add")}
                </Button>
              </DialogActions>
            </form>
          </Dialog>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} className="mt-10">
          <Table aria-label="simple table">
            <TableHead className="bg-navy">
              <TableRow>
                <TableCell className="text-white"> {t("Categorey")}</TableCell>
                <TableCell className="text-white"> {t("Details")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {categories.map((c) => (
                <TableRow key={c.id} className="border-b-2">
                  <TableCell component="th" scope="row">
                    {c.name}
                  </TableCell>
                  <TableCell component="th" scope="row" className="border-l-2">
                    <Link to={`/payroll/categorey-list-details/${c.id}`}>
                      <Button variant="contained" color="secondary">
                        {t("View")}
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
