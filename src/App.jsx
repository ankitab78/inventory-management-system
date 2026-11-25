
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';

import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddEditProduct from './pages/AddEditProduct';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StockMovement from './pages/StockMovement';
import NotFound from './pages/NotFound';

import { InventoryProvider } from './context/InventoryContext';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  const location = useLocation();

  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';

  const isAuthPage =
    normalizedPath === '/login' || normalizedPath === '/signup';

  return (
    <AuthProvider>
      <InventoryProvider>
        <div className="app-shell">
          {!isAuthPage && <Navbar />}

          <main className={isAuthPage ? 'app-main app-main--full' : 'app-main'}>
            <ErrorBoundary>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Public Dashboard */}
                <Route path="/" element={<Dashboard />} />

                {/* Public read-only Products page */}
                <Route path="/products" element={<Products />} />

                {/* Restricted: Add Product */}
                <Route
                  path="/add-product"
                  element={
                    <ProtectedRoute>
                      <AddEditProduct />
                    </ProtectedRoute>
                  }
                />

                {/* Restricted: Edit Product */}
                <Route
                  path="/edit-product/:id"
                  element={
                    <ProtectedRoute>
                      <AddEditProduct />
                    </ProtectedRoute>
                  }
                />

                {/* Restricted: Reports */}
                <Route
                  path="/reports"
                  element={
                    <ProtectedRoute>
                      <Reports />
                    </ProtectedRoute>
                  }
                />

                {/* Restricted: Stock Movement */}
                <Route
                  path="/stock-movement"
                  element={
                    <ProtectedRoute>
                      <StockMovement />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundary>
          </main>
        </div>
      </InventoryProvider>
    </AuthProvider>
  );
};

export default App;
