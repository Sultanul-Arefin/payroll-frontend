import SignIn from './SignIn';
import authRoles from '../../auth/authRoles';
import ForgetPassword from '../forgetpassword/ForgetPassword';
import ResetPassword from '../resetpassword/ResetPassword';
import PrivateRoute from 'src/routes/PrivateRoutes';
import ViewPayslip from '../payroll/ViewPayslip';
import FrenchPayslip from '../payroll/FrenchPayslip';
import UkPayslip from '../payroll/UkPayslip';
import IndianPayslip from '../payroll/IndianPayslip';
import GermanPayslip from '../payroll/GermanPayslip';
import AfricanPayslip from '../payroll/AfricanPayslip';
import AustralliaPayslip from '../payroll/AustralliaPayslip';
import PortugesePayslip from '../payroll/PortugesePayslip';
import JapanesePayslip from '../payroll/JapanesePayslip';
import UsaPayslip from '../payroll/UsaPayslip';
import SpanishPayslip from '../payroll/SpanishPayslip';
import SwidishPayslip from '../payroll/SwidishPayslip';
import TurkeyPayslip from '../payroll/TurkeyPayslip';
import UaePayslip from '../payroll/UaePayslip';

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
      path: "/payroll/turkey-payslip/:id",
      element: (
        <PrivateRoute>
          <TurkeyPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/german-payslip/:id",
      element: (
        <PrivateRoute>
          <GermanPayslip />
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
      path: "/payroll/spanish-payslip/:id",
      element: (
        <PrivateRoute>
          <SpanishPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/indian-payslip/:id",
      element: (
        <PrivateRoute>
          <IndianPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/african-payslip/:id",
      element: (
        <PrivateRoute>
          <AfricanPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/australlia-payslip/:id",
      element: (
        <PrivateRoute>
          <AustralliaPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/portugese-payslip/:id",
      element: (
        <PrivateRoute>
          <PortugesePayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/japanese-payslip/:id",
      element: (
        <PrivateRoute>
          <JapanesePayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/usa-payslip/:id",
      element: (
        <PrivateRoute>
          <UsaPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/swidish-payslip/:id",
      element: (
        <PrivateRoute>
          <SwidishPayslip />
        </PrivateRoute>
      ),
    },
    {
      path: "/payroll/uae-payslip/:id",
      element: (
        <PrivateRoute>
          <UaePayslip />
        </PrivateRoute>
      ),
    },
  ],
};

export default SignInConfig;
