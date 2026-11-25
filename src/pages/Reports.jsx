
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import { CATEGORIES, LOW_STOCK_THRESHOLD } from '../data/mockProducts';

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString('en-IN')}`;

const Reports = () => {
  const { products, isLoading, error, lowStockProducts } = useInventory();

  const categoryValueReport = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const items = products.filter((p) => p.category === cat);

      const totalValue = items.reduce(
        (sum, p) => sum + Number(p.quantity) * Number(p.price),
        0
      );

      const totalUnits = items.reduce(
        (sum, p) => sum + Number(p.quantity),
        0
      );

      return {
        category: cat,
        productCount: items.length,
        totalUnits,
        totalValue,
      };
    }).filter((row) => row.productCount > 0);
  }, [products]);

  const totalValue = products.reduce(
    (sum, p) => sum + Number(p.quantity) * Number(p.price),
    0
  );

  const totalUnits = products.reduce(
    (sum, p) => sum + Number(p.quantity),
    0
  );

  const outOfStock = products.filter((p) => Number(p.quantity) === 0);

  const exportCSV = () => {
    const headers = [
      'Category',
      'Product Count',
      'Total Units',
      'Total Inventory Value',
    ];

    const rows = categoryValueReport.map((row) => [
      row.category,
      row.productCount,
      row.totalUnits,
      row.totalValue,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'inventory-category-report.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  if (isLoading) return <Loader label="Generating reports..." />;
  if (error) return <div className="error-banner">{error}</div>;

  return (
    <div className="page reports-page">
      <div className="page-header reports-header">
        <div>
          <span className="form-eyebrow">INVENTORY ANALYTICS</span>
          <h1>Inventory Reports</h1>
          <p className="page-subtitle">
            Inventory performance, stock health and category insights.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={exportCSV}
          disabled={categoryValueReport.length === 0}
        >
          ↓ Export CSV
        </button>
      </div>

      <div className="stat-grid reports-stat-grid">
        <div className="report-summary-card">
          <span className="report-summary-icon">📦</span>
          <div>
            <span className="report-summary-label">Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>

        <div className="report-summary-card">
          <span className="report-summary-icon">🔢</span>
          <div>
            <span className="report-summary-label">Total Units</span>
            <strong>{totalUnits.toLocaleString('en-IN')}</strong>
          </div>
        </div>

        <div className="report-summary-card">
          <span className="report-summary-icon">💰</span>
          <div>
            <span className="report-summary-label">Inventory Value</span>
            <strong>{formatCurrency(totalValue)}</strong>
          </div>
        </div>

        <div className="report-summary-card report-summary-warning">
          <span className="report-summary-icon">⚠️</span>
          <div>
            <span className="report-summary-label">Low Stock</span>
            <strong>{lowStockProducts.length}</strong>
          </div>
        </div>
      </div>

      <section className="dashboard-panel report-panel">
        <div className="report-section-header">
          <div>
            <h2>Stock Health</h2>
            <p className="page-subtitle">
              Products at or below {LOW_STOCK_THRESHOLD} units
            </p>
          </div>
          <span className="report-count-badge">
            {lowStockProducts.length} items
          </span>
        </div>

        {lowStockProducts.length === 0 ? (
          <EmptyState
            title="All stocked up!"
            message="No products are currently at or below the low-stock threshold."
          />
        ) : (
          <div className="table-wrapper">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((p) => (
                  <tr key={p.id} className="product-row">
                    <td data-label="Product">
                      <span className="product-name">{p.name}</span>
                    </td>
                    <td data-label="SKU">{p.sku}</td>
                    <td data-label="Category">
                      <span className="category-badge">{p.category}</span>
                    </td>
                    <td data-label="Stock">
                      <span
                        className={
                          p.quantity === 0
                            ? 'qty-badge qty-out'
                            : 'qty-badge qty-low'
                        }
                      >
                        {p.quantity}
                      </span>
                    </td>
                    <td data-label="Status">
                      <span
                        className={`stock-status ${
                          p.quantity === 0 ? 'stock-status-out' : 'stock-status-low'
                        }`}
                      >
                        {p.quantity === 0 ? 'Out of stock' : 'Low stock'}
                      </span>
                    </td>
                    <td data-label="Action">
                      <Link
                        to={`/edit-product/${p.id}`}
                        className="btn btn-small btn-secondary"
                      >
                        Restock
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="dashboard-panel report-panel">
        <div className="report-section-header">
          <div>
            <h2>Inventory Value by Category</h2>
            <p className="page-subtitle">
              Stock distribution and financial value
            </p>
          </div>
        </div>

        {categoryValueReport.length === 0 ? (
          <p className="muted-text">No data available.</p>
        ) : (
          <>
            <div className="category-visual-list">
              {categoryValueReport.map((row) => {
                const percentage =
                  totalValue > 0 ? (row.totalValue / totalValue) * 100 : 0;

                return (
                  <div className="category-visual-item" key={row.category}>
                    <div className="category-visual-top">
                      <span className="category-visual-name">
                        {row.category}
                      </span>
                      <strong>{formatCurrency(row.totalValue)}</strong>
                    </div>

                    <div className="category-progress-track">
                      <div
                        className="category-progress-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <span className="category-visual-meta">
                      {percentage.toFixed(1)}% of inventory value · {row.productCount}{' '}
                      products
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="table-wrapper report-table-wrapper">
              <table className="products-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Products</th>
                    <th>Total Units</th>
                    <th>Total Value</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryValueReport.map((row) => (
                    <tr key={row.category} className="product-row">
                      <td data-label="Category">
                        <span className="category-badge">{row.category}</span>
                      </td>
                      <td data-label="Products">{row.productCount}</td>
                      <td data-label="Total Units">{row.totalUnits}</td>
                      <td data-label="Total Value">
                        <strong>{formatCurrency(row.totalValue)}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {outOfStock.length > 0 && (
        <div className="report-critical-alert">
          <span>🚨</span>
          <div>
            <strong>{outOfStock.length} product(s) out of stock</strong>
            <p>These products currently have zero available units.</p>
          </div>
          <Link to="/products" className="btn btn-secondary btn-small">
            View Products
          </Link>
        </div>
      )}
    </div>
  );
};

export default Reports;
