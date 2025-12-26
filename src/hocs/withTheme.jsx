const withTheme = (WrappedComponent) => {
  return ({ theme, ...props }) => {
    const styles = {
      background: theme === "dark" ? "#333" : "#eee",
      color: theme === "dark" ? "#fff" : "#000",
      padding: "15px",
      margin: "10px 0",
    };

    return (
      <div style={styles}>
        <WrappedComponent {...props} />
      </div>
    );
  };
};

export default withTheme;