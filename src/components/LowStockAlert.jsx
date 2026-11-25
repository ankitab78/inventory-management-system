import { Link } from 'react-router-dom';
import { LOW_STOCK_THRESHOLD } from '../data/mockProducts';

// WHY this is its own component: it's used on both the Dashboard (compact
// banner) and could be reused elsewhere. Keeping the "low stock" messaging
// in one place means the threshold wording only needs to change once.
const LowStockAlert = ({ products }) => {
  if (products.length === 0) return null;

  return (
    <div className="low-stock-alert" role="alert">
      <span className="low-stock-alert-icon" aria-hidden="true">
        ⚠️
      </span>
      <div className="low-stock-alert-text">
        <strong>
          {products.length} product{products.length > 1 ? 's' : ''} at or below the {LOW_STOCK_THRESHOLD}-unit
          threshold.
        </strong>
        <span> Restock soon to avoid running out.</span>
      </div>
      <Link to="/reports" className="btn btn-small btn-secondary">
        View Report
      </Link>
    </div>
  );
};

export default LowStockAlert;
