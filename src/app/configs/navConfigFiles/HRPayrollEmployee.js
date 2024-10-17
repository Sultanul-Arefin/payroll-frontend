// import { useTranslation } from "react-i18next";
// const {t} = useTranslation();

export const HRPayrollEmployee = [
    {
      id: "home",
      title: "Home",
      // translate: `${t("HOME")}`,
      translate: "HOME",
      type: "item",
      icon: "heroicons-outline:home",
      url: "/home",
    },
    {
      id: "configuration",
      title: "Configuration",
      type: "item",
      icon: "heroicons-outline:adjustments",
      translate: "CONFIGURATION",
      url:"/company/details",
    },
    {
      id: "employee",
      title: "Employee",
      type: "item",
      icon: "heroicons-outline:user",
      translate: "EMPLOYEE",
      url: "/profile",
    },
    {
      id: "payroll",
      title: "Payroll",
      type: "item",
      icon: "heroicons-outline:credit-card",
      url: "/payroll/payslip",
      translate: "PAYROLL",
    },
    {
      id: "projects",
      title: "Projects",
      type: "item",
      icon: "heroicons-outline:view-boards",
      url: "/projects",
      translate: "PROJECTS",
    },
    {
      id: "attendance",
      title: "Attendance",
      type: "item",
      icon: "heroicons-outline:finger-print",
      translate: "APPEARANCE",
      url: "/attandance",
    },
    {
      id: "leave",
      title: "Leave",
      type: "item",
      icon: "heroicons-outline:login",
      translate: "Leave",
      url: "/leave",
    },
  ];