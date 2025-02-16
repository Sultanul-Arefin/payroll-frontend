import React from "react";
export default function PayslipItemSetupDocs() {  
  // Payslip Setup Content
  const payslipSetup = {
    payslipItem: {
      header: "Payslip Item",
      purpose: [
        "View a list of all the payslip items that have been generated for the employees.",
        "To create the salary items in various categories for selected employees.",
      ],
      procedure: [
        "In the wages section, the admin can view all items for specific employees, including ordinary wages, maternity leave, holiday pay, bonuses, overtime, double overtime rates etc.",
        "The admin can also update the wage rates for any specific employee in the wages section by clicking 'Action' button.",
        "All item rates can be entered as either a specific amount or a percentage.",
        "Staff deductions for absences and unpaid sick leave can be viewed in the staff deduction section, and the amount can also be changed.",
        "On the salary items page, the admin can use the 'View' option to see taxable and non-taxable allowances, income taxes, additional taxes, company deductions, and employee contributions for each category.",
        "The amounts for the items mentioned above will be adjustable once issued to each employee.",
      ],
      howToCreatePayslipItem: [
        "Step 1: Create the item's name under a specific category in the 'add items' option located at the top left corner of the main page.",
        "For example, if the admin wants to give a home allowance under the non-taxable category, they should go to 'Add Items', select the category, enter the item name, and finally click 'Add'.",
        "Step 2: Once the item's name is created, go to the 'Create Payslip Item' located at the top left corner of the main page. Select the service name, salary item, enter the amount, and issue the services for general or departmental employees.",
        "Step 3: To issue income tax for any employee, the admin can choose to apply either a straight method or a split method based on thresholds, according to the employee's preference or the company's policy.",
        "Step 4: Company deductions and employee contributions can be applied for any specific employee from the government and other complementary deduction categories.",
      ],
    },
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Payslip Item */}
      <h3 className="text-xl font-semibold mb-2">Payslip Item</h3>
      <h3 className="font-semibold mb-2">Purpose</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipItem.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="font-semibold mb-2">Procedure</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipItem.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="font-semibold mb-2">How To Create Payslip Item</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipItem.howToCreatePayslipItem.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
