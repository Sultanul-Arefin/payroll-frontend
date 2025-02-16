import React from "react";
export default function PayslipSetupDocs() { 
  // Payslip Setup Content
  const payslipSetup = {
    manualPayslip: {
      header: "Manual Payslip",
      purpose: [
        "View a list of all payslips generated for employees.",
        "View or delete a payslip from the list by clicking the appropriate option on the right-hand side.",
        "The manager or administrator can process an employee's salary and generate a payslip.",
      ],
      procedure: [
        'Click on "Create New Payslip (manual input)" at the top right corner of the page.',
        "Select the department, employee name, and the pay frequency type for the specific employee.",
        "Choose the month for which the admin wants to generate the payslip.",
        "Select the pay item from the dropdown menu and enter the quantity for that pay item.",
        "The pay item value will be based on an hourly rate, with one day equivalent to 8 hours (Depend on company policy).",
        "All pay items, except bonuses (such as maternity leave, sick leave, holiday leave, absences, overtime), are generated automatically when requested from the employee's staff panel.",
        "The admin can also add and modify pay item values based on employee reports.",
        "The admin will add a bonus value to be included on the payslip.",
        'Finally, click "View Payslip" to generate the payslip and save it in the database.',
        "Once the payslip is generated for a specific month, it will be available on the staff dashboard.",
        'To view any payslip, click the "view" button on the right side of each payslip in the list.',
        "The admin can delete and rerun the payslip for next month for that employee if the item values remain unchanged.",
      ],
    },
    autoPayslip: {
      header: "Auto Payslip (Attendance based)",
      purpose: [
        "To generate payslips for all employees department-wise.",
        "To save time and facilitate easy calculations.",
      ],
      procedure: [
        "To process department-wise auto payslips, ensure that every employee in each department regularly marks their attendance.",
        'Click on "Auto payslip (attendance based)" at the top right corner of the page.',
        "Select the department, the month for which the payslip is being processed, and the payment date.",
        'Finally, click "Run Payslip" to generate the payslip, then reload the main page to view all the payslips.',
      ],
      calculation: [
        "Each employee's payslip displays their fixed salary along with any deductions and additions.",
        "After all items are calculated, the net pay for the employee is displayed on the payslip.",
        "The deductions rate from an employee's fixed salary include: unpaid sick leave, absence, income tax, employee contributions, additional taxes, and complementary deductions (optional).",
        "The additions rate from an employee's fixed salary include: Bonus, Overtime, Double overtime, taxable and non-taxable items.",
        "Income tax will be deducted from taxable gross pay.",
        "Each employee's company contribution rate will appear on their payslip to inform them, but it may not be calculated in the current payslip (depends on company policy).",
        "Holiday balance will appear at the bottom of the payslip, where taken days are shown monthly, and the due balance appears yearly.",
      ],
      tipsAndTricks: [
        "The admin can view the payslip for any selected month by using the 'select month' option located in the top right corner of the payslip main page.",
        {
          tip: "Users can change the country-specific payslip by updating the employee profile. Here's how:",
          steps: [
            "Step 1: Suppose an employee's payslip information is currently based in the USA. If the admin wants to convert it to a UK payslip, go to the selected employee's profile. Click the 'Action' button and select 'Update.' Then, navigate to the 'Office Details' page and change the 'Payslip type' accordingly.",
            "Step 2: After updating, reload the page. Go to the 'Payroll' module, click on 'Create Payslip,' select the specific employee, and then click 'Rerun' to generate the new payslip.",
            "Step 3:  The admin can alter the payslip without rerunning it by simply changing it in the employee profile. Additionally, they can run multiple payslips for each staff member based on geographic location requirements, and the payslip can be viewed in multiple languages on the staff dashboard.",
          ],
        },
        " A link will appear on the below of main payslip page when the admin put the cursor over the 'View' button to access specific country-wise payslips among different types of payslips.",
      ],
    },
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Manual Payslip Section */}
      <h2 className="text-3xl font-semibold mb-4">
        {payslipSetup.manualPayslip.header}
      </h2>
      <h3 className="text-xl font-semibold mb-2">Purpose:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.manualPayslip.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">Procedure:</h3>
      <h3 className="text-xl font-semibold mb-2">Generate Payslip</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.manualPayslip.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>

      {/* Auto Payslip Section */}
      <h2 className="text-3xl font-semibold mb-4">
        {payslipSetup.autoPayslip.header}
      </h2>
      <h3 className="text-xl font-semibold mb-2">Purpose:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.autoPayslip.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">Procedure:</h3>
      <h3 className="text-xl font-semibold mb-2">Generate Payslip</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.autoPayslip.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>

      {/* Auto Payslip Calculation Section */}
      <h3 className="text-xl font-semibold mb-2">
        How to Calculate Payslip Items:
      </h3>
      <ul className="list-disc ml-16 mb-2">
        {payslipSetup.autoPayslip.calculation.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <p className="italic mt-8 mb-16">
        Note: Here is the payslip calculation based on general guidelines. Users
        can modify it according to their company rules and regulations.
      </p>

      {/* Tips and Tricks Section */}
      <h3 className="text-xl font-semibold mb-2">Tips and Tricks:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.autoPayslip.tipsAndTricks.map((item, index) => (
          <li key={index} className="mb-2">
            {typeof item === "string" ? (
              item
            ) : (
              <>
                {item.tip}
                <ul className="ml-6 mt-2">
                  {item.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
