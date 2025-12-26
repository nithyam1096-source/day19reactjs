import axios from "../api/axiosConfig";
import { useEffect, useState } from "react";
 
const UserForm = ({ editUser, refresh }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
 
  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    try {
      if (editUser) {
        // PUT
        await axios.put(`/users/${editUser.id}`, { name, email });
        alert("User Updated");
      } else {
        // POST
        await axios.post("/users", { name, email });
        alert("User Created");
      }
 
      setName("");
      setEmail("");
      refresh();
    } catch {
      alert("Submit failed");
    }
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <h2>{editUser ? "Edit User" : "Create User"}</h2>
 
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
 
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
 
      <button type="submit">
        {editUser ? "Update" : "Create"}
      </button>
    </form>
  );
};
 
export default UserForm;