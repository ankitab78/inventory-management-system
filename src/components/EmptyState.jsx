// Reusable "nothing here" placeholder used by Products (no results) and
// Reports (no low-stock items) so we don't repeat this markup everywhere (DRY).
const EmptyState = ({ title = 'Nothing here yet', message = '', actionLabel, onAction }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        📦
      </div>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {actionLabel && onAction && (
        <button className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
