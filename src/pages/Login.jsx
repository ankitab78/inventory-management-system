
import { useState } from 'react';
import { useNavigate, useLocation, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Login = () => {
  const { login, loginError, isAuthenticated, isCheckingSession } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || '/';

  const validate = () => {
    const errors = {};
    if (!username.trim()) errors.username = 'Username is required.';
    if (!password) errors.password = 'Password is required.';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const success = login(username, password);
      setIsSubmitting(false);

      if (success) {
        navigate(redirectTo, { replace: true });
      }
    }, 300);
  };

  if (isCheckingSession) {
    return <Loader label="Checking session..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <div className="login-header">
          <span className="navbar-logo">
            ◈ Nexora<span className="accent">.</span>
          </span>

          <p className="page-subtitle">
            Sign in to access the dashboard
          </p>
        </div>

        {loginError && (
          <div className="error-banner" role="alert">
            {loginError}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={fieldErrors.username ? 'input-error' : ''}
            autoComplete="username"
            aria-invalid={Boolean(fieldErrors.username)}
          />
          {fieldErrors.username && (
            <span className="field-error">
              {fieldErrors.username}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldErrors.password ? 'input-error' : ''}
            autoComplete="current-password"
            aria-invalid={Boolean(fieldErrors.password)}
          />
          {fieldErrors.password && (
            <span className="field-error">
              {fieldErrors.password}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary login-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="signup-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
