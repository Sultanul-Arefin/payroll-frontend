import React from "react";
import { useTranslation } from "react-i18next";

export default function PayslipItemSetupDocs() {
  const { t } = useTranslation();

  // Payslip Setup Content
  const payslipSetup = {
    payslipItem: {
      header: t("PayslipItem"),
      purpose: [
        t("PayslipItemPurposeDescription1"),
        t("PayslipItemPurposeDescription2"),
      ],
      procedure: [
        t("PayslipItemProcedureDescription1"),
        t("PayslipItemProcedureDescription2"),
        t("PayslipItemProcedureDescription3"),
        t("PayslipItemProcedureDescription4"),
        t("PayslipItemProcedureDescription5"),
        t("PayslipItemProcedureDescription6"),
      ],
      howToCreatePayslipItem: [
        t("PayslipItemHowToCreatePayslipItemStep1"),
        t("PayslipItemHowToCreatePayslipItemStep2"),
        t("PayslipItemHowToCreatePayslipItemStep3"),
        t("PayslipItemHowToCreatePayslipItemStep4"),
        t("PayslipItemHowToCreatePayslipItemStep5"),
      ],
    },
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Payslip Item */}
      <h3 className="text-xl font-semibold mb-2">{payslipSetup.payslipItem.header}</h3>
      <h3 className="font-semibold mb-2">{t("Purpose")}</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipItem.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="font-semibold mb-2">{t("Procedure")}</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.payslipItem.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="font-semibold mb-2">{t("HowToCreatePayslipItem")}</h3>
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
