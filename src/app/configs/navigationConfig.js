import { FreePayroll } from "./navConfigFiles/FreePayroll";
import { HRPayrollAdmin } from "./navConfigFiles/HRPayrollAdmin";
import { HRPayrollDeptManager } from "./navConfigFiles/HRPayrollDeptManager";
import { HRPayrollEmployee } from "./navConfigFiles/HRPayrollEmployee";
import { PayrollClassicAdmin } from "./navConfigFiles/PayrollClassicAdmin";
import { PayrollClassicDeptManager } from "./navConfigFiles/PayrollClassicDeptManager";
import { PayrollClassicEmployee } from "./navConfigFiles/PayrollClassicEmployee";
import { ProjectManagementEmployee } from "./navConfigFiles/ProjectManagementEmployee";
import { ProjectManagementPayrollAdmin } from "./navConfigFiles/ProjectManagementPayrollAdmin";
import { ProjectManagementPayrollDeptManager } from "./navConfigFiles/ProjectManagementPayrollDeptManager";

let navigationConfig = [];

const packageId = localStorage.getItem("packageId");
const role = localStorage.getItem("role");

// classic package payroll
if ((packageId == 1 || packageId == 2 || packageId == 3 || packageId == 9 || packageId == 10 || packageId == 11 || packageId == 14 || packageId == 15 || packageId == 16 || packageId == 17 || packageId == 18 || packageId == 19 || packageId == 20 || packageId == 21 || packageId == 22 ) && (role == 1 || role == 4)) {
  navigationConfig = PayrollClassicAdmin;
} 
else if ((packageId == 1 || packageId == 2 || packageId == 3 || packageId == 9 || packageId == 10 || packageId == 11 || packageId == 14 || packageId == 15 || packageId == 16 || packageId == 17 || packageId == 18 || packageId == 19 || packageId == 20 || packageId == 21 || packageId == 22 ) && role == 2) {
  navigationConfig = PayrollClassicDeptManager;
}
else if ((packageId == 1 || packageId == 2 || packageId == 3 || packageId == 9 || packageId == 10 || packageId == 11 || packageId == 14 || packageId == 15 || packageId == 16 || packageId == 17 || packageId == 18 || packageId == 19 || packageId == 20 || packageId == 21 || packageId == 22 ) && role == 3) {
  navigationConfig = PayrollClassicEmployee;
}

//hr package payroll
else if ((packageId == 4 || packageId == 5 || packageId == 6 || packageId == 7 || packageId == 8 ) && (role == 1 || role == 4)) {
  navigationConfig = HRPayrollAdmin;
}
else if ((packageId == 4 || packageId == 5 || packageId == 6 || packageId == 7 || packageId == 8 ) && role == 2) {
  navigationConfig = HRPayrollDeptManager;
}
else if ((packageId == 4 || packageId == 5 || packageId == 6 || packageId == 7 || packageId == 8 ) && role == 3) {
  navigationConfig = HRPayrollEmployee;
}
// project management payroll 
else if ((packageId == 23 || packageId == 24 || packageId == 25 || packageId == 26 || packageId == 27 ) && (role == 1 || role == 4)) {
  navigationConfig = ProjectManagementPayrollAdmin;
}
else if ((packageId == 23 || packageId == 24 || packageId == 25 || packageId == 26 || packageId == 27 ) && role == 2) {
  navigationConfig = ProjectManagementPayrollDeptManager;
}
else if ((packageId == 23 || packageId == 24 || packageId == 25 || packageId == 26 || packageId == 27 ) && role == 3) {
  navigationConfig = ProjectManagementEmployee;
}
else if (packageId == 14  && role == 1) {
  navigationConfig = FreePayroll;
}

// Notice Management Navigation
if (Array.isArray(navigationConfig)) {
  if (role == 1 || role == 4) {
    // Admin
    navigationConfig = [
      ...navigationConfig,
      {
        id: "notice-management",
        title: "Manage Notices",
        type: "item",
        icon: "heroicons-outline:clipboard-list",
        url: "/admin/notices",
      },
      {
        id: "notice-board",
        title: "Notice Board",
        type: "item",
        icon: "heroicons-outline:speakerphone",
        url: "/notice-board",
      },
    ];
  } else if (role == 2 || role == 3) {
    // Department Manager and Employee
    navigationConfig = [
      ...navigationConfig,
      {
        id: "notice-board",
        title: "Notice Board",
        type: "item",
        icon: "heroicons-outline:speakerphone",
        url: "/notice-board",
      },
    ];
  }
}

// Asset Management Navigation
if (Array.isArray(navigationConfig)) {
  if (role == 1) {
    // Admin
    navigationConfig = [
      ...navigationConfig,
      {
        id: "asset-management",
        title: "Asset Management",
        type: "item",
        icon: "heroicons-outline:desktop-computer",
        url: "/admin/assets",
      },
    ];
  } else if (role == 2 || role == 3) {
    // Department Manager and Employee
    navigationConfig = [
      ...navigationConfig,
      {
        id: "my-assets",
        title: "My Assets",
        type: "item",
        icon: "heroicons-outline:desktop-computer",
        url: "/my-assets",
      },
    ];
  }
}

if (Array.isArray(navigationConfig)) {
  if (role == 1) {
    navigationConfig = [
      ...navigationConfig,
      {
        id: "pension-scheme",
        title: "Pension Scheme",
        type: "item",
        icon: "heroicons-outline:cash",
        url: "/admin/pension",
      },
    ];
  } 
  else if (role == 2 || role == 3) {
    navigationConfig = [
      ...navigationConfig,
      {
        id: "my-pension",
        title: "My Pension",
        type: "item",
        icon: "heroicons-outline:cash",
        url: "/my-pension",
      },
    ];
  }
}

// Monthly Summary: Payroll menu er vitore, sudhu admin
if (Array.isArray(navigationConfig) && (role == 1 || role == 4)) {
  navigationConfig = navigationConfig.map((menu) =>
    menu.title?.toLowerCase() === "payroll" && menu.children
      ? {
          ...menu,
          children: [
            ...menu.children,
            {
              id: "monthly-summary",
              title: "Monthly Summary",
              type: "item",
              url: "/payroll/monthly-summary",
            },
          ],
        }
      : menu
  );
}

if (Array.isArray(navigationConfig)) {
  if (role == 1) {
    navigationConfig = [
      ...navigationConfig,
      {
        id: "expense-managemen",
        title: "Expense Management",
        type: "item",
        icon: "heroicons-outline:currency-dollar",
        url: "/admin/expense",
      },
    ];
  } 
  else if (role == 2 || role == 3) {
    navigationConfig = [
      ...navigationConfig,
      {
        id: "my-expenses",
        title: "My Expenses",
        type: "item",
        icon: "heroicons-outline:currency-dollar",
        url: "/my-expenses",
      },
    ];
  }
}

export default navigationConfig;

