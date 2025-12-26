import { useState } from "react";

const withMouseHover = (WrappedComponent) => {
  return (props) => {
    const [pos, setPos] = useState({ x: 0, y: 0 });

    return (
      <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
        <WrappedComponent {...props} mouse={pos} />
      </div>
    );
  };
};

export default withMouseHover;