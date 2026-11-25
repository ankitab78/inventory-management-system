import { CATEGORIES } from '../data/mockProducts';

// Dropdown-style filter. "All Categories" (empty string) means no filtering.
const CategoryFilter = ({ value, onChange }) => {
  return (
    <select
      className="category-filter"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Filter by category">
      <option value="">All Categories</option>
      {CATEGORIES.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;
