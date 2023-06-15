import i18next from "i18next";
import ar from "./navigation-i18n/ar";
import en from "./navigation-i18n/en";
import tr from "./navigation-i18n/tr";

i18next.addResourceBundle("en", "navigation", en);
i18next.addResourceBundle("tr", "navigation", tr);
i18next.addResourceBundle("ar", "navigation", ar);

const navigationConfig = [
  {
    id: "home",
    title: "Home",
    translate: "HOME",
    type: "item",
    icon: "heroicons-outline:home",
    url: "/home",
  },
  // {
  //   id: "projects",
  //   title: "Projects",
  //   translate: "PROJECTS",
  //   type: "item",
  //   icon: "heroicons-outline:presentation-chart-bar",
  //   url: "/projects",
  // },
  // {
  //   id: "authentication",
  //   title: "Authentication",
  //   type: "collapse",
  //   icon: "heroicons-outline:login",
  //   translate: "AUTHENTICATION",
  //   children: [
  //     {
  //       id: "Sign In",
  //       title: "Sign In",
  //       type: "item",
  //       url: "/",
  //       end: true,
  //     },
  //   ],
  // },
  {
    id: "configuration",
    title: "Configuration",
    type: "collapse",
    icon: "heroicons-outline:adjustments",
    translate: "CONFIGURATION",
    children: [
      {
        id: "company_details",
        title: "Company Details",
        type: "item",
        url: "/company/details",
        end: true,
      },
      {
        id: "add_department",
        title: "Add Department",
        type: "item",
        url: "/company/add-department",
        end: true,
      },
    ],
  },
  {
    id: "employee",
    title: "Employee",
    type: "collapse",
    icon: "heroicons-outline:user",
    translate: "EMPLOYEE",
    children: [
      {
        id: "employee_list",
        title: "Employee List",
        type: "item",
        url: "/company/employee",
        end: true,
      },
    ],
  },
  {
    id: "payroll",
    title: "Payroll",
    type: "collapse",
    icon: "heroicons-outline:credit-card",
    translate: "PAYROLL",
    children: [
      {
        id: "employee_list",
        title: "Salary Items",
        type: "item",
        url: "/payroll/categorey-list",
        end: true,
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    type: 'item',
    icon: 'heroicons-outline:view-boards',
    url: '/projects',
    translate: 'PROJECTS',
  },
];

export default navigationConfig;
