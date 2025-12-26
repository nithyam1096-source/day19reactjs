const DataComponent = ({ data }) => (
  <ul>
    {data.map((item) => (
      <li key={item.id}>{item.name}</li>
    ))}
  </ul>
);

export default DataComponent;