import React from "react";
import { useTranslation } from "react-i18next";

export default function PayslipHistoryDocs() {
  const { t } = useTranslation();

  // Payslip History Content
  const payslipSetup = {
    payslipHistory: {
      header: t("PayslipHistoryHeader"),
      purpose: [
        "The Payslip History feature allows you to review the salary history of employees for any selected period.You can filter by department, employee, and date range to view past payslips."
      ],
      procedure: [
        "Choose a department from the dropdown. To view all employees across departments, select 'All Department'.",
        "If a specific department is selected, the employee dropdown will populate automatically with employees from that department. To view all employees in the selected department, leave the Employee field blank or select 'All Employee'.",
        "Choose the From and To months using the date pickers. The system will display payslips within this date range.",
        "After selecting the filters, the list of payslips will appear below. Each entry shows the employee name, email, department, month, payment date, and an action button to view the full payslip."
      ],
    },
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      <h3 className="text-xl font-semibold mb-2">{payslipSetup.payslipHistory.header}</h3>
      
      {/* Purpose Section */}
      <h3 className="font-semibold mb-2">{t("Purpose")}:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipHistory.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      
      {/* Procedure Section */}
      <h3 className="font-semibold mb-2">{t("Procedure")}:</h3>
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
