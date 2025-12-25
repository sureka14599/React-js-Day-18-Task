import { useEffect, useState } from "react";
import axios from "axios";

const Task3_GetUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="card">
      <h2>Task 3: GET Users</h2>
      {users.slice(0, 5).map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  );
};

export default Task3_GetUsers;
