import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { Button, FormControl, InputLabel, TextField } from "@mui/material";
import PostHeader from "src/helpers/PostHeader";
import { toast } from "react-toastify";

export default function CreatePayslipItems() {
  const [serviceId, setServiceId] = useState(null);
  const [isGeneral, setIsGeneral] = useState(true);
  const [categories, setCategories] = useState([]);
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

  //get serviceNames data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://tellpe.com/api/v1/salary-items-categories",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        const jsonData = await response.json();
        setCategories(jsonData.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  //get departments data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://tellpe.com/api/v1/departments", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const jsonData = await response.json();
        setDepartments(jsonData.data);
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
    let is_general = 0;
    let postData = {};
    if (isGeneral === true) {
      postData = {
        is_general: 1,
        salary_item_id: salary_item_id,
        amount: amount,
        is_percentage: 0,
      };
    } else {
      postData = {
        is_general: is_general,
        salary_item_id: salary_item_id,
        amount: amount,
        employee_id: parseInt(e.target.employee_id.value),
        is_percentage: 0,
      };
    }
    console.log(postData);
    const requestOptions = {
      method: "POST",
      headers: PostHeader,
      body: JSON.stringify(postData),
    };
    fetch(
      `https://tellpe.com/api/v1/associate-salary-items-with-employees`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate('/payroll/categorey-list')
          toast.success(jsonResponse.message);
        } else if (jsonResponse.status === "error") {
          toast.error(jsonResponse.message);
        }
      })
      .catch((error) => console.error(error));
  };
  return (
    <div className="p-24 min-h-screen">
      <p className="text-xl font-bold dark:text-white">Create PaySlip Items</p>
      <form
        onSubmit={handleAddSalary}
        className="mt-5 rounded-md bg-white p-24 shadow-md"
      >
        <div className="grid sm:grid-cols-2 gap-16">
          <div>
            <p className="text-[14px] mb-16">
              ISSUED TO (GENERAL / INDIVIDUAL)
            </p>
            <div className="sm:flex">
              <div className="sm:w-1/3 flex items-start gap-4">
                <input
                  checked={isGeneral}
                  type="checkbox"
                  id="role"
                  name="role"
                  onChange={(e) => setIsGeneral(e.target.checked)}
                />
                <p>General</p>
              </div>
              <div className="sm:w-2/3 mt-16 sm:mt-0">
                <TextField name="amount" label="Enter Amount" fullWidth />
                {isGeneral === false && (
                  <div className="mt-16">
                    <FormControl fullWidth className="mb-16">
                      <InputLabel id="department-name-label">
                        Select Department Name
                      </InputLabel>
                      <Select
                        defaultValue=""
                        labelId="department-name-label"
                        id="department_name"
                        name="department_name"
                        label="Select Department Name"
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
                        Select Employee Name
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
          </div>

          <div>
            <p className="text-[14px] mb-16">Select Service & Salary Item</p>
            <FormControl fullWidth>
              <InputLabel id="select-service-label">Select Service</InputLabel>
              <Select
                defaultValue=""
                labelId="select-service-label"
                id="select-service"
                name="service_name"
                label="Select Service"
                onChange={(e) => setServiceId(e.target.value)}
              >
                {categories.map((c, i) => (
                  <MenuItem key={i} value={c.id}>
                    {c.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth className="mt-16">
              <InputLabel id="salary-item-label">Select Salary Item</InputLabel>
              <Select
                defaultValue=""
                labelId="salary-item-label"
                id="salary-item"
                name="salary_item_id"
                label="Select Salary Item"
                disabled={salaryItems.length === 0}
              >
                {salaryItems.map((si, i) => (
                  <MenuItem key={i} value={si.id}>
                    {si.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* <Button
                onClick={addSalaryItem}
                disabled={salaryItems.length === 0}
                color="secondary"
                variant="contained"
                fullWidth
              >
                ADD
              </Button> */}
          </div>
        </div>
        <div className="mt-10 flex gap-4">
          <Button variant="contained" type="submit" color="secondary">
            Save
          </Button>
          <Link to="/payroll/categorey-list">
            <Button>Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
