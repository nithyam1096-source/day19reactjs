import { useEffect } from "react";

const withLifecycle = (WrappedComponent) => {
  return (props) => {
    useEffect(() => {
      console.log("Mounted");
      return () => console.log("Unmounted");
    }, []);

    return <WrappedComponent {...props} />;
  };
};

export default withLifecycle;