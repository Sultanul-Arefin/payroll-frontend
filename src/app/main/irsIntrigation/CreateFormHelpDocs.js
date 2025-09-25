import React from "react";

export default function CreateFormHelpDocs() {
  return (
    <div className="m-24 p-24 bg-white rounded-xl space-y-12">
      {/* ================= Part 1 ================= */}
      <section className="bg-white shadow-lg rounded-2xl p-20 border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-blue-700">
          📘 User Manual – IRS Form 941 Setup Guide
        </h1>
        <p className="mb-8 text-gray-700 leading-relaxed">
          This User Manual provides step-by-step instructions for setting up IRS
          Form 941 in the Payroll System.
        </p>

        {/* Step 1 */}
        <h2 className="text-xl font-semibold mb-3">Step 1: Company Setup</h2>
        <p className="mb-3">
          Before submitting Form 941, you must configure the company’s basic
          information in the system.
        </p>
        <h3 className="font-medium mb-2">Required Information:</h3>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Company Name</li>
          <li>EIN (Employer Identification Number)</li>
          <li>Company Email</li>
          <li>Contact Person Name</li>
          <li>Phone Number</li>
        </ul>

        {/* Step 2 */}
        <h2 className="text-xl font-semibold mb-3">Step 2: Salary Items Setup</h2>
        <p className="mb-3">
          To calculate payroll taxes, you must create salary items under two
          categories:
        </p>

        <h3 className="font-medium mb-2">
          A. Additional Taxes (Tax Top-Up) – Employee Contribution
        </h3>
        <p className="mb-2">This category is for taxes withheld from employees’ pay.</p>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Federal Income Tax</li>
          <li>Social Security</li>
          <li>Medicare</li>
        </ul>

        <h3 className="font-medium mb-2">
          B. Government Deductions – Company Contribution
        </h3>
        <p className="mb-2">This category is for employer-paid contributions.</p>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Federal Income Tax</li>
          <li>Social Security</li>
          <li>Medicare</li>
          <li>SUTA</li>
          <li>FUTA</li>
        </ul>

        {/* Step 3 */}
        <h2 className="text-xl font-semibold mb-3">Step 3: Payslip Item Setup</h2>
        <h3 className="font-medium mb-2">
          A. Additional Taxes Category (Employee Contribution)
        </h3>
        <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">
          <li>Federal Income Tax</li>
          <li>Social Security</li>
          <li>Medicare</li>
        </ul>

        <h3 className="font-medium mb-2">
          B. Government Deductions Category (Company Contribution)
        </h3>
        <p className="mb-3">
          When creating payslip items, you must correctly assign values to{" "}
          <strong>Employee Contribution</strong> and{" "}
          <strong>Company Contribution</strong> fields.
        </p>
        <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">
          <li>Company Contribution Field = Enter Amount</li>
          <li>Employee Contribution Field = Enter 0</li>
        </ul>

        <h4 className="font-medium mb-2">Items:</h4>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Federal Income Tax</li>
          <li>Social Security</li>
          <li>Medicare</li>
          <li>SUTA</li>
          <li>FUTA</li>
        </ul>
      </section>

      {/* Divider between sections */}
      <div className="border-t border-gray-300"></div>

      {/* ================= Part 2 ================= */}
      <section className="bg-white shadow-lg rounded-2xl p-20 border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-green-700">
          📝 User Manual – Create Form 941
        </h1>

        {/* 1 */}
        <h2 className="text-xl font-semibold mb-3">1. Return Header</h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Form Type → Select <strong>FORM941</strong></li>
          <li>Tax Year → Enter the applicable tax year (e.g., 2025)</li>
          <li>Quarter → Choose Q1, Q2, Q3, or Q4</li>
        </ul>

        {/* 2 */}
        <h2 className="text-xl font-semibold mb-3">2. Business Information</h2>
        <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">
          <li>Contact Name → Full name of authorized contact</li>
          <li>Phone → Contact phone number</li>
          <li>Email → Valid email address</li>
          <li>Business Type → e.g., CORP</li>
          <li>Kind of Employer → e.g., Regular941</li>
        </ul>
        <h3 className="font-medium mb-2">Special Conditions (Checkboxes):</h3>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Business Terminated</li>
          <li>Foreign Business</li>
          <li>Business Closed</li>
          <li>Business Transferred</li>
          <li>Seasonal Employer</li>
        </ul>

        {/* 3 */}
        <h2 className="text-xl font-semibold mb-3">3. Signing Authority</h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Name of authorized signer</li>
          <li>Phone → Signing authority’s phone number</li>
          <li>Business Member Type → Member / Partner / Officer</li>
        </ul>

        {/* 4 */}
        <h2 className="text-xl font-semibold mb-3">4. Address Information</h2>
        <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">
          <li>Address Line 1 → Primary business address</li>
          <li>City → City name</li>
          <li>State → Select from dropdown</li>
          <li>Zip Code → 5-digit postal code</li>
        </ul>
        <p className="mb-3 font-medium">If “Foreign Business” is checked:</p>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Address Line 1 & 2 → Business address</li>
          <li>City, State/Province</li>
          <li>Country</li>
          <li>Postal Code</li>
        </ul>

        {/* 5 */}
        <h2 className="text-xl font-semibold mb-3">5. Third Party Designee</h2>
        <p className="mb-8 text-gray-700 leading-relaxed">
          Checkbox → Select if a third-party designee is authorized. If unchecked, only company officials can handle submission.
        </p>

        {/* 6 */}
        <h2 className="text-xl font-semibold mb-3">6. Signature Type</h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li><strong>ONLINE_SIGN_PIN</strong> → Enter PIN if using online signature</li>
          <li>FORM_8453_EMP</li>
          <li>REPORTING_AGENT</li>
          <li>ERO</li>
        </ul>

        {/* 7 */}
        <h2 className="text-xl font-semibold mb-3">7. Tax Information</h2>
        <p className="mb-3 text-gray-700">
          (Auto-calculated – manual input only if required)
        </p>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Wages Not Subject to SS/Medicare</li>
          <li>Taxable Wages (Tips, Additional Medicare)</li>
          <li>Tax on Social Security Tips Reported</li>
          <li>Current Quarter Sick Pay Tax Paid by 3rd Party</li>
          <li>Deposit Amount</li>
          <li>Overpayment Recovery Type → Refund or Credit</li>
        </ul>

        {/* 8 */}
        <h2 className="text-xl font-semibold mb-3">8. IRS Payment Information</h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Payment Type → EFTPS or other method</li>
          <li>Bank Routing Number</li>
          <li>Bank Account Number</li>
          <li>Account Type → Checking / Savings</li>
        </ul>

        {/* 9 */}
        <h2 className="text-xl font-semibold mb-3">9. Deposit Information</h2>
        <p className="text-gray-700 leading-relaxed">
          Enter deposit details as required by IRS rules.
        </p>
      </section>
    </div>
  );
}
