// Controlled input; the parent (Products page) owns the actual search term
// state so it can combine it with category filtering in one place.
const SearchBar = ({ value, onChange, placeholder = 'Search products by name or SKU...' }) => {
  return (
    <div className="search-bar">
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
      />
      {value && (
        <button
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
          type="button"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
