import { useEffect, useState } from "react";
import api from "../api/axios";

const ProductCRUD = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    api.get("https://jsonplaceholder.typicode.com/posts")
      .then(res => setProducts(res.data.slice(0, 5)));
  }, []);

  const addProduct = async () => {
    const res = await api.post("https://jsonplaceholder.typicode.com/posts", {
      title: name
    });
    setProducts([...products, res.data]);
  };

  const updateProduct = async (id) => {
    await api.put(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      title: "Updated Product"
    });
    alert("Product updated");
  };

  const deleteProduct = async (id) => {
    await api.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div>
      <input onChange={e => setName(e.target.value)} placeholder="Product name" />
      <button onClick={addProduct}>Add</button>

      {products.map(p => (
        <div key={p.id}>
          {p.title}
          <button onClick={() => updateProduct(p.id)}>Update</button>
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ProductCRUD;