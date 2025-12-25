import axios from "axios";

const Task6_PostUser = () => {
  const createUser = async () => {
    await axios.post("https://jsonplaceholder.typicode.com/users", {
      name: "New User",
    });
    alert("User Created");
  };

  return (
    <div className="card">
      <h2>Task 6: POST Request</h2>
      <button onClick={createUser}>Create User</button>
    </div>
  );
};

export default Task6_PostUser;
