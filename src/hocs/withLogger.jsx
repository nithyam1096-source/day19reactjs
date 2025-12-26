const withLogger = (WrappedComponent) => {
  return (props) => {
    console.log("Component Rendered");
    return <WrappedComponent {...props} />;
  };
};

export default withLogger;