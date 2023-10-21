const permissions = JSON.parse(localStorage.getItem("permissions")) || [];
const user = JSON.parse(localStorage.getItem("userInfo")) || {};
const role = user?.user_role;
console.log(role);
let navigationConfig = [];
if (role === "ADMIN") {
  navigationConfig = [
    {
      id: "home",
      title: "Home",
      translate: "HOME",
      type: "item",
      icon: "heroicons-outline:home",
      url: "/home",
    },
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
        {
          id: "add_designation",
          title: "Add Designation",
          type: "item",
          url: "/company/add-designation",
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
      id: "StaffIneraction",
      title: "Staff Ineraction",
      type: "collapse",
      icon: "heroicons-outline:cursor-click",
      translate: "Staff Ineraction",
      children: [
        {
          id: "CreateStaffPanel",
          title: "Create Staff Panel",
          type: "item",
          url: "/staffpanel/create",
          end: true,
        },
        {
          id: "ViewStaffPanel",
          title: "View Staff Panel",
          type: "item",
          url: "/staffpanel/view",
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
        {
          id: "payslip",
          title: "Create Payslip",
          type: "item",
          url: "/payroll/payslip",
          end: true,
        },
      ],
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
      id: "profile",
      title: "Profile",
      type: "item",
      icon: "heroicons-outline:document-text",
      url: "/profile",
      translate: "PROFILE",
    },
    {
      id: "attendance",
      title: "Attendance",
      type: "collapse",
      icon: "heroicons-outline:finger-print",
      translate: "APPEARANCE",
      children: [
        {
          id: "attendance",
          title: "Attendance",
          type: "item",
          url: "/attandance",
          end: true,
        },
        {
          id: "attendance-management",
          title: "Attendance Management",
          type: "item",
          url: "/attandance_management",
          end: true,
        },
      ],
    },
    {
      id: "leave",
      title: "Leave",
      type: "collapse",
      icon: "heroicons-outline:login",
      translate: "Leave",
      children: [
        {
          id: "leave",
          title: "Leave",
          type: "item",
          url: "/leave",
          end: true,
        },
        {
          id: "leave-management",
          title: "Leave Management",
          type: "item",
          url: "/holiday_time_management",
          end: true,
        },
      ],
    },
  ];
} else if (role === "DEPARTMENT_MANAGER") {
  navigationConfig = [
    {
      id: "home",
      title: "Home",
      translate: "HOME",
      type: "item",
      icon: "heroicons-outline:home",
      url: "/home",
    },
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
        {
          id: "add_designation",
          title: "Add Designation",
          type: "item",
          url: "/company/add-designation",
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
      id: "StaffIneraction",
      title: "Staff Ineraction",
      type: "collapse",
      icon: "heroicons-outline:cursor-click",
      translate: "Staff Ineraction",
      children: [
        {
          id: "CreateStaffPanel",
          title: "Create Staff Panel",
          type: "item",
          url: "/staffpanel/create",
          end: true,
        },
        {
          id: "ViewStaffPanel",
          title: "View Staff Panel",
          type: "item",
          url: "/staffpanel/view",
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
        {
          id: "payslip",
          title: "Create Payslip",
          type: "item",
          url: "/payroll/payslip",
          end: true,
        },
      ],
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
      id: "profile",
      title: "Profile",
      type: "item",
      icon: "heroicons-outline:document-text",
      url: "/profile",
      translate: "PROFILE",
    },
    {
      id: "attendance",
      title: "Attendance",
      type: "collapse",
      icon: "heroicons-outline:finger-print",
      translate: "APPEARANCE",
      children: [
        {
          id: "attendance",
          title: "Attendance",
          type: "item",
          url: "/attandance",
          end: true,
        },
        {
          id: "attendance-management",
          title: "Attendance Management",
          type: "item",
          url: "/attandance_management",
          end: true,
        },
      ],
    },
    {
      id: "leave",
      title: "Leave",
      type: "collapse",
      icon: "heroicons-outline:login",
      translate: "Leave",
      children: [
        {
          id: "leave",
          title: "Leave",
          type: "item",
          url: "/leave",
          end: true,
        },
        {
          id: "leave-management",
          title: "Leave Management",
          type: "item",
          url: "/holiday_time_management",
          end: true,
        },
      ],
    },
  ];
} else {
  navigationConfig = [
    {
      id: "home",
      title: "Home",
      type: "item",
      icon: "heroicons-outline:home",
      url: "/home",
      translate: "HOME",
    },
    {
      id: "company",
      title: "Company",
      type: "item",
      icon: "heroicons-outline:adjustments",
      url: "/company/details",
      translate: "Company",
    },
    {
      id: "profile",
      title: "Profile",
      type: "item",
      icon: "heroicons-outline:document-text",
      url: "/profile",
      translate: "PROFILE",
    },
    {
      id: "payslip",
      title: "Payslip",
      type: "item",
      icon: "heroicons-outline:credit-card",
      url: "/payroll/payslip",
      translate: "PAYSLIP",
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
      url: "/attandance",
      translate: "ATTENDANCE",
    },
    {
      id: "leave",
      title: "Leave",
      type: "item",
      icon: "heroicons-outline:logout",
      url: "/leave",
      translate: "LEAVE",
    },
  ];
}

// Function to recursively filter and modify the navigationConfig
// const filterAndModify = (config, permissions) => {
//   return config
//     .map((item) => {
//       const permissionItem = permissions.find((perm) => perm.id === item.id);

//       if (permissionItem) {
//         const newItem = { ...item };
//         if (permissionItem.childeren) {
//           newItem.children = filterAndModify(
//             item.children,
//             permissionItem.childeren
//           );
//         }
//         return newItem;
//       }

//       return null;
//     })
//     .filter(Boolean);
// };

// Filter and modify the navigationConfig based on permissions
// const filteredNavigationConfig = filterAndModify(navigationConfig, permissions);

export default navigationConfig;
