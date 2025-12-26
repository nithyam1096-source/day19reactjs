const ApiData = ({ data }) => {
  return (
    <ul>
      {data.slice(0, 5).map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};

export default ApiData;