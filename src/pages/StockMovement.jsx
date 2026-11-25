
import { useState } from 'react';
import { useInventory } from '../context/InventoryContext';

const StockMovement = () => {
  const { products, movements, adjustStock } = useInventory();

  const [productId, setProductId] = useState('');
  const [type, setType] = useState('STOCK_IN');
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [filter, setFilter] = useState('ALL');

  const selectedProduct = products.find((p) => p.id === productId);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (!productId || !quantity) {
      setMessage('Please select a product and enter quantity.');
      setMessageType('error');
      return;
    }

    const result = adjustStock(productId, type, quantity, reason);

    setMessage(result.message);
    setMessageType(result.success ? 'success' : 'error');

    if (result.success) {
      setQuantity('');
      setReason('');
    }
  };

  const filteredMovements =
    filter === 'ALL'
      ? movements
      : movements.filter((m) => m.type === filter);

  const formatDate = (date) =>
    new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

  return (
    <div className="stock-movement-page">
      <div className="page-header">
        <div>
          <h1>Stock Movements</h1>
          <p>Track and manage inventory stock in and stock out.</p>
        </div>
      </div>

      <div className="stock-movement-form-card">
        <h2>Record Stock Movement</h2>

        <form onSubmit={handleSubmit} className="stock-movement-form">
          <div className="form-group">
            <label>Product</label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} ({product.sku}) — Stock: {product.quantity}
                </option>
              ))}
            </select>
          </div>

          {selectedProduct && (
            <div className="stock-current-info">
              <strong>Current Stock:</strong> {selectedProduct.quantity}
              {'  '}|{'  '}
              <strong>SKU:</strong> {selectedProduct.sku}
            </div>
          )}

          <div className="form-group">
            <label>Movement Type</label>
            <div className="stock-type-options">
              <button
                type="button"
                className={`stock-type-btn stock-in-btn ${
                  type === 'STOCK_IN' ? 'active' : ''
                }`}
                onClick={() => setType('STOCK_IN')}
              >
                + Stock In
              </button>

              <button
                type="button"
                className={`stock-type-btn stock-out-btn ${
                  type === 'STOCK_OUT' ? 'active' : ''
                }`}
                onClick={() => setType('STOCK_OUT')}
              >
                − Stock Out
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              required
            />
          </div>

          <div className="form-group">
            <label>Reason / Note</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. New purchase, order dispatch"
            />
          </div>

          {message && (
            <div className={`stock-feedback ${messageType}`}>
              {message}
            </div>
          )}

          <button type="submit" className="btn btn-primary">
            Record Movement
          </button>
        </form>
      </div>

      <div className="stock-history-card">
        <div className="stock-history-header">
          <div>
            <h2>Movement History</h2>
            <p>Previously recorded inventory movements</p>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Movements</option>
            <option value="STOCK_IN">Stock In</option>
            <option value="STOCK_OUT">Stock Out</option>
            <option value="ADJUSTMENT">Adjustments</option>
          </select>
        </div>

        {filteredMovements.length === 0 ? (
          <div className="stock-history-empty">
            <h3>No movement records yet</h3>
            <p>Your stock transactions will appear here.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="products-table stock-history-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Previous</th>
                  <th>New Stock</th>
                  <th>Reason</th>
                </tr>
              </thead>

              <tbody>
                {filteredMovements.map((movement) => (
                  <tr key={movement.id}>
                    <td data-label="Date">
                      {formatDate(movement.date)}
                    </td>
                    <td data-label="Product">
                      {movement.productName}
                    </td>
                    <td data-label="SKU">
                      {movement.sku}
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
                      {movement.type === 'STOCK_OUT'
                        ? `-${movement.quantity}`
                        : `+${movement.quantity}`}
                    </td>
                    <td data-label="Previous">
                      {movement.previousStock}
                    </td>
                    <td data-label="New Stock">
                      {movement.newStock}
                    </td>
                    <td data-label="Reason">
                      {movement.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockMovement;
