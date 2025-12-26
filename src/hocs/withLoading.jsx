const withLoading = (WrappedComponent) => {
  return ({ loading, ...props }) => {
    if (loading) return <h3>Loading...</h3>;
    return <WrappedComponent {...props} />;
  };
};

export default withLoading;