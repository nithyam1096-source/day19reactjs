const withAuth = (WrappedComponent) => {
  return ({ isAuthenticated, ...props }) => {
    if (!isAuthenticated) {
      return <h3>Access Denied</h3>;
    }
    return <WrappedComponent {...props} />;
  };
};

export default withAuth;