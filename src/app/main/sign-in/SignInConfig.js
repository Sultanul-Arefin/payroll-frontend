import SignIn from './SignIn';
import authRoles from '../../auth/authRoles';
import ForgetPassword from '../forgetpassword/ForgetPassword';
import ResetPassword from '../resetpassword/ResetPassword';
import PrivateRoute from 'src/routes/PrivateRoutes';
import ViewPayslip from '../payroll/ViewPayslip';
import FrenchPayslip from '../payroll/FrenchPayslip';
import UkPayslip from '../payroll/UkPayslip';
import UsPayslip from '../payroll/UsPayslip';

const SignInConfig = {
  settings: {
    layout: {
      config: {
        navbar: {
          display: false,
        },
        toolbar: {
          display: false,
        },
        footer: {
          display: false,
        },
        leftSidePanel: {
          display: false,
        },
        rightSidePanel: {
          display: false,
        },
      },
    },
  },
  auth: authRoles.onlyGuest,
  routes: [
    {
      path: '/sign-in',
      element: <SignIn />,
    },
    {
      path: '/forget-password',
      element: <ForgetPassword />,
    },
    {
      path: '/password-reset/:token',
      element: <ResetPassword />,
    },
    {
      path: "/payroll/view-payslip/:id",
      element: (
        <PrivateRoute>
          <ViewPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/uk-payslip/:id",
      element: (
        <PrivateRoute>
          <UkPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/french-payslip/:id",
      element: (
        <PrivateRoute>
          <FrenchPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/us-payslip/:id",
      element: (
        <PrivateRoute>
          <UsPayslip />
        </PrivateRoute>
      ),
    },
  ],
};

export default SignInConfig;
