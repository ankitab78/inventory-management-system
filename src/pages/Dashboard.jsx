
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import { CATEGORIES } from '../data/mockProducts';

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString('en-IN')}`;

const formatDate = (date) =>
  new Date(date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

const Dashboard = () => {
  const {
    products,
    movements = [],
    isLoading,
    error,
    lowStockProducts,
    totalInventoryValue,
    totalUnits,
  } = useInventory();

  const categoryBreakdown = useMemo(() => {
    return CATEGORIES.map((category) => ({
      category,
      count: products.filter((p) => p.category === category).length,
    })).filter((item) => item.count > 0);
  }, [products]);

  const recentMovements = useMemo(() => {
    return [...movements]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [movements]);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  if (isLoading) return <Loader label="Loading dashboard..." />;
  if (error) return <div className="error-banner">{error}</div>;

  return (
    <div className="page dashboard-page">
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">NEXORA INVENTORY</span>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Here's what's happening with your inventory today.
          </p>
        </div>

        <div className="dashboard-date">
          <span>📅</span>
          {today}
        </div>
      </div>

      <div className="stat-grid">
        <StatCard
          icon="📦"
          label="Total Products"
          value={products.length}
        />

        <StatCard
          icon="🔢"
          label="Total Units in Stock"
          value={totalUnits}
        />

        <StatCard
          icon="💰"
          label="Total Inventory Value"
          value={formatCurrency(totalInventoryValue)}
        />
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-panel category-panel">
          <div className="panel-heading">
            <div>
              <h2>Products by Category</h2>
              <p className="panel-description">
                Inventory distribution across categories
              </p>
            </div>

            <span className="panel-icon">📊</span>
          </div>

          {categoryBreakdown.length === 0 ? (
            <p className="muted-text">No products yet.</p>
          ) : (
            <ul className="category-breakdown-list">
              {categoryBreakdown.map(({ category, count }) => (
                <li key={category}>
                  <span>{category}</span>
                  <span className="category-count">{count}</span>
                </li>
              ))}
            </ul>
          )}

          <Link to="/products" className="panel-footer-link">
            Explore products <span>→</span>
          </Link>
        </section>

        <section className="dashboard-panel quick-action-panel">
          <div className="panel-heading">
            <div>
              <h2>Quick Actions</h2>
              <p className="panel-description">
                Manage your inventory efficiently
              </p>
            </div>

            <span className="panel-icon">⚡</span>
          </div>

          <div className="quick-actions">
            <Link to="/add-product" className="quick-action-item primary-action">
              <span className="quick-action-icon">＋</span>

              <span className="quick-action-content">
                <strong>Add New Product</strong>
                <small>Add a new item to your inventory</small>
              </span>

              <span className="quick-action-arrow">→</span>
            </Link>

            <Link to="/products" className="quick-action-item">
              <span className="quick-action-icon">📋</span>

              <span className="quick-action-content">
                <strong>View All Products</strong>
                <small>Search and manage your products</small>
              </span>

              <span className="quick-action-arrow">→</span>
            </Link>

            <Link to="/reports" className="quick-action-item">
              <span className="quick-action-icon">📈</span>

              <span className="quick-action-content">
                <strong>View Reports</strong>
                <small>Review inventory insights</small>
              </span>

              <span className="quick-action-arrow">→</span>
            </Link>
          </div>
        </section>
      </div>

      {/* Recent Stock Activity */}
      <section className="dashboard-panel recent-movements-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent Stock Activity</h2>
            <p className="panel-description">
              Latest inventory transactions
            </p>
          </div>

          <span className="panel-icon">🔄</span>
        </div>

        {recentMovements.length === 0 ? (
          <div className="stock-history-empty">
            <h3>No recent activity</h3>
            <p>Stock transactions will appear here.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="products-table recent-movements-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Date</th>
                  <th>Reason</th>
                </tr>
              </thead>

              <tbody>
                {recentMovements.map((movement) => (
                  <tr key={movement.id}>
                    <td data-label="Product">
                      <strong>{movement.productName}</strong>
                    </td>

                    <td data-label="Type">
                      <span
                        className={`movement-badge ${
                          movement.type === 'STOCK_IN'
                            ? 'movement-in'
                            : movement.type === 'STOCK_OUT'
                              ? 'movement-out'
                              : 'movement-adjustment'
                        }`}
                      >
                        {movement.type === 'STOCK_IN'
                          ? 'Stock In'
                          : movement.type === 'STOCK_OUT'
                            ? 'Stock Out'
                            : 'Adjustment'}
                      </span>
                    </td>

                    <td data-label="Quantity">
                      <strong
                        className={
                          movement.type === 'STOCK_OUT'
                            ? 'recent-quantity-out'
                            : 'recent-quantity-in'
                        }
                      >
                        {movement.type === 'STOCK_OUT'
                          ? `-${movement.quantity}`
                          : `+${movement.quantity}`}
                      </strong>
                    </td>

                    <td data-label="Date">
                      {formatDate(movement.date)}
                    </td>

                    <td data-label="Reason">
                      {movement.reason || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {lowStockProducts.length > 0 && (
        <section className="dashboard-low-stock-panel">
          <div>
            <span className="low-stock-mini-icon">⚠️</span>

            <div>
              <h3>Stock needs attention</h3>
              <p>
                {lowStockProducts.length} product(s) are running low.
                Review stock levels before they run out.
              </p>
            </div>
          </div>

          <Link to="/products" className="btn btn-secondary">
            Manage Inventory →
          </Link>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
