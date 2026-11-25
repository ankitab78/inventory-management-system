
import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import ConfirmModal from '../components/ConfirmModal';

const LOW_STOCK_THRESHOLD = 10;

const Products = () => {
  const { products, isLoading, error, deleteProduct } = useInventory();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [productToDelete, setProductToDelete] = useState(null);

  const stockStats = useMemo(() => ({
    total: products.length,
    inStock: products.filter(
      (p) => Number(p.quantity) > LOW_STOCK_THRESHOLD
    ).length,
    lowStock: products.filter(
      (p) => Number(p.quantity) > 0 && Number(p.quantity) <= LOW_STOCK_THRESHOLD
    ).length,
    outOfStock: products.filter(
      (p) => Number(p.quantity) === 0
    ).length,
  }), [products]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = products.filter((p) => {
      const matchesSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term);

      const matchesCategory = !category || p.category === category;
      const quantity = Number(p.quantity);

      const matchesStock =
        stockFilter === 'all' ||
        (stockFilter === 'low' &&
          quantity > 0 &&
          quantity <= LOW_STOCK_THRESHOLD) ||
        (stockFilter === 'out' && quantity === 0) ||
        (stockFilter === 'available' && quantity > LOW_STOCK_THRESHOLD);

      return matchesSearch && matchesCategory && matchesStock;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'quantity-asc') return Number(a.quantity) - Number(b.quantity);
      if (sortBy === 'quantity-desc') return Number(b.quantity) - Number(a.quantity);
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      return 0;
    });
  }, [products, searchTerm, category, stockFilter, sortBy]);

  const handleDeleteRequest = (product) => setProductToDelete(product);

  const handleConfirmDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      setProductToDelete(null);
    }
  };

  const exportCSV = () => {
    const headers = ['Name', 'SKU', 'Category', 'Quantity', 'Price', 'Inventory Value'];

    const rows = filteredProducts.map((p) => [
      p.name,
      p.sku,
      p.category,
      p.quantity,
      p.price,
      Number(p.quantity) * Number(p.price),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'nexora-inventory.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  if (isLoading) return <Loader label="Loading products..." />;
  if (error) return <div className="error-banner">{error}</div>;

  return (
    <div className="page products-page">
      {/* Header */}
      <div className="page-header products-header">
        <div>
          <span className="dashboard-eyebrow">INVENTORY MANAGEMENT</span>
          <h1>Products</h1>
          <p className="page-subtitle">
            Manage, track and organize your inventory.
          </p>
        </div>

        <div className="products-header-actions">
          <button className="btn btn-secondary" onClick={exportCSV}>
            ↓ Export CSV
          </button>

          <Link to="/add-product" className="btn btn-primary">
            + Add Product
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="products-summary-grid">
        <div className="products-summary-card">
          <span className="products-summary-icon">📦</span>
          <div>
            <p>Total Products</p>
            <h3>{stockStats.total}</h3>
          </div>
        </div>

        <div className="products-summary-card">
          <span className="products-summary-icon">✅</span>
          <div>
            <p>In Stock</p>
            <h3>{stockStats.inStock}</h3>
          </div>
        </div>

        <div className="products-summary-card products-summary-low">
          <span className="products-summary-icon">⚠️</span>
          <div>
            <p>Low Stock</p>
            <h3>{stockStats.lowStock}</h3>
          </div>
        </div>

        <div className="products-summary-card products-summary-out">
          <span className="products-summary-icon">🚫</span>
          <div>
            <p>Out of Stock</p>
            <h3>{stockStats.outOfStock}</h3>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="products-toolbar-panel">
        <div className="toolbar">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CategoryFilter value={category} onChange={setCategory} />
        </div>

        <div className="products-filter-row">
          <div className="stock-filter-tabs">
            <button
              className={stockFilter === 'all' ? 'stock-filter active' : 'stock-filter'}
              onClick={() => setStockFilter('all')}
            >
              All Products <span>{stockStats.total}</span>
            </button>

            <button
              className={stockFilter === 'available' ? 'stock-filter active' : 'stock-filter'}
              onClick={() => setStockFilter('available')}
            >
              In Stock
            </button>

            <button
              className={stockFilter === 'low' ? 'stock-filter active' : 'stock-filter'}
              onClick={() => setStockFilter('low')}
            >
              Low Stock <span>{stockStats.lowStock}</span>
            </button>

            <button
              className={stockFilter === 'out' ? 'stock-filter active' : 'stock-filter'}
              onClick={() => setStockFilter('out')}
            >
              Out of Stock <span>{stockStats.outOfStock}</span>
            </button>
          </div>

          <div className="products-sort">
            <label htmlFor="products-sort">Sort:</label>

            <select
              id="products-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Name (A-Z)</option>
              <option value="quantity-asc">Quantity (Low to High)</option>
              <option value="quantity-desc">Quantity (High to Low)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Table */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          message={
            products.length === 0
              ? 'Your inventory is empty. Add your first product to get started.'
              : 'Try adjusting your search or filters.'
          }
          actionLabel={products.length === 0 ? 'Add Product' : undefined}
          onAction={
            products.length === 0
              ? () => navigate('/add-product')
              : undefined
          }
        />
      ) : (
        <>
          <div className="products-results-info">
            Showing <strong>{filteredProducts.length}</strong> of{' '}
            <strong>{products.length}</strong> products
          </div>

          <div className="table-wrapper">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Value</th>
                  {isAuthenticated && <th>Actions</th>}
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onDeleteRequest={handleDeleteRequest}
                    isReadOnly={!isAuthenticated}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {isAuthenticated && (
        <ConfirmModal
          isOpen={Boolean(productToDelete)}
          title="Delete Product"
          message={
            productToDelete
              ? `Are you sure you want to delete "${productToDelete.name}"? This action cannot be undone.`
              : ''
          }
          onConfirm={handleConfirmDelete}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </div>
  );
};

export default Products;
