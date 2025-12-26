import api from "../api/axiosConfig";

const UpdateUser = () => {
  const updateUser = async () => {
    await api.put("/users/1", { name: "Updated Name" });
    alert("User Updated");
  };

  return <button onClick={updateUser}>Update User</button>;
};

export default UpdateUser;