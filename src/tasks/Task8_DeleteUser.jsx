import axios from "axios";

const Task8_DeleteUser = () => {
  const deleteUser = async () => {
    await axios.delete("https://jsonplaceholder.typicode.com/users/1");
    alert("User Deleted");
  };

  return (
    <div className="card">
      <h2>Task 8: DELETE Request</h2>
      <button onClick={deleteUser}>Delete</button>
    </div>
  );
};

export default Task8_DeleteUser;
