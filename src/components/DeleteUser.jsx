import api from "../api/axiosConfig";

const DeleteUser = () => {
  const deleteUser = async () => {
    await api.delete("/users/1");
    alert("User Deleted");
  };

  return <button onClick={deleteUser}>Delete User</button>;
};

export default DeleteUser;