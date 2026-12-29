import FuseUtils from "@fuse/utils";
import FuseLoading from "@fuse/core/FuseLoading";
import { Navigate } from "react-router-dom";
import settingsConfig from "app/configs/settingsConfig";
import SignInConfig from "../main/sign-in/SignInConfig";
import SignUpConfig from "../main/sign-up/SignUpConfig";
import SignOutConfig from "../main/sign-out/SignOutConfig";
import Error404Page from "../main/404/Error404Page";
import ExampleConfig from "../main/example/ExampleConfig";
import Home from "../main/home/Home";
import CompanyDetails from "../main/configuration/CompanyDetails";
import UpdateCompany from "../main/configuration/UpdateCompany";
import Employee from "../main/employee/Employee";
import AddEmployee from "../main/employee/AddEmployee";
import CategoreyList from "../main/payroll/CategoreyList";
import CreatePayslipItem from "../main/payroll/CreatePayslipItem";
import AddDepartment from "../main/configuration/AddDepartment";
import TaskList from "../main/scrumboard/TaskList";
import AddNewProject from "../main/scrumboard/AddNewProject";
import Projects from "../main/scrumboard/Projects";
import UpdateEmployee from "../main/employee/UpdateEmployee";
import AddDesignation from "../main/configuration/AddDesignation";
import Attendance from "../attendance/Attendance";
import Payslip from "../main/payroll/Payslip";
import PayslipSetup from "../main/payroll/PayslipSetup";
import PrivateRoute from "src/routes/PrivateRoutes";
import HolidayTimeManagement from "../main/holidaymanagement/HolidayTimeManagement";
import Leave from "../leave/Leave";
import CategoreyListDetails from "../main/payroll/CategoreyListDetails";
import EmployeProfile from "../main/employee/EmployeProfile";
import Notification from "../notification/Notification";
import AttendanceManagement from "../attendance/AttendanceManagement";
import StaffInteraction from "../main/staffInteraction/StaffInteraction";
import ViewStaff from "../main/staffInteraction/ViewStaff";
import ComingSoon from "app/shared-components/ComingSoon";
import EmployeeObjective from "../staffObjective/EmployeeObjective";
import CreateStaffObjective from "../staffObjective/CreateStaffObjective";
import DedicatedTaxReport from "../digitalTaxReport/DedicatedTaxReport";
import CreateTaxReport from "../digitalTaxReport/CreateTaxReport";
import CreateSocialReport from "../digitalSocialReport/CreateSocialReport";
import DedicatedSocialReport from "../digitalSocialReport/DedicatedSocialReport";
import DepartmentWiseReport from "../report/DepartmentWiseReport";
import InternalReport from "../report/InternalReport";
import QuickpayslipSettings from "../main/configuration/QuickpayslipSettings";
import HolidayManagement from "../main/holidaymanagement/HolidayManagement";
import TerminateEmployee from "../main/employee/TerminateEmployee";
import SupportTicket from "../main/supportticket/SupportTicket";
import SubmitTicket from "../main/supportticket/SubmitTicket";
import EmployeeDetails from "../main/employee/EmployeeDetails";
import PreviewTaxReport from "../digitalTaxReport/PreviewTaxReport";
import PreviewSocialReport from "../digitalSocialReport/PreviewSocialReport";
import SupportTicketDetails from "../main/supportticket/SupportTicketDetails";
import ChangePassword from "../main/changepassword/ChangePassword";
import PayslipHistory from "../main/payroll/PayslipHistory";
import OwnPayslip from "../main/payroll/OwnPayslip";
import HelpCenter from "../main/helpcenter/HelpCenter";
import HelpArticleDetails from "../main/helpcenter/HelpArticleDetails";
import CountrywiseSalaryItem from "../main/payroll/CountrywiseSalaryItem";
import ProfileReview from "../main/employee/ProfileReview";
import CompanySetupDocs from "../main/configuration/CompanySetupDocs";
import EmployeeSetupDocs from "../main/employee/EmployeeSetupDocs";
import PayslipSetupDocs from "../main/payroll/PayslipSetupDocs";
import RerunPayslip from "../main/payroll/RerunPayslip";
import PayslipItemSetupDocs from "../main/payroll/PayslipItemSetupDocs";
import PayslipHistoryDocs from "../main/payroll/PayslipHistoryDocs";
import EmployeeView from "../staffObjective/EmployeeView";
import RotaLocation from "../timeScheduler/RotaLocation";
import CompanyScheduler from "../timeScheduler/CompanyScheduler";
import EmployeeSchedule from "../timeScheduler/EmployeeSchedule";
import UpdateEmployeeSchedule from "../timeScheduler/UpdateEmployeeSchedule";
import PlannerRota from "../timeScheduler/PlannerRota";
import CreateForm from "../main/irsIntrigation/CreateForm";
import ValidateForm from "../main/irsIntrigation/ValidateForm";
import UpdateForm from "../main/irsIntrigation/UpdateForm";
import RecordPayments from "../main/eftp/RecordPayments";
import EFTPRecords from "../main/eftp/EFTPRecords";
import CreateForm940 from "../main/irsIntrigation940/CreateForm940";
import ValidateForm940 from "../main/irsIntrigation940/ValidateForm940";
import UpdateForm940 from "../main/irsIntrigation940/UpdateForm940";
import ProjectPlannerOld from "../main/projectplannerold/ProjectPlanner";
import ProjectPlannerDetails from "../main/projectplannerold/ProjectPlannerDetails";
import CreateFormHelpDocs from "../main/irsIntrigation/CreateFormHelpDocs";
import ManageIrs941HelpDocs from "../main/irsIntrigation/ManageIrs941HelpDocs";
import CreateForm940HelpDocs from "../main/irsIntrigation940/CreateForm940HelpDocs";
import ManageIrs940HelpDocs from "../main/irsIntrigation940/ManageIrs940HelpDocs";
import AdminNotices from "../main/notice/AdminNotices";
import NoticeBoard from "../main/notice/NoticeBoard";
import AdminAssets from "../main/asset/AdminAssets";
import MyAssets from "../main/asset/MyAssets";
import AdminPension from "../main/pension/AdminPension";
import MyPension from "../main/pension/MyPension";
import MonthlySummary from "../main/payroll/MonthlySummary";
import MyExpenses from "../main/expense/MyExpenses";
import AdminExpenses from "../main/expense/AdminExpenses";

const routeConfigs = [ExampleConfig, SignOutConfig, SignInConfig, SignUpConfig];

const routes = [
  ...FuseUtils.generateRoutesFromConfigs(
    routeConfigs,
    settingsConfig.defaultAuth
  ),
  {
    path: "/",
    element: <Navigate to="/" />,
    auth: settingsConfig.defaultAuth,
  },
  {
    path: "loading",
    element: <FuseLoading />,
  },
  {
    path: "404",
    element: <Error404Page />,
  },
  {
    path: "*",
    element: <Navigate to="404" />,
  },
  {
    path: "/home",
    element: (
      <PrivateRoute>
        <Home />
      </PrivateRoute>
    ),
  },
  {
    path: "/support_ticket",
    element: (
      <PrivateRoute>
        <SupportTicket/>
      </PrivateRoute>
    ),
  },
  {
    path: "/support_ticket/:id",
    element: (
      <PrivateRoute>
        <SupportTicketDetails/>
      </PrivateRoute>
    ),
  },
  {
    path: "/submit_ticket",
    element: (
      <PrivateRoute>
        <SubmitTicket/>
      </PrivateRoute>
    ),
  },
  {
    path: "/help_center",
    element: (
      <PrivateRoute>
        <HelpCenter/>
      </PrivateRoute>
    ),
  },
  {
    path: "/help_article_details/:id",
    element: (
      <PrivateRoute>
        <HelpArticleDetails/>
      </PrivateRoute>
    ),
  },
  {
    path: "/company/details",
    element: (
      <PrivateRoute>
        <CompanyDetails />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/setup",
    element: (
      <PrivateRoute>
        <CompanySetupDocs />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/update",
    element: (
      <PrivateRoute>
        <UpdateCompany />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/add-department",
    element: (
      <PrivateRoute>
        <AddDepartment />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/employee",
    element: (
      <PrivateRoute>
        <Employee />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/employee-setup",
    element: (
      <PrivateRoute>
        <EmployeeSetupDocs />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/add-employee",
    element: (
      <PrivateRoute>
        <AddEmployee />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/add-designation",
    element: (
      <PrivateRoute>
        <AddDesignation />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/company_payslip_settings",
    element: (
      <PrivateRoute>
        <QuickpayslipSettings />
      </PrivateRoute>
    ),
  },

  {
    path: "/company/view-employee/:id",
    element: (
      <PrivateRoute>
        <EmployeeDetails />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/update-employee/:id",
    element: (
      <PrivateRoute>
        <UpdateEmployee />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/profile-review/:id",
    element: (
      <PrivateRoute>
        <ProfileReview />
      </PrivateRoute>
    ),
  },
  {
    path: "/company/terminate-employee/:id",
    element: (
      <PrivateRoute>
        <TerminateEmployee />
      </PrivateRoute>
    ),
  },
  {
    path: "/rota_planner",
    element: (
      <PrivateRoute>
        {" "}
        {/* <EmployeeScheduler />{" "} */}
        <PlannerRota/>
      </PrivateRoute>
    ),
  },
  {
    path: "/rota_location",
    element: (
      <PrivateRoute>
        {" "}
        <RotaLocation />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/rota_employee_schedule",
    element: (
      <PrivateRoute>
        {" "}
        <EmployeeSchedule />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/rota_company_schedule",
    element: (
      <PrivateRoute>
        {" "}
        <CompanyScheduler />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/update_employee_schedule/:id",
    element: (
      <PrivateRoute>
        {" "}
        <UpdateEmployeeSchedule />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/categorey-list",
    element: (
      <PrivateRoute>
        <CategoreyList />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/categorey-list-details/:id",
    element: (
      <PrivateRoute>
        <CategoreyListDetails />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/create-payslip-item",
    element: (
      <PrivateRoute>
        <CreatePayslipItem />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/payslip",
    element: (
      <PrivateRoute>
        <Payslip />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/rerun-payslip/:id",
    element: (
      <PrivateRoute>
        <RerunPayslip />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/payslip-setup-docs",
    element: (
      <PrivateRoute>
        <PayslipSetupDocs />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/payslip-item-docs",
    element: (
      <PrivateRoute>
        <PayslipItemSetupDocs />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/payslip-history-docs",
    element: (
      <PrivateRoute>
        <PayslipHistoryDocs />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/payslip-setup/:id",
    element: (
      <PrivateRoute>
        <PayslipSetup />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/payslip-history",
    element: (
      <PrivateRoute>
        <PayslipHistory />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/dedicated-payslip",
    element: (
      <PrivateRoute>
        <OwnPayslip />
      </PrivateRoute>
    ),
  },
  {
    path: "/payroll/country-wise-salary-item",
    element: (
      <PrivateRoute>
        <CountrywiseSalaryItem />
      </PrivateRoute>
    ),
  },
  {
  path: "/payroll/monthly-summary",
  element: (
    <PrivateRoute>
      <MonthlySummary />
    </PrivateRoute>
  ),
  },
  {
    path: "/projects",
    element: (
      <PrivateRoute>
        <Projects />
      </PrivateRoute>
    ),
  },
  {
    path: "/tasklist/:id",
    element: (
      <PrivateRoute>
        <TaskList />
      </PrivateRoute>
    ),
  },
  {
    path: "/add_project",
    element: (
      <PrivateRoute>
        <AddNewProject />
      </PrivateRoute>
    ),
  },
  {
    path: "/attandance",
    element: (
      <PrivateRoute>
        <Attendance />
      </PrivateRoute>
    ),
  },
  {
    path: "/attandance_management",
    element: (
      <PrivateRoute>
        <AttendanceManagement />
      </PrivateRoute>
    ),
  },
  {
    path: "/leave",
    element: (
      <PrivateRoute>
        <Leave />
      </PrivateRoute>
    ),
  },
  {
    path: "/holiday_time_management",
    element: (
      <PrivateRoute>
        {" "}
        <div className="p-24">
          <HolidayTimeManagement />{" "}
        </div>
      </PrivateRoute>
    ),
  },
  {
    path: "/time_management",
    element: (
      <PrivateRoute>
        {" "}
        <HolidayManagement />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <PrivateRoute>
        {" "}
        <EmployeProfile />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/all_notification",
    element: (
      <PrivateRoute>
        {" "}
        <Notification />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/staffpanel/create",
    element: (
      <PrivateRoute>
        {" "}
        <StaffInteraction />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/staffpanel/view",
    element: (
      <PrivateRoute>
        {" "}
        <ViewStaff />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/coming_soon",
    element: (
      <PrivateRoute>
        {" "}
        <ComingSoon />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/employee_objective",
    element: (
      <PrivateRoute>
        {" "}
        <EmployeeObjective />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/objective",
    element: (
      <PrivateRoute>
        {" "}
        <EmployeeView />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create_employee_objective",
    element: (
      <PrivateRoute>
        {" "}
        <CreateStaffObjective />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/dedicated_tax_report",
    element: (
      <PrivateRoute>
        {" "}
        <DedicatedTaxReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create_tax_report",
    element: (
      <PrivateRoute>
        {" "}
        <CreateTaxReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    // path: "/preview_tax_report/:month/:year/:email",
    path: "/preview_tax_report",
    element: (
      <PrivateRoute>
        {" "}
        <PreviewTaxReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create_social_report",
    element: (
      <PrivateRoute>
        {" "}
        <CreateSocialReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/preview_social_report",
    element: (
      <PrivateRoute>
        {" "}
        <PreviewSocialReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/dedicated_social_report",
    element: (
      <PrivateRoute>
        {" "}
        <DedicatedSocialReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/department_wise_report",
    element: (
      <PrivateRoute>
        {" "}
        <DepartmentWiseReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/internal_report",
    element: (
      <PrivateRoute>
        {" "}
        <InternalReport />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/change_password",
    element: (
      <PrivateRoute>
        {" "}
        <ChangePassword />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create_form_941",
    element: (
      <PrivateRoute>
        {" "}
        <CreateForm />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/validate_form_941",
    element: (
      <PrivateRoute>
        {" "}
        <ValidateForm />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/update_form_941/:id",
    element: (
      <PrivateRoute>
        {" "}
        <UpdateForm />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create_form_940",
    element: (
      <PrivateRoute>
        {" "}
        <CreateForm940 />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/validate_form_940",
    element: (
      <PrivateRoute>
        {" "}
        <ValidateForm940 />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/update_form_940/:id",
    element: (
      <PrivateRoute>
        {" "}
        <UpdateForm940 />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/record_payments",
    element: (
      <PrivateRoute>
        {" "}
        <RecordPayments />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/eftp_reports",
    element: (
      <PrivateRoute>
        {" "}
        <EFTPRecords />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/projects_planner",
    element: (
      <PrivateRoute>
        {" "}
        <ProjectPlannerOld />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/projects_planner/:id",
    element: (
      <PrivateRoute>
        {" "}
        <ProjectPlannerDetails />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create-irs-form-941",
    element: (
      <PrivateRoute>
        {" "}
        <CreateFormHelpDocs />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/manage-irs-form-941",
    element: (
      <PrivateRoute>
        {" "}
        <ManageIrs941HelpDocs />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/create-irs-form-940",
    element: (
      <PrivateRoute>
        {" "}
        <CreateForm940HelpDocs />{" "}
      </PrivateRoute>
    ),
  },
  {
    path: "/manage-irs-form-940",
    element: (
      <PrivateRoute>
        {" "}
        <ManageIrs940HelpDocs />{" "}
      </PrivateRoute>
    ),
  },
  {
  path: "/notice-board",
  element: (
    <PrivateRoute>
      <NoticeBoard />
    </PrivateRoute>
  ),
  },

  {
  path: "/admin/notices",
  element: (
    <PrivateRoute>
      <AdminNotices />
    </PrivateRoute>
  ),
  },

    {
    path: "/admin/assets",
    element: (
      <PrivateRoute>
        <AdminAssets />
      </PrivateRoute>
    ),
  },
  {
    path: "/my-assets",
    element: (
      <PrivateRoute>
        <MyAssets />
      </PrivateRoute>
    ),
  },
  {
    path: "/admin/pension",
    element: (
      <PrivateRoute>
        <AdminPension />
      </PrivateRoute>
    ),
  },
  {
    path: "/my-pension",
    element: (
      <PrivateRoute>
        <MyPension />
      </PrivateRoute>
    ),
  },

   {
    path: "/my-expenses",
    element: (
      <PrivateRoute>
        <MyExpenses />
      </PrivateRoute>
    ),
  },
  {
    path: "/admin/expense",
    element: (
      <PrivateRoute>
        <AdminExpenses />
      </PrivateRoute>
    ),
  },

];

export default routes;
