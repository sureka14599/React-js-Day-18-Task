import axios from "axios";

const Task7_PutUser = () => {
  const updateUser = async () => {
    await axios.put("https://jsonplaceholder.typicode.com/users/1", {
      name: "Updated Name",
    });
    alert("User Updated");
  };

  return (
    <div className="card">
      <h2>Task 7: PUT Request</h2>
      <button onClick={updateUser}>Update</button>
    </div>
  );
};

export default Task7_PutUser;
