// NotFound.jsx — pulled out of App.jsx into its own page file so routing
// concerns (App.jsx) stay separate from page content, matching every other
// route (Dashboard, Products, etc.) which already lives in its own file.
const NotFound = () => {
  return (
    <div className="page">
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          🧭
        </div>
        <h3>404 - Page Not Found</h3>
        <p>The page you're looking for doesn't exist.</p>
      </div>
    </div>
  );
};

export default NotFound;
