import React from "react";
import { useTranslation } from "react-i18next";

export default function EmployeeSetupDocs() {
  const { t } = useTranslation();

  // Employee Profile Content
  const employeeProfile = {
    header: t("EmployeeProfile"),
    purpose: [
      t("EmployeePurposeDescription1"),
      t("EmployeePurposeDescription2"),
    ],
    procedure: [
      t("EmployeeProcedureDescription1"),
      t("EmployeeProcedureDescription2"),
      t("EmployeeProcedureDescription3"),
      t("EmployeeProcedureDescription4"),
      t("EmployeeProcedureDescription5"),
      t("EmployeeProcedureDescription6"),
      t("EmployeeProcedureDescription7"),
      t("EmployeeProcedureDescription8"),
      t("EmployeeProcedureDescription9"),
      t("EmployeeProcedureDescription10"),
      t("EmployeeProcedureDescription11"),
      t("EmployeeProcedureDescription12"),
    ],
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Employee Profile Section */}
      <h2 className="text-3xl font-semibold mb-4">{employeeProfile.header}</h2>
      <h3 className="text-xl font-semibold mb-2">{t("Purpose")}</h3>
      <ul className="list-disc ml-16 mb-16">
        {employeeProfile.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">{t("Procedure")}</h3>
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
