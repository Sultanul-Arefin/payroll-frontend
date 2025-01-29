import React from "react";

export default function CompanySetupDocs() {
  // Company Setup Content
  const companySetup = {
    header: "Company Setup",
    purpose: [
      "View the company details, and also update them. First, create a company profile to save the details of the company.",
      "View the existing company department that are listed in the add department.",
      "View the company payslip settings in general and leave settings.",
    ],
    procedure: [
      "Upload the logo of your company.",
      "Enter the company name, address, contact number, email address, and other required details to create the company profile.",
      "Company website: Enter the URL of the official website of the company.",
      "Fiscal year: Here the user will have to enter the date from when the fiscal year will start and when it will end.",
      'If the user wants to add a department, go to the "Add Department" module.',
      'Employees\' designation can be added by the "Add Designation" module.',
      "Total number of working hours per day in a week with lunch and other breaks.",
      "Total number of leaves per year.",
    ],
    update: [
      "Once the company profile has been created, the user can visit and view the company details and update them by clicking on the update button at the bottom of the page.",
      "Users can update the department name if they want to change any existing department to a new one.",
      "An admin can update the designation if they want to change any existing designation to a new one.",
      "Working hours and leaves are editable once set in the quick payslip settings.",
    ],
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Company Setup Section */}
      <h2 className="text-3xl font-semibold mb-16">{companySetup.header}</h2>
      <h3 className="text-xl font-semibold mb-4">Purpose:</h3>
      <ul className="list-disc ml-16 mb-16">
        {companySetup.purpose.map((item, index) => (
          <li key={index} className="mb-4">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-4">Procedure:</h3>
      <ul className="list-disc ml-16 mb-16">
        {companySetup.procedure.map((item, index) => (
          <li key={index} className="mb-4">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-4">Update:</h3>
      <ul className="list-disc ml-16">
        {companySetup.update.map((item, index) => (
          <li key={index} className="mb-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
