import React from "react";
export default function PayslipHistoryDocs() {
  // Payslip Setup Content
  const payslipSetup = {
    payslipHistory: {
      header: "Payslip History",
      purpose: [
        "To review the salary history of a specific employee for any given month.",
      ],
      procedure: [
        "Choose the employee whose salary records you want to view.",
        "Select the range of months.",
        "A list of salaries paid to selected employees will be displayed.",
      ],
    },
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      <h3 className="text-xl font-semibold mb-2">Payslip History</h3>
      <h3 className="font-semibold mb-2">Purpose:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipHistory.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="font-semibold mb-2">Procedure:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipHistory.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
