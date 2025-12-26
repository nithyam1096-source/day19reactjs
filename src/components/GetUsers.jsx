import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import axios from "axios";

const GetUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        const res = await api.get("/users", {
          signal: controller.signal
        });
        setUsers(res.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError("Failed to fetch users");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
    return () => controller.abort(); // Cancel request
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
};

export default GetUsers;