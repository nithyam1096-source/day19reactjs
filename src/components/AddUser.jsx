import { useState } from "react";
import api from "../api/axiosConfig";

const AddUser = () => {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/users", { name });
    alert("User Added: " + res.data.name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <button>Add User</button>
    </form>
  );
};

export default AddUser;