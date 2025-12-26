import { useState } from "react";

const withClickTracker = (WrappedComponent) => {
  return (props) => {
    const [count, setCount] = useState(0);

    const handleClick = () => {
      setCount(count + 1);
    };

    return (
      <div>
        <WrappedComponent {...props} onClick={handleClick} />
        <p>Clicked {count} times</p>
      </div>
    );
  };
};

export default withClickTracker;