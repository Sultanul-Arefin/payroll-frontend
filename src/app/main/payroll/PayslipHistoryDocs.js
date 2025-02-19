import React from "react";
import { useTranslation } from "react-i18next";

export default function PayslipHistoryDocs() {
  const { t } = useTranslation();

  // Payslip History Content
  const payslipSetup = {
    payslipHistory: {
      header: t("PayslipHistoryHeader"),
      purpose: [
        t("PayslipHistoryPurpose1"),
      ],
      procedure: [
        t("PayslipHistoryProcedure1"),
        t("PayslipHistoryProcedure2"),
        t("PayslipHistoryProcedure3"),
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
