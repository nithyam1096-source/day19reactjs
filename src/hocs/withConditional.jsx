const withConditional = (WrappedComponent) => {
  return ({ show, ...props }) => {
    if (!show) return <p>Component Hidden</p>;
    return <WrappedComponent {...props} />;
  };
};

export default withConditional;