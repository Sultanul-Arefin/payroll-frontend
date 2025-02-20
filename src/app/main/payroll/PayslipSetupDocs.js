import React from "react";
import { useTranslation } from "react-i18next";

export default function PayslipSetupDocs() {
  const { t } = useTranslation();

  // Payslip Setup Content
  const payslipSetup = {
    manualPayslip: {
      header: t("ManualPayslip"),
      purpose: [
        t("ManualPayslipPurposeDescription1"),
        t("ManualPayslipPurposeDescription2"),
        t("ManualPayslipPurposeDescription3"),
      ],
      procedure: [
        t("ManualPayslipProcedureDescription1"),
        t("ManualPayslipProcedureDescription2"),
        t("ManualPayslipProcedureDescription3"),
        t("ManualPayslipProcedureDescription4"),
        t("ManualPayslipProcedureDescription5"),
        t("ManualPayslipProcedureDescription6"),
        t("ManualPayslipProcedureDescription7"),
        t("ManualPayslipProcedureDescription8"),
        t("ManualPayslipProcedureDescription9"),
        t("ManualPayslipProcedureDescription10"),
        t("ManualPayslipProcedureDescription11"),
        t("ManualPayslipProcedureDescription12"),
      ],
    },
    autoPayslip: {
      header: t("AutoPayslip"),
      purpose: [
        t("AutoPayslipPurposeDescription1"),
        t("AutoPayslipPurposeDescription2"),
      ],
      procedure: [
        t("AutoPayslipProcedureDescription1"),
        t("AutoPayslipProcedureDescription2"),
        t("AutoPayslipProcedureDescription3"),
        t("AutoPayslipProcedureDescription4"),
      ],
      calculation: [
        t("AutoPayslipCalculationDescription1"),
        t("AutoPayslipCalculationDescription2"),
        t("AutoPayslipCalculationDescription3"),
        t("AutoPayslipCalculationDescription4"),
        t("AutoPayslipCalculationDescription5"),
        t("AutoPayslipCalculationDescription6"),
        t("AutoPayslipCalculationDescription7"),
      ],
      tipsAndTricks: [
        t("AutoPayslipTipsAndTricks1"),
        {
          tip: t("AutoPayslipTipsAndTricks2"),
          steps: [
            t("AutoPayslipTipsAndTricks2Step1"),
            t("AutoPayslipTipsAndTricks2Step2"),
            t("AutoPayslipTipsAndTricks2Step3"),
          ],
        },
        t("AutoPayslipTipsAndTricks3"),
      ],
    },
  };

  return (
    <div className="m-24 p-24 bg-white rounded-xl">
      {/* Manual Payslip Section */}
      <h2 className="text-3xl font-semibold mb-4">
        {payslipSetup.manualPayslip.header}
      </h2>
      <h3 className="text-xl font-semibold mb-2">{t("Purpose")}:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.manualPayslip.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">{t("Procedure")}:</h3>
      <h3 className="text-xl font-semibold mb-2">{t("GeneratePayslip")}</h3>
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
      <h3 className="text-xl font-semibold mb-2">{t("Purpose")}:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.autoPayslip.purpose.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">{t("Procedure")}:</h3>
      <h3 className="text-xl font-semibold mb-2">{t("GeneratePayslip")}</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.autoPayslip.procedure.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>

      {/* Auto Payslip Calculation Section */}
      <h3 className="text-xl font-semibold mb-2">
        {t("HowToCalculatePayslipItems")}:
      </h3>
      <ul className="list-disc ml-16 mb-2">
        {payslipSetup.autoPayslip.calculation.map((item, index) => (
          <li key={index} className="mb-2">
            {item}
          </li>
        ))}
      </ul>
      <p className="italic mt-8 mb-16">
        {t("AutoPayslipCalculationDescription8")}
      </p>

      {/* Tips and Tricks Section */}
      <h3 className="text-xl font-semibold mb-2">{t("TipsAndTricks")}:</h3>
      <ul className="list-disc ml-16 mb-16">
        {payslipSetup.autoPayslip.tipsAndTricks.map((item, index) => (
          <li key={index} className="mb-2">
            {typeof item === "string" ? (
              t(item) // Translate string directly
            ) : (
              <>
                {t(item.tip)} {/* Translate the tip */}
                <ul className="ml-6 mt-2">
                  {Array.isArray(item.steps) &&
                    item.steps.map((step, stepIndex) => (
                      <li key={stepIndex}>{t(step)}</li> // Translate each step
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
