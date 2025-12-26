const SimpleComponent = ({ name, mouse }) => (
  <div>
    <h3>Hello {name}</h3>
    {mouse && <p>X: {mouse.x}, Y: {mouse.y}</p>}
  </div>
);

export default SimpleComponent;