import React from "react";

export default function CreateForm940HelpDocs() {
  return (
    <div className="m-24 p-24 bg-white rounded-xl space-y-12">
      {/* ================= Part 1 ================= */}
      <section className="bg-white shadow-lg rounded-2xl p-20 border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-blue-700">
          📘 User Manual – IRS Form 940 Setup Guide
        </h1>
        <p className="mb-8 text-gray-700 leading-relaxed">
          This User Manual provides step-by-step instructions for setting up IRS
          Form 941 in the Payroll System.
        </p>

        {/* Step 1 */}
        <h2 className="text-xl font-semibold mb-3">Step 1: Company Setup</h2>
        <p className="mb-3">
          Before submitting Form 940, you must configure the company’s basic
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

      <section className="bg-white shadow-lg rounded-2xl p-20 border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-blue-700">
          📘 User Manual – Creating Form 940
        </h1>
        <p className="mb-8 text-gray-700">
          This module allows you to create IRS Form 940 (Employer’s Annual
          Federal Unemployment Tax Return). Follow the steps below to complete
          the form correctly.
        </p>

        {/* 1. Basic Information */}
        <h2 className="text-xl font-semibold mb-3">1. Basic Information</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Form Type → Default: <strong>FORM940</strong></li>
          <li>Tax Year → Select the reporting year (e.g., 2024)</li>
          <li>Phone Extension → Enter business phone extension if applicable</li>
        </ul>

        {/* 2. Business Information */}
        <h2 className="text-xl font-semibold mb-3">2. Business Information</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Business Type → e.g., CORP, LLC, Partnership</li>
          <li>Business Terminated → Check if applicable</li>
          <li>Foreign Business → Check if applicable</li>
        </ul>

        {/* 3. Signing Authority */}
        <h2 className="text-xl font-semibold mb-3">3. Signing Authority</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Signing Authority Name → Authorized person’s name</li>
          <li>Signing Authority Phone → Contact number</li>
          <li>Business Member Type → Owner / Partner / Officer</li>
        </ul>

        {/* 4. US Address */}
        <h2 className="text-xl font-semibold mb-3">4. US Address</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Address Line 1 & 2 → Enter full business address</li>
          <li>City, State, Zip Code → Enter correct location details</li>
        </ul>

        {/* 5. Third Party Designee */}
        <h2 className="text-xl font-semibold mb-3">5. Third Party Designee</h2>
        <p className="mb-6 text-gray-700">
          Has Third Party Designee → Check this box if you allow a third party
          (e.g., Accountant/Tax Preparer) to discuss this form with the IRS.
        </p>

        {/* 6. Signature Details */}
        <h2 className="text-xl font-semibold mb-3">6. Signature Details</h2>
        <p className="mb-2 text-gray-700">Choose a signature type:</p>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li><strong>ONLINE_SIGN_PIN</strong> → Use IRS online PIN</li>
          <li><strong>FORM_8453_EMP</strong> → Sign via Form 8453</li>
          <li><strong>REPORTING_AGENT</strong></li>
          <li><strong>ERO</strong> (Electronic Return Originator)</li>
        </ul>
        <p className="mb-6 text-gray-700">
          → Based on the selected option, enter Online Signature PIN if
          required.
        </p>

        {/* 7. Form 940 Tax Information */}
        <h2 className="text-xl font-semibold mb-3">
          7. Form 940 Tax Information
        </h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Payments Made to Employees → Check if you paid wages</li>
          <li>One State Code → Select state (e.g., NY)</li>
          <li>Credit Reduction → Check if state is subject</li>
          <li>Successor Employer → Check if you took over a business</li>
          <li>Business Closed → Check if applicable</li>
          <li>Multi State → Check if wages were paid in multiple states</li>
        </ul>

        {/* 8. Benefits Information */}
        <h2 className="text-xl font-semibold mb-3">8. Benefits Information</h2>
        <p className="mb-2 text-gray-700">(Select if applicable)</p>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Fringe Benefits</li>
          <li>Retirement / Pension</li>
          <li>Group Term Life Insurance</li>
          <li>Dependent Care</li>
          <li>Other Exempt</li>
        </ul>

        {/* 9. Tax Liability Information */}
        <h2 className="text-xl font-semibold mb-3">
          9. Tax Liability Information
        </h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>Total Deposit Amount → Enter FUTA deposits made</li>
          <li>
            Overpayment Recovery Type → Refund / Apply to Next Return
          </li>
        </ul>

        {/* 10. Quarterly Tax Liability */}
        <h2 className="text-xl font-semibold mb-3">
          10. Quarterly Tax Liability
        </h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>First Quarter</li>
          <li>Second Quarter</li>
          <li>Third Quarter</li>
          <li>Fourth Quarter</li>
        </ul>

        {/* 11. IRS Payment Information */}
        <h2 className="text-xl font-semibold mb-3">
          11. IRS Payment Information
        </h2>
        <p className="mb-6 text-gray-700">
          IRS Payment Type → Default: <strong>EFTPS</strong> (Electronic Federal
          Tax Payment System)
        </p>

        {/* 12. Schedule A Information */}
        <h2 className="text-xl font-semibold mb-3">
          12. Schedule A Information
        </h2>
        <ul className="list-disc list-inside mb-6 text-gray-700 space-y-1">
          <li>State Code → e.g., NY</li>
          <li>Total Taxable FUTA Wages → Enter total wages</li>
          <li>
            Credit Reduction Rate → Enter rate if state is subject to reduction
          </li>
          <li>
            Credit Reduction Amount → Auto-calculates based on wages & rate
          </li>
        </ul>
      </section>
    </div>
  );
}

