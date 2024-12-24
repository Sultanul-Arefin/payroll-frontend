import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { Button, FormControl, InputLabel, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { MoonLoader } from "react-spinners";
import { AuthContext } from "src/app/context/AuthProvider";

export default function CreatePayslipItems() {
  const { t } = useTranslation();
  const accessToken = localStorage.getItem("accessToken");
  const { videos } = useContext(AuthContext);
  const navigate = useNavigate();
  // data state manage
  const [loader, setLoader] = useState(false);
  const [isGeneral, setIsGeneral] = useState(false);
  const [isAmount, setIsAmount] = useState(true);
  const [isPercentage, setIsPercentage] = useState(false);
  const [serviceId, setServiceId] = useState("");
  const [taxType, setTaxType] = useState("");
  const [startPercentage, setStartPercentage] = useState("");
  const [endPercentage, setEndPercentage] = useState("");
  const [amount, setAmount] = useState(null);
  const [companyDeduction, setCompanyDeduction] = useState(null);
  const [employeeDeduction, setEmployeeDeduction] = useState(null);
  const [employeeContribution, setEmployeeContribution] = useState(null);

  // data array manage
  const [addItemCategories, setAddItemCategories] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [salaryItems, setSalaryItems] = useState([]);
  const [countryStartLetter, setCountryStartLetter] = useState("");
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");

  //set percentage
  useEffect(() => {
    if (taxType === "threshold") {
      setIsPercentage(true);
      setIsAmount(false);
    } else {
      setIsPercentage(false);
      setIsAmount(true);
    }
  }, [taxType]);

  //get salary items
  useEffect(() => {
    if (!serviceId) return;
    let url = `${process.env.REACT_APP_API_ROOT}/salary-items/${serviceId}`;
    if (selectedCountry !== "") {
      url = `${process.env.REACT_APP_API_ROOT}/salary-items/${serviceId}?country_id=${selectedCountry}`;
    }
    if (serviceId === 5 && taxType !== "") {
      url = `${url}?tax_type=${taxType}`;
    }
    if (serviceId !== 5 || (serviceId === 5 && taxType !== "")) {
      fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => setSalaryItems(data.data));
    }
  }, [serviceId, selectedCountry, taxType, accessToken]);

  //get add items categories
  useEffect(() => {
    const fetchData = async () => {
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
    };

    fetchData();
  }, []);

  //get countries
  useEffect(() => {
    // If countryStartLetter is empty, don't fetch countries
    if (!countryStartLetter) {
      setCountries([]); // Clear previous countries
      return;
    }

    // Fetch countries based on the starting letter
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${
            process.env.REACT_APP_API_ROOT
          }/country-list?starts_with=${countryStartLetter.toLowerCase()}`,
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

        // Set the countries data when the API call is successful
        setCountries(jsonData.data || []); // In case the data is empty or undefined, fallback to an empty array
      } catch (error) {
        console.error("Error fetching countries:", error);
        toast.error("An error occurred while fetching countries.");
      }
    };

    // Call the fetch function
    fetchData();
  }, [countryStartLetter]); // Re-run when countryStartLetter changes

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

  //handle Add Salary
  const handleAddSalary = (e) => {
    setLoader(true);
    e.preventDefault();
    const salary_item_id = parseInt(e.target.salary_item_id.value);
    let postData = {};
    if (isGeneral === true) {
      postData = {
        is_general: 1,
        salary_item_id: salary_item_id,
        amount,
        is_percentage: isPercentage === true ? 1 : 0,
        company_deduction: companyDeduction,
        employee_contribution: employeeContribution,
        employee_deduction: employeeDeduction,
        tax_type: taxType,
        start_percentage_after: startPercentage,
        end_percentage_at: endPercentage,
      };
    } else {
      postData = {
        is_general: 0,
        salary_item_id: salary_item_id,
        amount,
        employee_id: parseInt(e.target.employee_id.value),
        is_percentage: isPercentage === true ? 1 : 0,
        company_deduction: companyDeduction,
        employee_contribution: employeeContribution,
        employee_deduction: employeeDeduction,
        tax_type: taxType,
        start_percentage_after: startPercentage,
        end_percentage_at: endPercentage,
      };
    }

    console.log(postData);

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(postData),
    };
    fetch(
      `${process.env.REACT_APP_API_ROOT}/associate-salary-items-with-employees`,
      requestOptions
    )
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (jsonResponse.status === "success") {
          navigate("/payroll/categorey-list");
          setLoader(false);
          toast.success(jsonResponse.message);
        } else if (jsonResponse.status === "error") {
          if (jsonResponse.message === "Unauthenticated Request!") {
            navigate("/sign-in");
          } else {
            toast.error(jsonResponse.message);
            setLoader(false);
          }
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="p-24 min-h-screen">
      <div className="flex items-center gap-8">
        <p className="text-xl font-bold dark:text-white">
          {t("CreatePayslipItem")}
        </p>
        {videos !== null && (
          <Button target="_blank" component={Link} to={videos[3]?.video_link}>
            <YouTubeIcon color="error" />
          </Button>
        )}
      </div>

      <form
        onSubmit={handleAddSalary}
        className="mt-5 rounded-md bg-white p-24 shadow-md"
      >
        <div className="mt-16 grid grid-cols-2 gap-16">
          <div className="flex flex-col gap-16">
            <FormControl fullWidth className="">
              <InputLabel id="select-service-label">
                {t("SelectService")}
              </InputLabel>
              <Select
                defaultValue=""
                labelId="select-service-label"
                id="select-service"
                name="service_name"
                label={t("SelectService")}
                onChange={(e) => {
                  setServiceId(e.target.value);
                  setTaxType("");
                  setSelectedCountry("");
                }}
              >
                {addItemCategories?.map((c, i) => (
                  <MenuItem key={i} value={c.id}>
                    {c.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {serviceId === 5 && (
              <FormControl fullWidth>
                <InputLabel id="select-tax-type-label">
                  Select Tax Type
                </InputLabel>
                <Select
                  labelId="select-tax-type-label"
                  id="select-categorey"
                  name="categorey_name"
                  onChange={(e) => setTaxType(e.target.value)}
                  label="Select Tax Type"
                >
                  <MenuItem value="straight">Straight</MenuItem>
                  <MenuItem value="threshold">Threshold</MenuItem>
                </Select>
              </FormControl>
            )}

            {(serviceId !== 5 || (serviceId === 5 && taxType !== "")) && (
              <FormControl fullWidth>
                <InputLabel id="salary-item-label">
                  {t("SelectSalaryItem")}
                </InputLabel>
                <Select
                  defaultValue=""
                  labelId="salary-item-label"
                  id="salary-item"
                  name="salary_item_id"
                  label={t("SelectSalaryItem")}
                  disabled={salaryItems?.length === 0}
                >
                  {salaryItems?.map((si, i) => (
                    <MenuItem key={i} value={si.id}>
                      {si.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </div>
          <div className="flex flex-col gap-16">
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
                {Array.from(Array(26), (e, i) =>
                  String.fromCharCode(65 + i)
                ).map((letter) => (
                  <MenuItem key={letter} value={letter}>
                    {letter}
                  </MenuItem>
                ))}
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
        </div>

        {serviceId === 5 && taxType === "threshold" && (
          <div className="flex flex-col sm:flex-row gap-16 mt-16">
            <TextField
              className=""
              label="Start Percentage After"
              name="start_percentage"
              fullWidth
              onChange={(e) => setStartPercentage(e.target.value)}
            />
            <TextField
              className=""
              label="End Percentage At"
              name="end_percentage"
              fullWidth
              onChange={(e) => setEndPercentage(e.target.value)}
            />
          </div>
        )}

        <div className="flex gap-4 text-[14px] mt-16">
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

        <div className="mt-16">
          {serviceId === 7 || serviceId === 8 ? (
            <>
              {/* Amount field for serviceId 7 or 8 */}
              <div className="flex gap-16 mt-16">
                <TextField
                  name="amount"
                  onChange={(e) => setAmount(e.target.value)}
                  label="Enter Amount"
                  fullWidth
                />
              </div>
              {/* Checkboxes for Amount and Percentage for serviceId 7 or 8 */}
              <div className="flex gap-4 text-[14px] mt-16">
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
                  <p>Amount</p>
                </div>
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
                  <p>Percentage</p>
                </div>
              </div>
            </>
          ) : (
            <>
              {(serviceId !== 5 || (serviceId === 5 && taxType !== "")) && (
                <>
                  <div className="flex gap-16 mt-16">
                    <TextField
                      name="amount"
                      onChange={(e) => setAmount(e.target.value)}
                      label="Enter Amount"
                      fullWidth
                    />
                  </div>
                  <div className="flex gap-4 text-[14px] mt-16">
                    {taxType !== "threshold" && (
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
                        <p>Amount</p>
                      </div>
                    )}
                    {serviceId !== 3 && serviceId !== 4 && (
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
                        <p>Percentage</p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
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

        <div className="flex flex-col sm:flex-row gap-16 mt-16">
          {(serviceId === 7 || serviceId === 8) && (
            <TextField
              className=""
              label="Company Deductions"
              name="company_deduction"
              fullWidth
              onChange={(e) => setCompanyDeduction(e.target.value)}
            />
          )}

          {serviceId === 7 && (
            <TextField
              className=""
              label="Employee Contributions"
              name="employee_contribution"
              fullWidth
              onChange={(e) => setEmployeeContribution(e.target.value)}
            />
          )}

          {serviceId === 8 && (
            <TextField
              className=""
              label="Employee Deductions"
              name="employee_deduction"
              fullWidth
              onChange={(e) => setEmployeeDeduction(e.target.value)}
            />
          )}
        </div>

        <div className="mt-16 flex gap-8 items-center">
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
          <Link to="/payroll/categorey-list">
            <Button>{t("Cancel")}</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
