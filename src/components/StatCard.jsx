// Small reusable "KPI tile" used on the Dashboard. Kept generic (icon, label,
// value, variant) so it can render any stat without duplicating markup.
const StatCard = ({ icon, label, value, variant = 'default' }) => {
  return (
    <div className={`stat-card stat-card--${variant}`}>
      <div className="stat-card-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="stat-card-body">
        <p className="stat-card-value">{value}</p>
        <p className="stat-card-label">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
