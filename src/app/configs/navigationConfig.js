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
if ((packageId == 1 || packageId == 2 || packageId == 3 || packageId == 16 || packageId == 17 || packageId == 18 || packageId == 19 || packageId == 20 || packageId == 21 || packageId == 22 ) && role == 1) {
  navigationConfig = PayrollClassicAdmin;
  console.log("First",packageId, role);
} 
else if ((packageId == 1 || packageId == 2 || packageId == 3 || packageId == 16 || packageId == 17 || packageId == 18 || packageId == 19 || packageId == 20 || packageId == 21 || packageId == 22 ) && role == 2) {
  navigationConfig = PayrollClassicDeptManager;
  console.log("Second", packageId, role);
}
else if ((packageId == 1 || packageId == 2 || packageId == 3 || packageId == 16 || packageId == 17 || packageId == 18 || packageId == 19 || packageId == 20 || packageId == 21 || packageId == 22 ) && role == 3) {
  navigationConfig = PayrollClassicEmployee;
  console.log( "Third" ,packageId, role);
}

//hr package payroll
else if ((packageId == 4 || packageId == 5 || packageId == 6 || packageId == 7 || packageId == 8 ) && role == 1) {
  navigationConfig = HRPayrollAdmin;
}
else if ((packageId == 4 || packageId == 5 || packageId == 6 || packageId == 7 || packageId == 8 ) && role == 2) {
  navigationConfig = HRPayrollDeptManager;
}
else if ((packageId == 4 || packageId == 5 || packageId == 6 || packageId == 7 || packageId == 8 ) && role == 3) {
  navigationConfig = HRPayrollEmployee;
}
// project management payroll 
else if ((packageId == 23 || packageId == 24 || packageId == 25 || packageId == 26 || packageId == 27 ) && role == 1) {
  navigationConfig = ProjectManagementPayrollAdmin;
}
else if ((packageId == 23 || packageId == 24 || packageId == 25 || packageId == 26 || packageId == 27 ) && role == 2) {
  navigationConfig = ProjectManagementPayrollDeptManager;
}
else if ((packageId == 23 || packageId == 24 || packageId == 25 || packageId == 26 || packageId == 27 ) && role == 3) {
  navigationConfig = ProjectManagementEmployee;
}

export default navigationConfig;

