import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

// WHY this is a wrapper component rather than logic inside each page:
// keeping route-protection as one reusable component means any future route
// can be locked down with a single line (`<ProtectedRoute><X/></ProtectedRoute>`)
// instead of copy-pasting an auth check into every page component.
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isCheckingSession } = useAuth();
  const location = useLocation();

  // While we're checking localStorage for an existing session on first load,
  // show a loader instead of flashing the login page and then immediately
  // redirecting away from it once the session is found.
  if (isCheckingSession) {
    return <Loader label="Checking session..." />;
  }

  if (!isAuthenticated) {
    // WHY pass `state={{ from: location }}`: lets the Login page redirect
    // the user back to the page they originally tried to visit after a
    // successful login, instead of always dumping them on the dashboard.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
