
import { createBrowserRouter } from 'react-router';
import Signup, {signupAction, signupLoader}  from './pages/signup.jsx';
import Login, {loginAction, loginLoader} from './pages/login.jsx';
import Dashboard, {dashboardLoader, logoutAction} from './pages/dashboard.jsx';



const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
    action: loginAction,
    loader: loginLoader,
  },

  {

    path: '/signup',
    element: <Signup />,
    action: signupAction,
    loader: signupLoader,
  },

  {
    path: '/dashboard',
    element: <Dashboard />,
    loader: dashboardLoader,
  },

  {
    path: '/logout',
    action: logoutAction,
  }
]);

export default router;
