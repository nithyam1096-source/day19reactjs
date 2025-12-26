const withStyle = (WrappedComponent) => {
  return (props) => (
    <div style={{ border: "2px solid blue", padding: "10px" }}>
      <WrappedComponent {...props} />
    </div>
  );
};

export default withStyle;