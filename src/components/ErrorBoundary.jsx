import { Component } from 'react';

// WHY this is a class component: React does not currently provide a Hook
// equivalent for error boundaries (no useErrorBoundary Hook exists as of
// React 18). This is the single sanctioned exception to "hooks only" because
// the underlying React API requires getDerivedStateFromError / componentDidCatch.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In a real app this would log to a monitoring service (Sentry, etc.)
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <h2>Something went wrong</h2>
          <p>An unexpected error occurred while rendering this section.</p>
          <button className="btn btn-primary" onClick={this.handleReset}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
