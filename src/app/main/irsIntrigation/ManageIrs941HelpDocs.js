import React from "react";

export default function ManageIrs941HelpDocs() {
  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* ================= Part 3 Only ================= */}
      <section className="bg-white shadow-lg rounded-2xl p-20 border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-purple-700">
          🚀 User Manual – Form 941 Submission Process
        </h1>

        {/* 1. Validate Form */}
        <h2 className="text-xl font-semibold mb-3">1. Validate Form</h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>After entering all required information, click the <strong>Validate</strong> button.</li>
          <li>If validation is successful, proceed to the next step.</li>
          <li>If validation fails, correct and update the form data before continuing.</li>
        </ul>

        {/* 2. Generate PDF */}
        <h2 className="text-xl font-semibold mb-3">2. Generate PDF</h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>Click the <strong>Generate</strong> button to create the PDF version of the form.</li>
          <li>Once generated, a <strong>Download</strong> button will appear.</li>
          <li>Download the PDF and carefully verify all details for accuracy.</li>
        </ul>

        {/* 3. Signature */}
        <h2 className="text-xl font-semibold mb-3">
          3. Signature (Form 8453-EMP, if applicable)
        </h2>
        <ul className="list-disc list-inside mb-8 text-gray-700 space-y-1">
          <li>If the required signature type is <strong>FORM-8453-EMP</strong>, you must:</li>
          <ul className="list-disc list-inside ml-6 space-y-1">
            <li>Download Form 8453-EMP.</li>
            <li>Obtain the signature on the form.</li>
            <li>Upload the signed form into the system.</li>
          </ul>
          <li>If the signature type is not FORM-8453-EMP, this step is not required.</li>
        </ul>

        {/* 4. Transmit Form */}
        <h2 className="text-xl font-semibold mb-3">4. Transmit Form</h2>
        <p className="mb-8 text-gray-700 leading-relaxed">
          Once the form is validated and signed (if required), click the{" "}
          <strong>Transmit</strong> button to officially submit the form to the IRS.
        </p>

        {/* 5. Check Status */}
        <h2 className="text-xl font-semibold mb-3">5. Check Status</h2>
        <p className="text-gray-700 leading-relaxed">
          To track the submission status, click the <strong>Check Status</strong> button. 
          The system will display the current status of your filing 
          (e.g., Pending, Accepted, or Rejected).
        </p>
      </section>
    </div>
  );
}
