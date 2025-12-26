import React from "react";

const withErrorBoundary = (WrappedComponent) => {
  return class extends React.Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
      return { hasError: true };
    }

    render() {
      if (this.state.hasError) {
        return <h3>Something went wrong</h3>;
      }
      return <WrappedComponent {...this.props} />;
    }
  };
};

export default withErrorBoundary;