import { useEffect, useState } from "react";

const withDataFetch = (WrappedComponent, url) => {
  return (props) => {
    const [data, setData] = useState([]);

    useEffect(() => {
      fetch(url)
        .then((res) => res.json())
        .then((data) => setData(data));
    }, []);

    return <WrappedComponent data={data} {...props} />;
  };
};

export default withDataFetch;