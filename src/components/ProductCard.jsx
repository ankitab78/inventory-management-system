
import { useNavigate } from 'react-router-dom';
import { LOW_STOCK_THRESHOLD } from '../data/mockProducts';

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString('en-IN')}`;

const ProductCard = ({ product, onDeleteRequest, isReadOnly = false }) => {
  const navigate = useNavigate();

  const quantity = Number(product.quantity);
  const isOutOfStock = quantity <= 0;
  const isLowStock = quantity > 0 && quantity <= LOW_STOCK_THRESHOLD;

  const rowClass = isOutOfStock
    ? 'product-row low-stock out-of-stock-row'
    : isLowStock
      ? 'product-row low-stock'
      : 'product-row';

  const quantityClass = isOutOfStock
    ? 'qty-badge qty-out'
    : isLowStock
      ? 'qty-badge qty-low'
      : 'qty-badge';

  return (
    <tr className={rowClass}>
      <td data-label="Name">
        <div className="product-name-cell">
          <span className="product-name">{product.name}</span>

          {isOutOfStock && (
            <span className="product-inline-status status-out">
              Out of stock
            </span>
          )}

          {isLowStock && (
            <span className="product-inline-status status-low">
              Low stock
            </span>
          )}
        </div>
      </td>

      <td data-label="SKU">
        <span className="product-sku">{product.sku}</span>
      </td>

      <td data-label="Category">
        <span className="category-badge">{product.category}</span>
      </td>

      <td data-label="Quantity">
        <span className={quantityClass}>{quantity}</span>
      </td>

      <td data-label="Price">
        {formatCurrency(product.price)}
      </td>

      <td data-label="Value">
        <span className="product-total-value">
          {formatCurrency(quantity * Number(product.price))}
        </span>
      </td>

      {!isReadOnly && (
        <td data-label="Actions" className="actions-cell">
          <button
            className="btn btn-small btn-edit-action"
            onClick={() => navigate(`/edit-product/${product.id}`)}
            title={`Edit ${product.name}`}
          >
            ✏️ Edit
          </button>

          <button
            className="btn btn-small btn-delete-action"
            onClick={() => onDeleteRequest(product)}
            title={`Delete ${product.name}`}
          >
            🗑 Delete
          </button>
        </td>
      )}
    </tr>
  );
};

export default ProductCard;
