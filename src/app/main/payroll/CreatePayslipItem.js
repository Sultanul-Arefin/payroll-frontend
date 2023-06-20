import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { Button, FormControl, InputLabel } from "@mui/material";

export default function CreatePayslipItems() {
  const [serviceId, setServiceId] = useState(null);
  const [isGeneral, setIsGeneral] = useState(true);
  const [categories, setCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [salaryItems, setSalaryItems] = useState([]);
  const accessToken = localStorage.getItem("accessToken");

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
  return (
    <div className="p-24 min-h-screen">
      <p className="text-xl font-bold dark:text-white">Create PaySlip Items</p>
      <form className="mt-5 rounded-md bg-white p-24 shadow-md">
        <div className="grid sm:grid-cols-2 gap-16">
          <div>
            <p className="text-[14px] mb-8">ISSUED TO (GENERAL / INDIVIDUAL)</p>
            <div className="flex items-start">
              <div className="flex items-center gap-2 w-1/3">
                <input
                  checked={isGeneral}
                  type="checkbox"
                  id="role"
                  name="role"
                  onChange={(e) => setIsGeneral(e.target.checked)}
                />
                <p> General</p>
              </div>
              {isGeneral === false && (
                <div className="w-2/3">
                  <FormControl fullWidth className="mb-8">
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
                  <FormControl fullWidth className="mb-8">
                    <InputLabel id="employee-label">
                      Select Employee Name
                    </InputLabel>
                    <Select
                      defaultValue=""
                      labelId="employee-label"
                      id="employee_name"
                      name="employee_name"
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
          <p className="text-[14px] mb-8">Select Service & Salary Item</p>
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
            <div>
              <FormControl fullWidth className="my-8">
                <InputLabel id="salary-item-label">
                  Select Salary Item
                </InputLabel>
                <Select
                  defaultValue=""
                  labelId="salary-item-label"
                  id="salary-item"
                  name="salary_item"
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

              <Button
                // onClick={addSalaryItem}
                disabled={salaryItems.length === 0}
                color="secondary"
                variant="contained"
                fullWidth
              >
                ADD
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-10 flex gap-4">
          <Button variant="contained" color="secondary">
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
