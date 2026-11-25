// Simple reusable spinner shown during the simulated "fetch" delay.
const Loader = ({ label = 'Loading...' }) => {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      <span>{label}</span>
    </div>
  );
};

export default Loader;
