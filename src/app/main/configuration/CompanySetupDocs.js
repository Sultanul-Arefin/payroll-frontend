import React from "react";
import { useTranslation } from "react-i18next";

export default function CompanySetupDocs() {
  const { t } = useTranslation();

  // Company Setup Content
  const companySetup = {
    header: t("CompanySetup"),
    purpose: [
      t("PurposeDescription1"),
      t("PurposeDescription2"),
      t("PurposeDescription3"),
    ],
    procedure: [
      t("ProcedureDescription1"),
      t("ProcedureDescription2"),
      t("ProcedureDescription3"),
      t("ProcedureDescription4"),
      t("ProcedureDescription5"),
      t("ProcedureDescription6"),
      t("ProcedureDescription7"),
      t("ProcedureDescription8"),
    ],
    update: [
      t("UpdateDescription1"),
      t("UpdateDescription2"),
      t("UpdateDescription3"),
      t("UpdateDescription4"),
    ],
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Company Setup Section */}
      <h2 className="text-3xl font-semibold mb-16">{companySetup.header}</h2>
      <h3 className="text-xl font-semibold mb-4">{t("Purpose")}</h3>
      <ul className="list-disc ml-16 mb-16">
        {companySetup.purpose.map((item, index) => (
          <li key={index} className="mb-4">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-4">{t("Procedure")}</h3>
      <ul className="list-disc ml-16 mb-16">
        {companySetup.procedure.map((item, index) => (
          <li key={index} className="mb-4">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-4">{t("Update")}</h3>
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
