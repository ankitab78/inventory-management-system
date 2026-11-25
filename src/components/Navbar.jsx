
import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem('inventory-theme') || 'light'
  );

  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('inventory-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const closeMenu = () => setIsMenuOpen(false);

  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-top">
        <span className="navbar-logo">
          ◈ Nexora<span className="accent">.</span>
        </span>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <button
            className="hamburger-btn"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <nav className={isMenuOpen ? 'navbar-links open' : 'navbar-links'}>
        <div className="navbar-main-links">
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>
            Dashboard
          </NavLink>

          <NavLink to="/products" className={linkClass} onClick={closeMenu}>
            Products
          </NavLink>

          <NavLink to="/add-product" className={linkClass} onClick={closeMenu}>
            Add Product
          </NavLink>

          <NavLink to="/reports" className={linkClass} onClick={closeMenu}>
            Reports
          </NavLink>

          <NavLink
            to="/stock-movement"
            className={linkClass}
            onClick={closeMenu}
          >
            Stock Movements
          </NavLink>
        </div>

        <div className="navbar-account-links">
          {isAuthenticated ? (
            <div className="navbar-user">
              <span className="navbar-username">
                👤 {user?.name || 'User'}
              </span>

              <button
                className="btn btn-small btn-secondary"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" className={linkClass} onClick={closeMenu}>
              Login
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
