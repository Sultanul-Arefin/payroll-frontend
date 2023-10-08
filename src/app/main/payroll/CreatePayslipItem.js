import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { Button, FormControl, InputLabel, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export default function CreatePayslipItems() {
  const { t } = useTranslation();
  const [serviceId, setServiceId] = useState(null);
  const [isGeneral, setIsGeneral] = useState(false);
  const [addItemCategories, setAddItemCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [salaryItems, setSalaryItems] = useState([]);
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  //get salary items
  useEffect(() => {
    if (serviceId) {
      fetch(`https://tellpe.com/api/v1/salary-items/${serviceId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => setSalaryItems(data.data));
    }
  }, [serviceId]);

  //get add items categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://tellpe.com/api/v1/salary-items-categories?add_new_salary_item=1",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (response.status === 401) {
          navigate("/sign-in");
          return;
        }

        const jsonData = await response.json();
        setAddItemCategories(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // get departments data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/departments", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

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
      fetch(`https://tellpe.com/api/v1/user?department_id=${departmentId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => setEmployees(data.data));
    }
  }, [departmentId]);
  //handle Add Salary
  const handleAddSalary = (e) => {
    e.preventDefault();
    const salary_item_id = parseInt(e.target.salary_item_id.value);
    const amount = e.target.amount.value;
    const company_deduction = e.target.company_deduction.value;
    const employee_contribution = e.target.employee_contribution.value;
    const employee_deduction = e.target.employee_deduction.value;
    let is_general = 0;
    let postData = {};
    if (isGeneral === true) {
      postData = {
        is_general: 1,
        salary_item_id: salary_item_id,
        amount: amount,
        is_percentage: 0,
        company_deduction,
        employee_contribution,
        employee_deduction
      };
    } else {
      postData = {
        is_general: is_general,
        salary_item_id: salary_item_id,
        amount: amount,
        employee_id: parseInt(e.target.employee_id.value),
        is_percentage: 0,
        company_deduction,
        employee_contribution,
        employee_deduction
      };
    }
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `https://tellpe.com/api/v1/associate-salary-items-with-employees`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate("/payroll/categorey-list");
          toast.success(jsonResponse.message);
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
    <div className="p-24 min-h-screen">
      <p className="text-xl font-bold dark:text-white">
        {t("CreatePayslipItem")}
      </p>
      <form
        onSubmit={handleAddSalary}
        className="mt-5 rounded-md bg-white p-24 shadow-md"
      >
        <div className="grid sm:grid-cols-2 gap-16">
          <div>
            <div className="flex gap-4 text-[14px] mb-16">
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
            <div>
              {
                (serviceId === 7 || serviceId === 8) ?
                null
                :
                <TextField name="amount" label={t("EnterAmount")} fullWidth />
              }
              
              {isGeneral === false && (
                <div className="mt-16">
                  <FormControl fullWidth className="mb-16">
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
                  <FormControl fullWidth className="mb-16">
                    <InputLabel id="employee-label">
                      {t("SelectEmployeeName")}
                    </InputLabel>
                    <Select
                      defaultValue=""
                      labelId="employee-label"
                      id="employee_name"
                      name="employee_id"
                      label="Select Employee Name"
                      disabled={employees.length === 0}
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
            </div>
          </div>

          <div>
            <p className="text-[14px] mb-16">{t("SelectService&SalaryItem")}</p>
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
            <FormControl fullWidth className="mt-16">
              <InputLabel id="salary-item-label">
                {t("SelectSalaryItem")}
              </InputLabel>
              <Select
                defaultValue=""
                labelId="salary-item-label"
                id="salary-item"
                name="salary_item_id"
                label={t("SelectSalaryItem")}
                disabled={salaryItems.length === 0}
              >
                {salaryItems.map((si, i) => (
                  <MenuItem key={i} value={si.id}>
                    {si.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-16">
          {
            (serviceId === 7 || serviceId === 8) &&
            <TextField label="Company Deductions" name="company_deduction" fullWidth />            
          }
          
          {serviceId === 7 && (
            <TextField label="Employee Contributions" name="employee_contribution" fullWidth />
          )}

          {serviceId === 8 && (
            <TextField label="Employee Deductions" name="employee_deduction" fullWidth />
          )}
        </div>
        <div className="mt-10 flex gap-4">
          <Button variant="contained" type="submit" color="secondary">
            {t("Save")}
          </Button>
          <Link to="/payroll/categorey-list">
            <Button>{t("Cancel")}</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
