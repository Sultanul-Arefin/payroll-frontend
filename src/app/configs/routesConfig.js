import FuseUtils from '@fuse/utils';
import FuseLoading from '@fuse/core/FuseLoading';
import { Navigate } from 'react-router-dom';
import settingsConfig from 'app/configs/settingsConfig';
import SignInConfig from '../main/sign-in/SignInConfig';
import SignUpConfig from '../main/sign-up/SignUpConfig';
import SignOutConfig from '../main/sign-out/SignOutConfig';
import Error404Page from '../main/404/Error404Page';
import ExampleConfig from '../main/example/ExampleConfig';
import Home from '../main/home/Home';
import CompanyDetails from '../main/configuration/CompanyDetails';
import UpdateCompany from '../main/configuration/UpdateCompany';
import Employee from '../main/employee/Employee';
import AddEmployee from '../main/employee/AddEmployee';
import CategoreyList from '../main/payroll/CategoreyList';
import CreatePayslipItem from '../main/payroll/CreatePayslipItem';
import AddDepartment from '../main/configuration/AddDepartment';
import TaskList from '../main/scrumboard/TaskList';
import AddNewProject from '../main/scrumboard/AddNewProject';
import Projects from '../main/scrumboard/Projects';
import UpdateEmployee from '../main/employee/UpdateEmployee';
import AddDesignation from '../main/configuration/AddDesignation';
import Attendance from '../attendance/Attendance';
import Payslip from '../main/payroll/Payslip';
import PayslipSetup from '../main/payroll/PayslipSetup';
const routeConfigs = [ExampleConfig, SignOutConfig, SignInConfig, SignUpConfig];

const routes = [
  ...FuseUtils.generateRoutesFromConfigs(routeConfigs, settingsConfig.defaultAuth),
  {
    path: '/',
    element: <Navigate to="/" />,
    auth: settingsConfig.defaultAuth,
  },
  {
    path: 'loading',
    element: <FuseLoading />,
  },
  {
    path: '404',
    element: <Error404Page />,
  },
  {
    path: '*',
    element: <Navigate to="404" />,
  },
  {
    path: '/home',
    element: <Home/>,
  },
  {
    path: '/company/details',
    element: <CompanyDetails/>,
  },
  {
    path: '/company/update',
    element: <UpdateCompany/>,
  },
  {
    path: '/company/add-department',
    element: <AddDepartment/>,
  },
  {
    path: '/company/employee',
    element: <Employee/>,
  },
  {
    path: '/company/add-employee',
    element: <AddEmployee/>,
  },
  {
    path: '/company/add-designation',
    element: <AddDesignation/>,
  },
  {
    path: '/company/update-employee/:id',
    element: <UpdateEmployee/>,
  },
  {
    path: '/payroll/categorey-list',
    element: <CategoreyList/>,
  },
  {
    path: '/payroll/create-payslip-item',
    element: <CreatePayslipItem/>,
  },
  {
    path: '/payroll/payslip',
    element: <Payslip/>,
  },
  {
    path: '/payroll/payslip-setup/:id',
    element: <PayslipSetup/>,
  },
  {
    path: '/projects',
    element: <Projects/>,
  },
  {
    path: '/tasklist/:id',
    element: <TaskList/>,
  },
  {
    path: '/add_project',
    element: <AddNewProject/>,
  },
  {
    path: '/attandance',
    element: <Attendance/>,
  },
];

export default routes;
