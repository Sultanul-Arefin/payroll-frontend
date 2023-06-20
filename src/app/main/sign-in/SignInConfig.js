import SignIn from './SignIn';
import authRoles from '../../auth/authRoles';
import ForgetPassword from '../forgetpassword/ForgetPassword';
import ResetPassword from '../resetpassword/ResetPassword';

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
      path: 'sign-in',
      element: <SignIn />,
    },
    {
      path: 'forget-password',
      element: <ForgetPassword />,
    },
    {
      path: 'reset-password',
      element: <ResetPassword />,
    },
  ],
};

export default SignInConfig;
