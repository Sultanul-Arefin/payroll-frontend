import React from "react";

export default function EmployeeSetupDocs() {
  // Employee Profile Content
  const employeeProfile = {
    header: "Employee Profile",
    purpose: [
      "To create the list of employees of each department.",
      "To view the list of existing employees.",
    ],
    procedure: [
      'Click "Add Employee" at the top right corner of the page.',
      "Fill out the personal information form by uploading the employee's photo and providing the other required details.",
      'Click "Next" to provide the office details for this employee.',
      "An admin can select each employee's manager or line manager from the office details page to assign tasks.",
      "Employee payslip types can be saved on the office details page and changed if necessary.",
      'From the office details page, select the attendance type as "Web" if you are marking attendance through payroll software, and select "Machine" if you are using the biometric machine.',
      'For employees with a fixed salary, please check the box for "Wages Set Up"(by  ✔) on the office details page.',
      "Once the fixed salary is inserted, other pay items will appear automatically and can be changed if needed.",
      "For employees with an hourly salary, only the ordinary time rate needs to be provided on the office details page.",
      'Click "Next" to upload employee\'s contact documents, official documents, and any other relevant documents(optional).',
      "Once the employee profile is created, the admin can change the status by selecting options like update, archive or terminate.",
      "An admin can view archived employees in the deactivate list at the top left corner of the page.",
    ],
  };
  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Employee Profile Section */}
      <h2 className="text-3xl font-semibold mb-4">{employeeProfile.header}</h2>
      <h3 className="text-xl font-semibold mb-2">Purpose:</h3>
      <ul className="list-disc ml-16 mb-16">
        {employeeProfile.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">Procedure:</h3>
      <ul className="list-disc ml-16 mb-16">
        {employeeProfile.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
